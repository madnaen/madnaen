import { NextResponse } from 'next/server';
import { getRecentlyPlayed } from '@/lib/spotify';

export async function GET() {
    try {
        const response = await getRecentlyPlayed();

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error fetching recently played:', error);
        return NextResponse.json(
            {
                tracks: [],
                error: 'Failed to fetch recently played tracks'
            },
            { status: 500 }
        );
    }
}
