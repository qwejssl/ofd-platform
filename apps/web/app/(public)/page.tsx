import { Button } from '@/components/ui/button'
import Link from 'next/link'

const trustPoints = [
	'Оформление без регистрации',
	'Отправка ключа на email',
	'Понятные условия оплаты и доставки',
]

const steps = [
	'Выберите провайдера и срок действия в каталоге',
	'Добавьте тариф в корзину',
	'Введите email и контактные данные',
	'Получите ключ и инструкцию на почту после обработки',
]

export default function HomePage() {
	return (
		<main className='bg-[#f8f8f6]'>
			<section className='border-b border-black/5 bg-white'>
				<div className='mx-auto max-w-[1200px] px-6 py-12 lg:py-14'>
					<div className='grid gap-8 xl:grid-cols-[1.02fr_0.98fr] xl:items-end'>
						<div className='max-w-3xl space-y-5'>
							<div className='space-y-4'>
								<p className='text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500'>
									Покупка ОФД-ключей
								</p>
								<h1 className='max-w-[12ch] text-[42px] font-semibold leading-[0.96] tracking-tight text-zinc-950 sm:text-[54px] lg:text-[60px]'>
									Один понятный путь к покупке ОФД-ключа
								</h1>
								<p className='max-w-2xl text-[17px] leading-8 text-zinc-600'>
									Откройте каталог, выберите провайдера и срок действия,
									оформите заказ и получите ключ активации с инструкцией на
									email после обработки.
								</p>
							</div>

							<div className='flex flex-col gap-3 sm:flex-row'>
								<Button
									asChild
									className='h-12 rounded-full bg-blue-600 px-6 text-white shadow-[0_10px_24px_rgba(37,99,235,0.18)] transition hover:bg-blue-700 hover:shadow-[0_14px_28px_rgba(37,99,235,0.24)]'
								>
									<Link href='/catalog'>Перейти в каталог</Link>
								</Button>

								<Button
									asChild
									variant='outline'
									className='h-12 rounded-full border-black/10 bg-white px-6 text-zinc-900 hover:bg-zinc-50'
								>
									<Link href='/delivery'>Как происходит доставка</Link>
								</Button>
							</div>
						</div>

						<div className='grid gap-3 sm:grid-cols-3'>
							{trustPoints.map(item => (
								<div
									key={item}
									className='rounded-[18px] border border-black/6 bg-[#f8f8f6] px-4 py-4'
								>
									<p className='text-sm font-medium leading-6 text-zinc-700'>
										{item}
									</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			<section>
				<div className='mx-auto grid max-w-[1200px] gap-6 px-6 py-8 lg:grid-cols-[1.04fr_0.96fr]'>
					<div className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] lg:p-8'>
						<div className='max-w-2xl space-y-3'>
							<p className='text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500'>
								Основной сценарий
							</p>
							<h2 className='text-[30px] font-semibold tracking-tight text-zinc-950'>
								Всё важное собрано в одном каталоге
							</h2>
							<p className='text-sm leading-7 text-zinc-600'>
								Вместо нескольких похожих страниц пользователь попадает в одну
								рабочую точку выбора: провайдер, срок действия, цена и переход к
								оформлению заказа.
							</p>
						</div>

						<div className='mt-6 rounded-[24px] border border-black/6 bg-[#f8f8f6] p-5'>
							<p className='text-sm font-semibold text-zinc-950'>
								Что есть в каталоге
							</p>
							<ul className='mt-4 space-y-3 text-sm leading-7 text-zinc-600'>
								<li>Провайдеры в одном месте.</li>
								<li>Переключение сроков действия внутри карточки.</li>
								<li>Сразу видимая цена.</li>
								<li>Прямой переход к checkout.</li>
							</ul>
						</div>
					</div>

					<aside className='space-y-4'>
						<div className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]'>
							<p className='text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500'>
								Как проходит покупка
							</p>

							<div className='mt-4 grid gap-3'>
								{steps.map((step, index) => (
									<div
										key={step}
										className='flex items-start gap-3 rounded-[20px] border border-black/6 bg-[#f8f8f6] px-4 py-4'
									>
										<div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-sm font-semibold text-white'>
											{index + 1}
										</div>
										<p className='text-sm leading-7 text-zinc-700'>{step}</p>
									</div>
								))}
							</div>

							<div className='mt-6'>
								<Button
									asChild
									className='h-11 w-full rounded-full bg-blue-600 text-white hover:bg-blue-700'
								>
									<Link href='/catalog'>Открыть каталог</Link>
								</Button>
							</div>
						</div>
					</aside>
				</div>
			</section>
		</main>
	)
}
