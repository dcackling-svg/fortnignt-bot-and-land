const express = require("express");
const economy = require("./systems/economy");
const world = require("./systems/world");
const db = require("./database/db");

const app = express();
app.use(express.json());

app.get("/api/world/shrine_power", (req, res) => {
    world.get("shrine_power", (power) => {
        res.json({ shrine_power: power ? parseInt(power) : 0 });
    });
});

app.post("/api/player/currency", (req, res) => {
    const { discord_id, amount } = req.body;
    if (!discord_id || amount === undefined) return res.status(400).json({ error: "Missing fields" });
    economy.setCoins(discord_id, parseInt(amount));
    res.json({ ok: true });
});

app.post("/api/link/confirm", (req, res) => {
    const { code, fortnite_id } = req.body;
    if (!code || !fortnite_id) return res.status(400).json({ error: "Missing fields" });

    db.get("SELECT discord_id FROM links WHERE code = ?", [code], (err, row) => {
        if (!row) return res.status(400).json({ error: "Invalid code" });

        db.run("UPDATE links SET fortnite_id = ? WHERE code = ?", [fortnite_id, code]);
        res.json({ ok: true, discord_id: row.discord_id });
    });
});

module.exports = app;
