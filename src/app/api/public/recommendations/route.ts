import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    try {
        const recommendations = await prisma.recommendation.findMany({
            where: {
                // Hanya ambil yang featured atau semua jika tidak ada featured flag
            },
            orderBy: { createdAt: 'desc' },
            take: 6 // Batasi 6 untuk homepage
        })

        return NextResponse.json({
            success: true,
            data: recommendations
        })
    } catch (error) {
        console.error('Error fetching public recommendations:', error)
        return NextResponse.json(
            { success: false, error: 'Failed to fetch recommendations' },
            { status: 500 }
        )
    }
}
