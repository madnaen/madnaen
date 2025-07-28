import { NextResponse } from 'next/server';
import { getNowPlaying } from '@/lib/spotify';

export async function GET() {
    try {
        const response = await getNowPlaying();

        if (!response || !response.isPlaying) {
            return NextResponse.json({
                isPlaying: false,
                message: 'Not currently playing any music'
            });
        }

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error fetching now playing:', error);
        return NextResponse.json(
            {
                isPlaying: false,
                error: 'Failed to fetch currently playing track'
            },
            { status: 500 }
        );
    }
}
