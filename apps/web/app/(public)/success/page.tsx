import { Button } from '@/components/ui/button'
import Link from 'next/link'

const nextSteps = [
	'Заказ уже поступил в обработку.',
	'Менеджер проверит данные и подтверждение оплаты.',
	'Ключ активации и инструкция будут отправлены на email.',
	'Если потребуется уточнение, с клиентом свяжется поддержка.',
]

type SuccessPageProps = {
	searchParams?: Promise<{
		provider?: string
		duration?: string
		price?: string
		email?: string
	}>
}

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
	const params = (await searchParams) ?? {}

	const provider = params.provider || 'Платформа ОФД'
	const duration = params.duration || '12 месяцев'
	const price = params.price || '1 490 ₽'
	const email = params.email || 'client@example.com'

	return (
		<main className='bg-[#f8f8f6]'>
			<section className='border-b border-black/5 bg-white'>
				<div className='mx-auto max-w-[1200px] px-6 py-12 lg:py-14'>
					<div className='grid gap-8 xl:grid-cols-[1.02fr_0.98fr] xl:items-end'>
						<div className='max-w-3xl space-y-5'>
							<div className='space-y-4'>
								<p className='text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500'>
									Заказ оформлен
								</p>
								<h1 className='max-w-[12ch] text-[42px] font-semibold leading-[0.96] tracking-tight text-zinc-950 sm:text-[54px] lg:text-[60px]'>
									Оплата прошла успешно
								</h1>
								<p className='max-w-2xl text-[17px] leading-8 text-zinc-600'>
									Платёж принят, а заявка уже находится в обработке. Ключ
									активации и инструкция будут отправлены на указанный email
									после проверки заказа.
								</p>
							</div>

							<div className='flex flex-col gap-3 sm:flex-row'>
								<Button
									asChild
									className='h-12 rounded-full bg-blue-600 px-6 text-white shadow-[0_10px_24px_rgba(37,99,235,0.18)] transition hover:bg-blue-700 hover:shadow-[0_14px_28px_rgba(37,99,235,0.24)]'
								>
									<Link href='/catalog'>Вернуться в каталог</Link>
								</Button>

								<Button
									asChild
									variant='outline'
									className='h-12 rounded-full border-black/10 bg-white px-6 text-zinc-900 hover:bg-zinc-50'
								>
									<Link href='/contacts'>Связаться с поддержкой</Link>
								</Button>
							</div>
						</div>

						<div className='grid gap-3 sm:grid-cols-3'>
							<div className='rounded-[18px] border border-black/6 bg-[#f8f8f6] px-4 py-4'>
								<p className='text-sm font-medium leading-6 text-zinc-700'>
									Подтверждение оплаты уже получено
								</p>
							</div>
							<div className='rounded-[18px] border border-black/6 bg-[#f8f8f6] px-4 py-4'>
								<p className='text-sm font-medium leading-6 text-zinc-700'>
									Ключ и инструкция придут на email
								</p>
							</div>
							<div className='rounded-[18px] border border-black/6 bg-[#f8f8f6] px-4 py-4'>
								<p className='text-sm font-medium leading-6 text-zinc-700'>
									Поддержка доступна при вопросах по заказу
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section>
				<div className='mx-auto grid max-w-[1200px] gap-6 px-6 py-8 lg:grid-cols-[1.04fr_0.96fr]'>
					<div className='rounded-[32px] border border-green-100 bg-green-50 p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] lg:p-8'>
						<div className='flex items-start gap-4'>
							<div className='flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-green-600 text-2xl text-white'>
								✓
							</div>

							<div className='space-y-3'>
								<h2 className='text-[30px] font-semibold tracking-tight text-zinc-950'>
									Заказ принят в обработку
								</h2>
								<p className='max-w-2xl text-sm leading-7 text-zinc-700'>
									Обычно письмо с ключом и инструкцией приходит после проверки
									заказа в рабочее время. Если оформление было ночью, в выходной
									или праздничный день, обработка может занять немного больше
									времени.
								</p>
							</div>
						</div>

						<div className='mt-6 grid gap-3'>
							{nextSteps.map((step, index) => (
								<div
									key={step}
									className='flex items-start gap-3 rounded-[20px] border border-white/70 bg-white/80 px-4 py-4'
								>
									<div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-sm font-semibold text-white'>
										{index + 1}
									</div>
									<p className='text-sm leading-7 text-zinc-700'>{step}</p>
								</div>
							))}
						</div>
					</div>

					<aside className='space-y-4'>
						<div className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] lg:p-7'>
							<div>
								<p className='text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500'>
									Детали заказа
								</p>
								<h2 className='mt-2 text-[30px] font-semibold tracking-tight text-zinc-950'>
									Подтверждение
								</h2>
							</div>

							<div className='mt-5 rounded-[22px] border border-black/6 bg-[#f8f8f6] p-4'>
								<p className='text-sm font-semibold text-zinc-950'>
									{provider} — {duration}
								</p>
								<p className='mt-1 text-sm leading-6 text-zinc-600'>
									Электронный ключ будет отправлен на email после обработки.
								</p>
							</div>

							<div className='mt-5 space-y-3 border-t border-black/5 pt-5 text-sm text-zinc-600'>
								<div className='flex items-center justify-between gap-4'>
									<span>Номер заказа</span>
									<span className='font-medium text-zinc-950'>
										#OFD-2026-001
									</span>
								</div>
								<div className='flex items-center justify-between gap-4'>
									<span>Провайдер</span>
									<span className='font-medium text-zinc-950'>{provider}</span>
								</div>
								<div className='flex items-center justify-between gap-4'>
									<span>Срок</span>
									<span className='font-medium text-zinc-950'>{duration}</span>
								</div>
								<div className='flex items-center justify-between gap-4'>
									<span>Email</span>
									<span className='font-medium text-right text-zinc-950'>
										{email}
									</span>
								</div>
								<div className='flex items-center justify-between gap-4'>
									<span>Сумма</span>
									<span className='font-medium text-zinc-950'>{price}</span>
								</div>
							</div>

							<div className='mt-6 flex flex-col gap-3'>
								<Button
									asChild
									className='h-11 rounded-full bg-blue-600 text-white hover:bg-blue-700'
								>
									<Link href='/catalog'>Продолжить выбор</Link>
								</Button>

								<Button
									asChild
									variant='outline'
									className='h-11 rounded-full border-black/10 bg-white text-zinc-900 hover:bg-zinc-50'
								>
									<Link href='/contacts'>Написать в поддержку</Link>
								</Button>
							</div>
						</div>

						<div className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]'>
							<p className='text-sm font-semibold text-zinc-950'>
								Если письмо не пришло
							</p>
							<p className='mt-3 text-sm leading-7 text-zinc-600'>
								Проверьте папки «Спам» и «Промоакции». Если письмо не появилось,
								напишите в поддержку и укажите номер заказа.
							</p>
						</div>
					</aside>
				</div>
			</section>
		</main>
	)
}
