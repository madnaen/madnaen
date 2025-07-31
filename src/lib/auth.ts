import { NextRequest, NextResponse } from 'next/server'

export function withAuth(handler: (req: NextRequest, context?: any) => Promise<Response>) {
    return async (req: NextRequest, context?: any) => {
        const authHeader = req.headers.get('authorization')

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const token = authHeader.substring(7)
        const adminPassword = process.env.ADMIN_PASSWORD

        if (token !== adminPassword) {
            return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
        }

        return handler(req, context)
    }
}
