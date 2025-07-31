import { PrismaClient } from '@prisma/client';
import { NextRequest } from 'next/server';

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
    try {
        const url = new URL(request.url);
        const limit = url.searchParams.get('limit');

        const interests = await prisma.interest.findMany({
            where: {
                active: true
            },
            orderBy: [
                { level: 'desc' },
                { name: 'asc' }
            ],
            ...(limit && { take: parseInt(limit) })
        });

        return Response.json({
            success: true,
            data: interests,
            count: interests.length
        });
    } catch (error) {
        console.error('Error fetching interests:', error);
        return Response.json(
            { success: false, error: 'Failed to fetch interests' },
            { status: 500 }
        );
    } finally {
        await prisma.$disconnect();
    }
}
