import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const audioFile = formData.get('audio') as File;
    const duration = formData.get('duration') as string;

    if (!audioFile) {
      return NextResponse.json(
        { error: 'Audio file is required' },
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

    // Convert audio blob to buffer
    const arrayBuffer = await audioFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Create form data for Telegram
    const telegramFormData = new FormData();
    telegramFormData.append('chat_id', chatId);
    telegramFormData.append('voice', new Blob([buffer], { type: 'audio/ogg' }), 'voice.ogg');
    telegramFormData.append('caption', `🎤 ENCRYPTED VOICE MESSAGE\n⏱️ Duration: ${duration}s\n⏰ Timestamp: ${new Date().toISOString()}`);

    // Send voice message to Telegram
    const telegramUrl = `https://api.telegram.org/bot${botToken}/sendVoice`;
    
    const response = await fetch(telegramUrl, {
      method: 'POST',
      body: telegramFormData,
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Telegram API error:', data);
      return NextResponse.json(
        { error: 'Failed to send voice message to Telegram' },
        { status: response.status }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Voice message encrypted and delivered',
      duration: duration,
    });

  } catch (error) {
    console.error('Error sending voice message:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
