import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth } from '@/lib/auth'

async function handler(req: NextRequest, { params }: { params: { id: string } }) {
  const id = params.id

  if (req.method === 'PUT') {
    try {
      const body = await req.json()
      const { title, category, description, rating, link, imageUrl } = body

      const recommendation = await prisma.recommendation.update({
        where: { id },
        data: {
          title,
          category,
          description: description || null,
          rating: parseInt(rating),
          link: link || null,
          imageUrl: imageUrl || null
        }
      })

      return NextResponse.json({
        success: true,
        data: recommendation
      })
    } catch (error) {
      console.error('Error updating recommendation:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to update recommendation' },
        { status: 500 }
      )
    }
  }

  if (req.method === 'PATCH') {
    try {
      const body = await req.json()
      const { action } = body

      if (action === 'toggle-featured') {
        const currentRec = await prisma.recommendation.findUnique({
          where: { id }
        })

        if (!currentRec) {
          return NextResponse.json(
            { success: false, error: 'Recommendation not found' },
            { status: 404 }
          )
        }

        const updatedRec = await prisma.recommendation.update({
          where: { id },
          data: { featured: !currentRec.featured }
        })

        return NextResponse.json({
          success: true,
          data: updatedRec
        })
      }

      return NextResponse.json(
        { success: false, error: 'Invalid action' },
        { status: 400 }
      )
    } catch (error) {
      console.error('Error toggling recommendation:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to toggle recommendation' },
        { status: 500 }
      )
    }
  }

  if (req.method === 'DELETE') {
    try {
      await prisma.recommendation.delete({
        where: { id }
      })

      return NextResponse.json({
        success: true,
        message: 'Recommendation deleted successfully'
      })
    } catch (error) {
      console.error('Error deleting recommendation:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to delete recommendation' },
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
