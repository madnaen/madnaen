import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth } from '@/lib/auth'

async function handler(req: NextRequest, { params }: { params: { id: string } }) {
  const id = params.id

  if (req.method === 'PUT') {
    try {
      const body = await req.json()
      const { name, category, level, description, active } = body

      const interest = await prisma.interest.update({
        where: { id },
        data: {
          name,
          category,
          level,
          description: description || null,
          active: active !== undefined ? active : true
        }
      })

      return NextResponse.json({
        success: true,
        data: interest
      })
    } catch (error) {
      console.error('Error updating interest:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to update interest' },
        { status: 500 }
      )
    }
  }

  if (req.method === 'PATCH') {
    try {
      const body = await req.json()
      const { action } = body

      if (action === 'toggle-active') {
        const currentInterest = await prisma.interest.findUnique({
          where: { id }
        })

        if (!currentInterest) {
          return NextResponse.json(
            { success: false, error: 'Interest not found' },
            { status: 404 }
          )
        }

        const updatedInterest = await prisma.interest.update({
          where: { id },
          data: { active: !currentInterest.active }
        })

        return NextResponse.json({
          success: true,
          data: updatedInterest
        })
      }

      return NextResponse.json(
        { success: false, error: 'Invalid action' },
        { status: 400 }
      )
    } catch (error) {
      console.error('Error toggling interest:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to toggle interest' },
        { status: 500 }
      )
    }
  }

  if (req.method === 'DELETE') {
    try {
      await prisma.interest.delete({
        where: { id }
      })

      return NextResponse.json({
        success: true,
        message: 'Interest deleted successfully'
      })
    } catch (error) {
      console.error('Error deleting interest:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to delete interest' },
        { status: 500 }
      )
    }
  }

  return NextResponse.json(
    { success: false, error: 'Method not allowed' },
    { status: 405 }
  )
}

export const PUT = withAuth(handler)
export const PATCH = withAuth(handler)
export const DELETE = withAuth(handler)
