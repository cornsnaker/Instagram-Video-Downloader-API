# Instagram Video Downloader API

## Introduction

This repository houses an API for effortlessly downloading Instagram videos using JavaScript. Created with Node.js and powered by instaloader, this API allows seamless integration of Instagram video downloading capabilities into your applications or projects.

## Features

- Retrieve video URLs from Instagram posts.
- Download videos from Instagram.

## Usage

1. **Clone the repository:**

   ```bash
   git clone https://github.com/milancodess/Instagram-Video-Downloader-API.git
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Run the Node.js application:**
   ```bash
   node index.js
   ```

## Endpoints

- `/igdl?url=`

## Usage

- `http://localhost:3000/igdl?url=https://www.instagram.com/p/DLHQfPiyucu/`

## Telegram Downloader Bot

This repository also includes a Telegram bot that uses the video downloader API to download videos from Instagram and Facebook and send them to you.

### Setup and Running the Bot

1.  **Set the Telegram Bot Token:**

    You need to get a bot token from the [BotFather](https://t.me/botfather) on Telegram. Once you have the token, set it as an environment variable:

    ```bash
    export TELEGRAM_BOT_TOKEN="YOUR_TELEGRAM_BOT_TOKEN"
    ```

    Replace `"YOUR_TELEGRAM_BOT_TOKEN"` with your actual bot token.

2.  **Run the bot:**

    ```bash
    npm run start:bot
    ```

3.  **Using the bot:**

    Simply send a message to your bot with a valid Instagram or Facebook video URL, and the bot will send you the downloaded video.

**Note:** Please respect Instagram's terms of service and privacy while using this API. This tool is intended for educational and personal use only.
