const economy = require("../systems/economy");

module.exports = {
    name: "balance",
    execute(msg) {
        const id = msg.author.id;
        economy.getCoins(id, (coins) => {
            msg.reply(`You have **${coins}** coins.`);
        });
    }
};
