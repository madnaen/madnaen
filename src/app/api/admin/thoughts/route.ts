import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth } from '@/lib/auth'

export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url)
        const category = searchParams.get('category')
        const active = searchParams.get('active')

        const thoughts = await prisma.thought.findMany({
            where: {
                ...(category && { category }),
                ...(active && { active: active === 'true' })
            },
            orderBy: { createdAt: 'desc' }
        })

        return NextResponse.json({ success: true, data: thoughts })
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: 'Failed to fetch thoughts'
        }, { status: 500 })
    }
}

export const POST = withAuth(async (req: NextRequest) => {
    try {
        const { content, category, author, featured, active } = await req.json()

        if (!content) {
            return NextResponse.json({
                success: false,
                message: 'Content is required'
            }, { status: 400 })
        }

        const thought = await prisma.thought.create({
            data: { content, category, author, featured, active }
        })

        return NextResponse.json({ success: true, data: thought })
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: 'Failed to create thought'
        }, { status: 500 })
    }
})

export const PATCH = withAuth(async (req: NextRequest) => {
    try {
        const { id, ...updateData } = await req.json()

        const thought = await prisma.thought.update({
            where: { id },
            data: updateData
        })

        return NextResponse.json({ success: true, data: thought })
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: 'Failed to update thought'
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

        await prisma.thought.delete({
            where: { id }
        })

        return NextResponse.json({ success: true, message: 'Thought deleted' })
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: 'Failed to delete thought'
        }, { status: 500 })
    }
})
