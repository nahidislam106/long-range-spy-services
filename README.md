# 🕵️ LONG RANGE SPY SERVICES

A hacker/spy themed modern web application that sends secret messages through a Telegram bot with cinematic encryption animations.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)

## ✨ Features

- 🎨 **Cinematic Hacker UI** - Matrix-style terminal interface with neon green accents
- 🔐 **Encryption Animation** - Fake encryption process with progress indicators
- 📡 **Telegram Integration** - Secure message delivery via Telegram Bot API
- 🎭 **Base64 Encoding** - Messages are encoded before transmission
- 🌊 **Smooth Animations** - Scanline effects, glows, and smooth transitions
- 📱 **Responsive Design** - Works perfectly on all devices
- 🛡️ **Secure Backend** - API route handles tokens securely
- ⚡ **Real-time Status** - Live feedback during message processing

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- A Telegram account
- A Telegram Bot (create one with [@BotFather](https://t.me/BotFather))

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd SPY_MASSEGE
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env.local` file in the root directory:
   ```bash
   cp .env.local.example .env.local
   ```

   Edit `.env.local` and add your credentials:
   ```env
   TELEGRAM_BOT_TOKEN=your_bot_token_here
   TELEGRAM_CHAT_ID=your_chat_id_here
   ```

### Getting Telegram Credentials

#### Get Bot Token:
1. Open Telegram and search for [@BotFather](https://t.me/BotFather)
2. Send `/newbot` command
3. Follow the instructions to create your bot
4. Copy the token provided

#### Get Chat ID:
1. Search for [@userinfobot](https://t.me/userinfobot) on Telegram
2. Start the chat and it will send you your Chat ID
3. Copy the Chat ID

Alternatively, you can send a message to your bot and visit:
```
https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates
```
Look for the `"chat":{"id":` field in the response.

### Run the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
SPY_MASSEGE/
├── app/
│   ├── api/
│   │   └── send/
│   │       └── route.ts          # API endpoint for Telegram
│   ├── globals.css               # Global styles with hacker theme
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page
├── components/
│   ├── EncryptionAnimation.tsx   # Encryption progress animation
│   ├── MessageInput.tsx          # Message input component
│   └── StatusDisplay.tsx         # Status feedback component
├── lib/
│   └── utils.ts                  # Utility functions
├── .env.local.example            # Environment variables template
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts            # Tailwind with custom theme
└── tsconfig.json
```

## 🎨 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **API**: Telegram Bot API
- **Font**: Monospace (Courier New)

## 🔒 Security Features

- ✅ API tokens stored in environment variables
- ✅ Tokens never exposed to frontend
- ✅ Server-side API routes
- ✅ Input sanitization
- ✅ Error handling
- ✅ Base64 encoding

## 🎭 UI Features

- Terminal-style command input
- Matrix-inspired scanline effect
- Glassmorphism panels
- Neon glow effects
- Typing animations
- Progress bars
- Status badges
- Responsive grid background
- Custom scrollbar

## 📝 Usage

1. Enter your secret message in the terminal input
2. Click "ENCRYPT & SEND MESSAGE" or press Enter
3. Watch the encryption animation
4. Message is encoded to Base64 and sent to Telegram
5. View the encrypted payload and toggle decoded view
6. Check your Telegram for the delivered message

## 🛠️ Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to Vercel
3. Add environment variables in Vercel dashboard:
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_CHAT_ID`
4. Deploy

### Other Platforms

Make sure to set the environment variables in your hosting platform's settings.

## 🎯 Customization

### Change Colors

Edit [tailwind.config.ts](tailwind.config.ts):

```typescript
colors: {
  neon: {
    green: "#00ff41",  // Change to your preferred color
    blue: "#00d9ff",
    red: "#ff0051",
  },
}
```

### Modify Animations

Edit [app/globals.css](app/globals.css) to customize animations and effects.

### Add More Features

- Edit [components/](components/) to add new UI elements
- Modify [app/api/send/route.ts](app/api/send/route.ts) for different encryption methods
- Update [lib/utils.ts](lib/utils.ts) for new utility functions

## 📋 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `TELEGRAM_BOT_TOKEN` | Your Telegram bot token from @BotFather | Yes |
| `TELEGRAM_CHAT_ID` | Your Telegram chat ID | Yes |

## 🐛 Troubleshooting

**Messages not sending?**
- Check your `.env.local` file exists and has correct values
- Verify bot token and chat ID are correct
- Make sure you've started a chat with your bot
- Check browser console for errors

**Styles not loading?**
- Run `npm install` to ensure Tailwind is installed
- Restart the dev server

**TypeScript errors?**
- Run `npm install` to ensure all types are installed
- Check [tsconfig.json](tsconfig.json) configuration

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 👨‍💻 Author

Created with ❤️ by a senior full-stack developer

---

**Built with Next.js 14, TypeScript, and Tailwind CSS** 🚀
