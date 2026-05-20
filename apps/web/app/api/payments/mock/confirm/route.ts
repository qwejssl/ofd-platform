import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'

type ConfirmPayload = {
	orderNumber?: string
	status?: 'paid' | 'failed'
}

export async function POST(req: NextRequest) {
	try {
		const body = (await req.json()) as ConfirmPayload

		if (!body.orderNumber || !body.status) {
			return NextResponse.json(
				{ error: 'orderNumber and status are required' },
				{ status: 400 },
			)
		}

		const order = await prisma.order.findUnique({
			where: { orderNumber: body.orderNumber },
			include: {
				paymentAttempts: {
					orderBy: { createdAt: 'desc' },
					take: 1,
				},
			},
		})

		if (!order) {
			return NextResponse.json({ error: 'Order not found' }, { status: 404 })
		}

		const paymentAttempt = order.paymentAttempts[0]

		await prisma.$transaction([
			prisma.order.update({
				where: { id: order.id },
				data: {
					status: body.status === 'paid' ? 'paid' : 'failed',
					paidAt: body.status === 'paid' ? new Date() : null,
				},
			}),
			...(paymentAttempt
				? [
						prisma.paymentAttempt.update({
							where: { id: paymentAttempt.id },
							data: {
								status: body.status === 'paid' ? 'confirmed' : 'rejected',
								rawWebhookPayload: {
									provider: 'mock',
									simulatedStatus: body.status,
									updatedAt: new Date().toISOString(),
								},
							},
						}),
					]
				: []),
			prisma.webhookEvent.create({
				data: {
					provider: 'mock',
					eventKey: `mock:${body.orderNumber}:${body.status}:${Date.now()}`,
					eventType: body.status,
					paymentId: paymentAttempt?.paymentId || null,
					orderId: order.id,
					payload: {
						provider: 'mock',
						orderNumber: body.orderNumber,
						status: body.status,
					},
					processedAt: new Date(),
				},
			}),
		])

		return NextResponse.json({
			success: true,
			redirectUrl:
				body.status === 'paid'
					? `/success?order=${order.orderNumber}`
					: `/payment-error?order=${order.orderNumber}`,
		})
	} catch (error) {
		console.error('Mock confirm error', error)

		return NextResponse.json(
			{
				error: error instanceof Error ? error.message : 'Internal server error',
			},
			{ status: 500 },
		)
	}
}
