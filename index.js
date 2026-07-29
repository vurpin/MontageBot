const { 
    Client, 
    GatewayIntentBits, 
    EmbedBuilder 
} = require("discord.js");

require("dotenv").config();

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});

client.once("ready", () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on("interactionCreate", async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

    if (interaction.commandName === "preview") {

        const file = interaction.options.getAttachment("file");
        const description = interaction.options.getString("description");

        // hide the slash command response
        await interaction.deferReply({ ephemeral: true });

        const embed = new EmbedBuilder()
            .setTitle("🎬 Montage Preview")
            .setDescription(description || "No description")
            .addFields({
                name: "Editor",
                value: `${interaction.user}`
            })
            .setColor("Blue")
            .setFooter({
                text: "MontageBot"
            });

        // Images
        if (file.contentType?.startsWith("image")) {
            embed.setImage(file.url);

            await interaction.channel.send({
                embeds: [embed]
            });
        }

        // Videos
        else if (file.contentType?.startsWith("video")) {
            await interaction.channel.send({
                embeds: [embed],
                files: [file.url]
            });
        }

        else {
            await interaction.editReply({
                content: "❌ Only images and videos are allowed."
            });
            return;
        }

        // remove the hidden reply
        await interaction.deleteReply();
    }
});

client.login(process.env.TOKEN);