// Discord office proxy
// Muse cannot send "Authorization: Bot <token>" directly: its credential
// system only supports Bearer or an exact custom header.
// This proxy accepts Bearer auth from Muse, then calls Discord with Bot auth.
// Env: DISCORD_BOT_TOKEN (Neo bot token, set in Koyeb dashboard, never in code)
//      OFFICE_KEY (shared secret Muse sends as Bearer, set in Koyeb dashboard)
const express = require('express');
const app = express();
app.use(express.json());
const DISCORD = 'https://discord.com/api/v10';
function auth(req, res, next) {
  const h = req.headers.authorization || '';
  if (h !== 'Bearer ' + process.env.OFFICE_KEY) return res.status(401).json({error: 'bad office key'});
  next();
}
app.get('/health', (req, res) => res.json({ok: true}));
app.get('/me', auth, async (req, res) => {
  const r = await fetch(DISCORD + '/users/@me', {headers: {Authorization: 'Bot ' + process.env.DISCORD_BOT_TOKEN, 'User-Agent': 'DiscordBot (https://example.com, 1.0)'}});
  res.status(r.status).json(await r.json());
});
app.get('/channels/:id/messages', auth, async (req, res) => {
  const limit = req.query.limit || 10;
  const r = await fetch(`${DISCORD}/channels/${req.params.id}/messages?limit=${limit}`, {headers: {Authorization: 'Bot ' + process.env.DISCORD_BOT_TOKEN, 'User-Agent': 'DiscordBot (https://example.com, 1.0)'}});
  res.status(r.status).json(await r.json());
});
app.post('/channels/:id/messages', auth, async (req, res) => {
  const r = await fetch(`${DISCORD}/channels/${req.params.id}/messages`, {method: 'POST', headers: {Authorization: 'Bot ' + process.env.DISCORD_BOT_TOKEN, 'Content-Type': 'application/json', 'User-Agent': 'DiscordBot (https://example.com, 1.0)'}, body: JSON.stringify({content: req.body.content})});
  res.status(r.status).json(await r.json());
});
const port = process.env.PORT || 8000;
app.listen(port, () => console.log('proxy on ' + port));
