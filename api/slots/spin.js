import { createHash, createCipheriv, createDecipheriv, randomBytes, createHmac } from 'node:crypto';

const json = (res, status, body) => {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
};

const getKey = () => {
  const secret = process.env.SLOTS_TICKET_SECRET;
  if (!secret || secret.length < 32) throw new Error('На Vercel не задан SLOTS_TICKET_SECRET (минимум 32 символа)');
  return createHash('sha256').update(secret).digest();
};

const makeIndexes = (serverSeed, clientSeed, nonce) => {
  const indexes = [];
  for (let reel = 0; reel < 3; reel++) {
    let counter = 0;
    let value;
    do {
      const digest = createHmac('sha256', serverSeed)
        .update(clientSeed + ':' + nonce + ':' + reel + ':' + counter)
        .digest();
      value = digest.readUInt32BE(0);
      counter++;
    } while (value >= 4294967292);
    indexes.push(value % 6);
  }
  return indexes;
};

export default function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  let key;
  try { key = getKey(); } catch (error) { return json(res, 503, { error: error.message }); }

  try {
    const body = req.body || {};
    if (body.action === 'prepare') {
      const clientSeed = String(body.clientSeed || '');
      const nonce = Number(body.nonce);
      if (!/^[a-f0-9]{32,128}$/i.test(clientSeed) || !Number.isSafeInteger(nonce) || nonce < 1) {
        return json(res, 400, { error: 'Некорректные client seed или nonce' });
      }
      const serverSeed = randomBytes(32).toString('hex');
      const serverSeedHash = createHash('sha256').update(serverSeed).digest('hex');
      const iv = randomBytes(12);
      const cipher = createCipheriv('aes-256-gcm', key, iv);
      const payload = Buffer.from(JSON.stringify({ serverSeed, clientSeed, nonce, serverSeedHash, issuedAt: Date.now() }));
      const encrypted = Buffer.concat([cipher.update(payload), cipher.final()]);
      const tag = cipher.getAuthTag();
      const ticket = Buffer.concat([iv, tag, encrypted]).toString('base64url');
      return json(res, 200, { ticket, serverSeedHash, clientSeed, nonce });
    }

    if (body.action === 'resolve') {
      const ticket = String(body.ticket || '');
      if (ticket.length < 80 || ticket.length > 2048) return json(res, 400, { error: 'Некорректный билет розыгрыша' });
      const packed = Buffer.from(ticket, 'base64url');
      const iv = packed.subarray(0, 12);
      const tag = packed.subarray(12, 28);
      const encrypted = packed.subarray(28);
      const decipher = createDecipheriv('aes-256-gcm', key, iv);
      decipher.setAuthTag(tag);
      const payload = Buffer.concat([decipher.update(encrypted), decipher.final()]);
      const data = JSON.parse(payload.toString('utf8'));
      if (Date.now() - data.issuedAt > 10 * 60 * 1000) return json(res, 410, { error: 'Билет розыгрыша истёк' });
      const checkHash = createHash('sha256').update(data.serverSeed).digest('hex');
      if (checkHash !== data.serverSeedHash) return json(res, 400, { error: 'Хеш server seed не совпал' });
      const indexes = makeIndexes(data.serverSeed, data.clientSeed, data.nonce);
      return json(res, 200, {
        serverSeed: data.serverSeed,
        serverSeedHash: data.serverSeedHash,
        clientSeed: data.clientSeed,
        nonce: data.nonce,
        indexes
      });
    }
    return json(res, 400, { error: 'Unknown action' });
  } catch (error) {
    return json(res, 400, { error: 'Не удалось проверить розыгрыш: ' + error.message });
  }
}
