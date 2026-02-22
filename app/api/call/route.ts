import { NextRequest, NextResponse } from 'next/server';

interface CallNotification {
  type: 'start' | 'end';
  duration?: number;
}

export async function POST(request: NextRequest) {
  try {
    const { type, duration }: CallNotification = await request.json();

    if (!type) {
      return NextResponse.json(
        { error: 'Call type is required' },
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

    let message = '';
    
    if (type === 'start') {
      message = `📞 SECURE CALL INITIATED\n\n` +
        `🔐 Status: Connection Established\n` +
        `🛡️ Encryption: Active\n` +
        `⏰ Started: ${new Date().toISOString()}\n\n` +
        `⚠️ Secure voice communication in progress`;
    } else if (type === 'end') {
      const formatDuration = (seconds: number = 0) => {
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        
        if (hrs > 0) {
          return `${hrs}h ${mins}m ${secs}s`;
        }
        return `${mins}m ${secs}s`;
      };

      message = `📴 SECURE CALL ENDED\n\n` +
        `⏱️ Duration: ${formatDuration(duration)}\n` +
        `🔐 Encryption: Maintained\n` +
        `⏰ Ended: ${new Date().toISOString()}\n\n` +
        `✓ Connection terminated securely`;
    }

    // Send to Telegram
    const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
    
    const response = await fetch(telegramUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML',
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Telegram API error:', data);
      return NextResponse.json(
        { error: 'Failed to send notification to Telegram' },
        { status: response.status }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Call notification sent',
    });

  } catch (error) {
    console.error('Error sending call notification:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
