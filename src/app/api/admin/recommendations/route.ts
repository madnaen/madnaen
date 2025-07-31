import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth } from '@/lib/auth'

async function handler(req: NextRequest) {
  if (req.method === 'GET') {
    try {
      const recommendations = await prisma.recommendation.findMany({
        orderBy: { createdAt: 'desc' }
      })

      return NextResponse.json({
        success: true,
        data: recommendations
      })
    } catch (error) {
      console.error('Error fetching recommendations:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to fetch recommendations' },
        { status: 500 }
      )
    }
  }

  if (req.method === 'POST') {
    try {
      const body = await req.json()
      const { title, category, description, rating, link, imageUrl } = body

      if (!title || !category || !rating) {
        return NextResponse.json(
          { success: false, error: 'Title, category, and rating are required' },
          { status: 400 }
        )
      }

      const recommendation = await prisma.recommendation.create({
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
      console.error('Error creating recommendation:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to create recommendation' },
        { status: 500 }
      )
    }
  }

  return NextResponse.json(
    { success: false, error: 'Method not allowed' },
    { status: 405 }
  )
}

export const GET = withAuth(handler)
export const POST = withAuth(handler)
