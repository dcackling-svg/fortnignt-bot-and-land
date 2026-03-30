const approval = require("../systems/approval");

module.exports = {
    name: "setcoins",
    admin: true,
    execute(msg) {
        const parts = msg.content.split(" ");
        if (parts.length !== 3) return msg.reply("Usage: !setcoins <@user> <amount>");

        const target = msg.mentions.users.first();
        const amount = parts[2];

        if (!target) return msg.reply("You must mention a user.");
        if (isNaN(amount)) return msg.reply("Amount must be a number.");

        approval.request(msg, "setcoins", [target.id, amount], target);
    }
};
