const TelegramBot = require('node-telegram-bot-api');
const snapsave = require('./snapsave-downloader/src/index');
const axios = require('axios');
const fs = require('fs');
const path = require('path');

// Replace with your actual Telegram bot token
const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
    console.error("TELEGRAM_BOT_TOKEN environment variable not set!");
    process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });

bot.on('message', async (msg) => {
    const chatId = msg.chat.id;
    const url = msg.text;

    if (!url || !url.match(/https?:\/\//)) {
        bot.sendMessage(chatId, "Please send me a valid URL.");
        return;
    }

    try {
        bot.sendMessage(chatId, "Processing your request...");

        const result = await snapsave(url);

        if (!result.data || result.data.length === 0) {
            bot.sendMessage(chatId, "Could not find any downloadable content at the provided URL.");
            return;
        }

        // Prioritize video URLs, otherwise take the first available URL
        const downloadableUrl = result.data[0].url;

        if (!downloadableUrl) {
            bot.sendMessage(chatId, "Could not find a downloadable video URL.");
            return;
        }

        const response = await axios({
            url: downloadableUrl,
            method: 'GET',
            responseType: 'stream'
        });

        const tempDir = 'temp';
        if (!fs.existsSync(tempDir)){
            fs.mkdirSync(tempDir);
        }

        const tempFilePath = path.join(tempDir, `video_${Date.now()}.mp4`);

        const writer = fs.createWriteStream(tempFilePath);
        response.data.pipe(writer);

        writer.on('finish', async () => {
            try {
                await bot.sendVideo(chatId, tempFilePath);
            } catch (error) {
                console.error("Error sending video:", error.message);
                bot.sendMessage(chatId, "Sorry, there was an error sending the video.");
            } finally {
                fs.unlinkSync(tempFilePath); // Clean up the temp file
            }
        });

        writer.on('error', (err) => {
            console.error("Error writing video file:", err.message);
            bot.sendMessage(chatId, "Sorry, there was an error processing the video.");
            fs.unlinkSync(tempFilePath); // Clean up on error
        });

    } catch (error) {
        console.error("Error in snapsave or download:", error.message);
        bot.sendMessage(chatId, "An error occurred while processing your request.");
    }
});

console.log("Bot is running...");