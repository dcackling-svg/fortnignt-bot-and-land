const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./hyrule.db");

db.serialize(() => {
    db.run("CREATE TABLE IF NOT EXISTS world_state (key TEXT PRIMARY KEY, value TEXT)");
    db.run("CREATE TABLE IF NOT EXISTS player_state (discord_id TEXT PRIMARY KEY, currency INT, shrine_points INT, spirit_points INT, ruins_points INT, river_points INT)");
    db.run("CREATE TABLE IF NOT EXISTS inventory (discord_id TEXT, item_name TEXT)");
    db.run("CREATE TABLE IF NOT EXISTS links (discord_id TEXT, fortnite_id TEXT, code TEXT)");
});

module.exports = db;
