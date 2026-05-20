import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { ReactNode } from 'react'
import { SiteChrome } from '../app/(public)/_components/site-chrome'
import './globals.css'

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
})

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
})

export const metadata: Metadata = {
	title: 'OFD Platform',
	description: 'Платформа для продажи ОФД-ключей',
}

type RootLayoutProps = Readonly<{
	children: ReactNode
}>

export default function RootLayout({ children }: RootLayoutProps) {
	return (
		<html lang='ru'>
			<body
				className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-[#f7f7f5] text-zinc-900 antialiased`}
			>
				<SiteChrome>{children}</SiteChrome>
			</body>
		</html>
	)
}
