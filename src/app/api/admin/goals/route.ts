import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth } from '@/lib/auth'

export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url)
        const category = searchParams.get('category')
        const completed = searchParams.get('completed')

        const goals = await prisma.goal.findMany({
            where: {
                ...(category && { category }),
                ...(completed && { completed: completed === 'true' })
            },
            orderBy: [
                { priority: 'desc' },
                { dueDate: 'asc' },
                { createdAt: 'desc' }
            ]
        })

        return NextResponse.json({ success: true, data: goals })
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: 'Failed to fetch goals'
        }, { status: 500 })
    }
}

export const POST = withAuth(async (req: NextRequest) => {
    try {
        const { title, description, category, priority, dueDate } = await req.json()

        if (!title) {
            return NextResponse.json({
                success: false,
                message: 'Title is required'
            }, { status: 400 })
        }

        const goal = await prisma.goal.create({
            data: {
                title,
                description,
                category,
                priority,
                dueDate: dueDate ? new Date(dueDate) : null
            }
        })

        return NextResponse.json({ success: true, data: goal })
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: 'Failed to create goal'
        }, { status: 500 })
    }
})

export const PATCH = withAuth(async (req: NextRequest) => {
    try {
        const { id, dueDate, ...updateData } = await req.json()

        const goal = await prisma.goal.update({
            where: { id },
            data: {
                ...updateData,
                ...(dueDate && { dueDate: new Date(dueDate) })
            }
        })

        return NextResponse.json({ success: true, data: goal })
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: 'Failed to update goal'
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

        await prisma.goal.delete({
            where: { id }
        })

        return NextResponse.json({ success: true, message: 'Goal deleted' })
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: 'Failed to delete goal'
        }, { status: 500 })
    }
})
