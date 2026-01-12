import './globals.css'
import type { Metadata } from 'next'
import { AuthProvider } from '@/contexts/AuthContext'

export const metadata: Metadata = {
    title: 'IndianBites - AI-Powered Recipe Discovery',
    description: 'Discover authentic Indian recipes and global cuisine with AI-powered recipe generation and smart meal planning.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>
                <AuthProvider>
                    {children}
                </AuthProvider>
            </body>
        </html>
    )
}
