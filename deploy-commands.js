const { REST, Routes, SlashCommandBuilder } = require("discord.js");
require("dotenv").config();

const commands = [
    new SlashCommandBuilder()
        .setName("preview")
        .setDescription("Upload a montage preview")
        .addAttachmentOption(option =>
            option
                .setName("file")
                .setDescription("Upload your video/image")
                .setRequired(true)
        )
        .addStringOption(option =>
            option
                .setName("description")
                .setDescription("Montage details")
                .setRequired(false)
        )
        .toJSON()
];

const rest = new REST({
    version: "10"
}).setToken(process.env.TOKEN);

async function start() {
    try {

        console.log("Registering commands...");

        await rest.put(
            Routes.applicationGuildCommands(
                process.env.CLIENT_ID,
                process.env.GUILD_ID
            ),
            {
                body: commands
            }
        );

        console.log("Commands registered!");

    } catch (err) {
        console.error(err);
    }
}

start();