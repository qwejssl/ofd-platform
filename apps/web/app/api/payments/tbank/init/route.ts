import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'
import crypto from 'node:crypto'

type CheckoutItem = {
	productId?: string
	title: string
	termLabel?: string
	quantity: number
	price: number
}

type CheckoutPayload = {
	email: string
	customerName?: string
	phone?: string
	companyName?: string
	inn?: string
	comment?: string
	items: CheckoutItem[]
}

function generateOrderNumber() {
	const now = new Date()
	const y = now.getFullYear()
	const m = String(now.getMonth() + 1).padStart(2, '0')
	const d = String(now.getDate()).padStart(2, '0')
	const rand = Math.random().toString(36).slice(2, 8).toUpperCase()

	return `ORD-${y}${m}${d}-${rand}`
}

export async function POST(req: NextRequest) {
	try {
		const body = (await req.json()) as CheckoutPayload

		if (!body.email || !Array.isArray(body.items) || body.items.length === 0) {
			return NextResponse.json(
				{ error: 'Invalid payload: email and items are required' },
				{ status: 400 },
			)
		}

		const normalizedItems = body.items.map(item => ({
			...item,
			quantity: Math.max(1, item.quantity || 1),
			price: Math.max(0, item.price || 0),
		}))

		const amount = normalizedItems.reduce(
			(sum, item) => sum + item.price * item.quantity,
			0,
		)

		if (amount <= 0) {
			return NextResponse.json(
				{ error: 'Amount must be greater than 0' },
				{ status: 400 },
			)
		}

		const orderNumber = generateOrderNumber()
		const appBaseUrl = process.env.APP_BASE_URL || 'http://localhost:3000'

		const order = await prisma.order.create({
			data: {
				orderNumber,
				email: body.email,
				customerName: body.customerName,
				phone: body.phone,
				companyName: body.companyName,
				inn: body.inn,
				comment: body.comment,
				amount,
				provider: 'mock',
				status: 'payment_pending',
				items: {
					create: normalizedItems.map(item => ({
						productId: item.productId,
						title: item.title,
						termLabel: item.termLabel,
						quantity: item.quantity,
						price: item.price,
					})),
				},
			},
		})

		const mockPaymentId = `mock_${crypto.randomUUID()}`
		const paymentUrl = `${appBaseUrl}/mock-pay?order=${order.orderNumber}`

		await prisma.$transaction([
			prisma.order.update({
				where: { id: order.id },
				data: {
					providerOrderId: mockPaymentId,
				},
			}),
			prisma.paymentAttempt.create({
				data: {
					orderId: order.id,
					provider: 'mock',
					status: 'pending',
					amount: order.amount,
					paymentId: mockPaymentId,
					paymentUrl,
					rawInitResponse: {
						provider: 'mock',
						paymentUrl,
					},
				},
			}),
		])

		return NextResponse.json({
			success: true,
			orderId: order.id,
			orderNumber: order.orderNumber,
			paymentUrl,
			paymentId: mockPaymentId,
		})
	} catch (error) {
		console.error('Mock init error', error)

		return NextResponse.json(
			{
				error: error instanceof Error ? error.message : 'Internal server error',
			},
			{ status: 500 },
		)
	}
}
