# discord-office-proxy
Muse -> this proxy (Bearer OFFICE_KEY) -> Discord (Bot DISCORD_BOT_TOKEN).
Set DISCORD_BOT_TOKEN and OFFICE_KEY as env vars in Koyeb/Render, never in code.
Endpoints: GET /health, GET /me, GET /channels/:id/messages, POST /channels/:id/messages
