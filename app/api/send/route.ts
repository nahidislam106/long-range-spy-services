import { NextRequest, NextResponse } from 'next/server';

interface TelegramMessage {
  message: string;
}

export async function POST(request: NextRequest) {
  try {
    const { message }: TelegramMessage = await request.json();

    if (!message || message.trim().length === 0) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      console.error('Missing environment variables');
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

    // Encode message in Base64
    const encodedMessage = Buffer.from(message).toString('base64');
    
    // Format message for Telegram
    const telegramMessage = `🕵️ ENCRYPTED MESSAGE RECEIVED 🕵️\n\n` +
      `🔐 Encoded: ${encodedMessage}\n\n` +
      `📝 Decoded: ${message}\n\n` +
      `⏰ Timestamp: ${new Date().toISOString()}`;

    // Send to Telegram
    const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
    
    const response = await fetch(telegramUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: telegramMessage,
        parse_mode: 'HTML',
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Telegram API error:', data);
      return NextResponse.json(
        { error: 'Failed to send message to Telegram' },
        { status: response.status }
      );
    }

    return NextResponse.json({
      success: true,
      encoded: encodedMessage,
      message: 'Message encrypted and delivered',
    });

  } catch (error) {
    console.error('Error sending message:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
