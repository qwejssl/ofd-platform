import { Button } from '@/components/ui/button'
import Link from 'next/link'

const reasons = [
	'Недостаточно средств на карте.',
	'Платёж был прерван пользователем.',
	'Банк отклонил операцию.',
	'Возникла временная ошибка платёжного шлюза.',
]

const actions = [
	{
		title: 'Проверьте данные карты',
		text: 'Иногда проблема возникает из-за ошибки в данных или ограничений банка.',
	},
	{
		title: 'Повторите оплату',
		text: 'Можно вернуться на страницу оформления и попробовать снова.',
	},
	{
		title: 'Свяжитесь с поддержкой',
		text: 'Если ошибка повторяется, поддержка поможет завершить заказ.',
	},
]

export default function PaymentErrorPage() {
	return (
		<main className='bg-[#f8f8f6]'>
			<section className='border-b border-black/5 bg-white'>
				<div className='mx-auto max-w-[1200px] px-6 py-12 lg:py-14'>
					<div className='grid gap-8 xl:grid-cols-[1.02fr_0.98fr] xl:items-end'>
						<div className='max-w-3xl space-y-5'>
							<div className='space-y-4'>
								<p className='text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500'>
									Ошибка оплаты
								</p>
								<h1 className='max-w-[12ch] text-[42px] font-semibold leading-[0.96] tracking-tight text-zinc-950 sm:text-[54px] lg:text-[60px]'>
									Оплата не была завершена
								</h1>
								<p className='max-w-2xl text-[17px] leading-8 text-zinc-600'>
									Платёж не прошёл или был прерван. Обычно помогает повторная
									попытка оплаты, проверка данных карты или обращение в
									поддержку.
								</p>
							</div>

							<div className='flex flex-col gap-3 sm:flex-row'>
								<Button
									asChild
									className='h-12 rounded-full bg-blue-600 px-6 text-white shadow-[0_10px_24px_rgba(37,99,235,0.18)] transition hover:bg-blue-700 hover:shadow-[0_14px_28px_rgba(37,99,235,0.24)]'
								>
									<Link href='/checkout'>Попробовать снова</Link>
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
									Заказ можно попробовать оплатить повторно
								</p>
							</div>
							<div className='rounded-[18px] border border-black/6 bg-[#f8f8f6] px-4 py-4'>
								<p className='text-sm font-medium leading-6 text-zinc-700'>
									Ошибка не всегда означает проблему с заказом
								</p>
							</div>
							<div className='rounded-[18px] border border-black/6 bg-[#f8f8f6] px-4 py-4'>
								<p className='text-sm font-medium leading-6 text-zinc-700'>
									Поддержка поможет завершить оформление
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section>
				<div className='mx-auto grid max-w-[1200px] gap-6 px-6 py-8 lg:grid-cols-[1.04fr_0.96fr]'>
					<div className='rounded-[32px] border border-red-100 bg-red-50 p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] lg:p-8'>
						<div className='flex items-start gap-4'>
							<div className='flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-red-600 text-2xl text-white'>
								!
							</div>

							<div className='space-y-3'>
								<h2 className='text-[30px] font-semibold tracking-tight text-zinc-950'>
									Не удалось подтвердить платёж
								</h2>
								<p className='max-w-2xl text-sm leading-7 text-zinc-700'>
									Это не обязательно означает проблему с заказом. Чаще всего
									помогает повторная попытка оплаты или выбор другого способа,
									если банк временно отклонил операцию.
								</p>
							</div>
						</div>

						<div className='mt-6 grid gap-3'>
							{reasons.map(reason => (
								<div
									key={reason}
									className='rounded-[20px] border border-white/70 bg-white/80 px-4 py-4'
								>
									<p className='text-sm leading-7 text-zinc-700'>{reason}</p>
								</div>
							))}
						</div>

						<div className='mt-6 flex flex-col gap-3 sm:flex-row'>
							<Button
								asChild
								className='h-11 rounded-full bg-blue-600 text-white hover:bg-blue-700'
							>
								<Link href='/checkout'>Попробовать снова</Link>
							</Button>

							<Button
								asChild
								variant='outline'
								className='h-11 rounded-full border-black/10 bg-white text-zinc-900 hover:bg-zinc-50'
							>
								<Link href='/catalog'>Вернуться в каталог</Link>
							</Button>
						</div>
					</div>

					<aside className='space-y-4'>
						<div className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] lg:p-7'>
							<div>
								<p className='text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500'>
									Что сделать дальше
								</p>
								<h2 className='mt-2 text-[30px] font-semibold tracking-tight text-zinc-950'>
									Следующие действия
								</h2>
							</div>

							<div className='mt-5 space-y-3'>
								{actions.map(action => (
									<div
										key={action.title}
										className='rounded-[20px] border border-black/6 bg-[#f8f8f6] p-4'
									>
										<p className='text-sm font-semibold text-zinc-950'>
											{action.title}
										</p>
										<p className='mt-1 text-sm leading-6 text-zinc-600'>
											{action.text}
										</p>
									</div>
								))}
							</div>

							<div className='mt-6'>
								<Button
									asChild
									variant='outline'
									className='h-11 w-full rounded-full border-black/10 bg-white text-zinc-900 hover:bg-zinc-50'
								>
									<Link href='/contacts'>Написать в поддержку</Link>
								</Button>
							</div>
						</div>

						<div className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]'>
							<p className='text-sm font-semibold text-zinc-950'>Важно</p>
							<p className='mt-3 text-sm leading-7 text-zinc-600'>
								Если деньги были списаны, но страница показала ошибку, не нужно
								сразу оплачивать повторно. Сначала проверьте email и свяжитесь с
								поддержкой, указав детали заказа.
							</p>
						</div>
					</aside>
				</div>
			</section>
		</main>
	)
}
