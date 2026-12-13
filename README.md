# Lucky Room

Telegram Mini App built with React, Vite and Three.js.

## Slot spin verification on Vercel

The slot endpoint is `/api/slots/spin`. It creates a fresh server seed for every spin, publishes its SHA-256 commitment before the result is revealed, and encrypts the temporary ticket between the prepare and resolve requests.

Before the endpoint can run, add this server-only environment variable in Vercel:

- **Name:** `SLOTS_TICKET_SECRET`
- **Value:** a randomly generated secret containing at least 32 characters (64 random hex characters is recommended).
- **Environments:** Production and Preview (Development too, when testing locally).

After saving the variable, redeploy the Vercel project. Never put this value in `src/`, `VITE_*` variables, or the public repository.
