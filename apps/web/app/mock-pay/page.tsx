'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'

export default function MockPayPage() {
	const searchParams = useSearchParams()
	const router = useRouter()
	const orderNumber = searchParams.get('order')
	const [loading, setLoading] = useState<'paid' | 'failed' | null>(null)
	const [error, setError] = useState<string | null>(null)

	async function submit(status: 'paid' | 'failed') {
		if (!orderNumber) return

		setLoading(status)
		setError(null)

		try {
			const res = await fetch('/api/payments/mock/confirm', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					orderNumber,
					status,
				}),
			})

			const data = await res.json()

			if (!res.ok) {
				throw new Error(data.error || 'Request failed')
			}

			router.push(data.redirectUrl)
		} catch (e) {
			setError(e instanceof Error ? e.message : 'Unknown error')
		} finally {
			setLoading(null)
		}
	}

	return (
		<main className='mx-auto max-w-xl px-4 py-16'>
			<h1 className='text-3xl font-semibold'>Тестовая оплата</h1>
			<p className='mt-4 text-base text-neutral-600'>
				Заказ: {orderNumber || 'не найден'}
			</p>

			<div className='mt-8 rounded-2xl border p-6'>
				<p className='text-sm text-neutral-600'>
					Это локальная mock-страница вместо T-Bank. Выбери результат оплаты.
				</p>

				<div className='mt-6 flex gap-4'>
					<button
						onClick={() => submit('paid')}
						disabled={!orderNumber || loading !== null}
						className='rounded-xl bg-black px-5 py-3 text-white disabled:opacity-50'
					>
						{loading === 'paid' ? 'Обрабатываем...' : 'Оплата успешна'}
					</button>

					<button
						onClick={() => submit('failed')}
						disabled={!orderNumber || loading !== null}
						className='rounded-xl border px-5 py-3 disabled:opacity-50'
					>
						{loading === 'failed' ? 'Обрабатываем...' : 'Оплата отклонена'}
					</button>
				</div>

				{error ? <p className='mt-4 text-sm text-red-600'>{error}</p> : null}
			</div>
		</main>
	)
}
