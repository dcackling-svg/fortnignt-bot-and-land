const approval = require("../systems/approval");

module.exports = {
    name: "revive",
    admin: true,
    execute(msg) {
        const target = msg.mentions.users.first();
        if (!target) return msg.reply("You must mention a user to revive.");

        approval.request(msg, "revive", [target.id], target);
    }
};
