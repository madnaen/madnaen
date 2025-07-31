import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth } from '@/lib/auth'

export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url)
        const approved = searchParams.get('approved')

        const guestBookEntries = await prisma.guestBook.findMany({
            where: approved ? { approved: approved === 'true' } : {},
            orderBy: { createdAt: 'desc' },
            take: 50
        })

        return NextResponse.json({ success: true, data: guestBookEntries })
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: 'Failed to fetch guest book entries'
        }, { status: 500 })
    }
}

export async function POST(req: NextRequest) {
    try {
        const { name, message, email, website } = await req.json()

        if (!name || !message) {
            return NextResponse.json({
                success: false,
                message: 'Name and message are required'
            }, { status: 400 })
        }

        const entry = await prisma.guestBook.create({
            data: { name, message, email, website }
        })

        return NextResponse.json({ success: true, data: entry })
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: 'Failed to create guest book entry'
        }, { status: 500 })
    }
}

export const PATCH = withAuth(async (req: NextRequest) => {
    try {
        const { id, approved } = await req.json()

        const entry = await prisma.guestBook.update({
            where: { id },
            data: { approved }
        })

        return NextResponse.json({ success: true, data: entry })
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: 'Failed to update guest book entry'
        }, { status: 500 })
    }
})

export const DELETE = withAuth(async (req: NextRequest) => {
    try {
        const { searchParams } = new URL(req.url)
        const id = searchParams.get('id')

        if (!id) {
            return NextResponse.json({
                success: false,
                message: 'ID is required'
            }, { status: 400 })
        }

        await prisma.guestBook.delete({
            where: { id }
        })

        return NextResponse.json({ success: true, message: 'Entry deleted' })
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: 'Failed to delete guest book entry'
        }, { status: 500 })
    }
})
