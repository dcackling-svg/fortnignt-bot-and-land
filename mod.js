module.exports = {
    name: "mod",
    admin: true,
    execute(msg) {
        msg.reply(`
**Creator Tools**
• !setcoins @user amount — Request to set a player's coins
• !revive @user — Request to revive a player to 1000 coins
• !shrine — Increase shrine power
• !balance — Check your coins
• !ai message — Talk to the AI

Admin actions require creator approval.
        `);
    }
};
