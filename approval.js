const { creatorId } = require("../config/config");
let pending = {};

module.exports = {
    pending,
    request(msg, command, args, target) {
        const id = Math.random().toString(36).substring(2, 10);
        pending[id] = {
            requester: msg.author.id,
            command,
            args,
            targetId: target ? target.id : null,
            channelId: msg.channel.id
        };
        msg.client.users.fetch(creatorId).then(user => {
            user.send(`
Request ID: ${id}
User: <@${msg.author.id}>
Command: ${command}
Args: ${args.join(" ")}
Target: ${target ? target.username : "None"}

approve ${id}
deny ${id}
            `);
        });
        msg.reply("Awaiting creator approval.");
    }
};
