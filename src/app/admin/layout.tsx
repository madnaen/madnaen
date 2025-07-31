import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Admin Dashboard - madnaen',
    description: 'Admin panel for managing portfolio content',
}

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {children}
        </div>
    )
}
