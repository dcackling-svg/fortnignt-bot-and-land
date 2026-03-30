const db = require("../database/db");

module.exports = {
    set(key, value) {
        db.run("INSERT OR REPLACE INTO world_state (key, value) VALUES (?, ?)", [key, value]);
    },
    get(key, callback) {
        db.get("SELECT value FROM world_state WHERE key = ?", [key], (err, row) => {
            callback(row ? row.value : null);
        });
    }
};
