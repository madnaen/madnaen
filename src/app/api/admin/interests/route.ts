import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth } from '@/lib/auth'

async function handler(req: NextRequest) {
  if (req.method === 'GET') {
    try {
      const interests = await prisma.interest.findMany({
        orderBy: { createdAt: 'desc' }
      })

      return NextResponse.json({
        success: true,
        data: interests
      })
    } catch (error) {
      console.error('Error fetching interests:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to fetch interests' },
        { status: 500 }
      )
    }
  }

  if (req.method === 'POST') {
    try {
      const body = await req.json()
      const { name, category, level, description, active } = body

      if (!name || !category || !level) {
        return NextResponse.json(
          { success: false, error: 'Name, category, and level are required' },
          { status: 400 }
        )
      }

      const interest = await prisma.interest.create({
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
      console.error('Error creating interest:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to create interest' },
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
