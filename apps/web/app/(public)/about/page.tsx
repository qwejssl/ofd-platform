import { Button } from '@/components/ui/button'
import Link from 'next/link'

const values = [
	'Понятный каталог без перегруза и лишних решений.',
	'Оформление заказа без регистрации и длинных сценариев.',
	'Прозрачное объяснение доставки, оплаты и получения ключа.',
]

const sections = [
	{
		title: 'Что делает платформа',
		text: 'OFD Platform помогает быстро выбрать провайдера, срок действия и перейти к оформлению без лишнего поиска по разным страницам.',
	},
	{
		title: 'Для кого это сделано',
		text: 'Сайт рассчитан на пользователей, которым нужен понятный и быстрый сценарий покупки ОФД-ключа для бизнеса или онлайн-кассы.',
	},
	{
		title: 'Что важно в опыте',
		text: 'Главный акцент сделан на предсказуемости: пользователь заранее понимает, что он покупает, как проходит оплата и когда ждать письмо.',
	},
]

export default function AboutPage() {
	return (
		<main className='bg-[#f8f8f6]'>
			<section className='border-b border-black/5 bg-white'>
				<div className='mx-auto max-w-[1200px] px-6 py-12 lg:py-14'>
					<div className='grid gap-8 xl:grid-cols-[1.02fr_0.98fr] xl:items-end'>
						<div className='max-w-3xl space-y-5'>
							<div className='space-y-4'>
								<p className='text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500'>
									О нас
								</p>
								<h1 className='max-w-[12ch] text-[42px] font-semibold leading-[0.96] tracking-tight text-zinc-950 sm:text-[54px] lg:text-[60px]'>
									Платформа для быстрой покупки ОФД-ключей
								</h1>
								<p className='max-w-2xl text-[17px] leading-8 text-zinc-600'>
									Мы строим сервис, в котором путь от выбора провайдера до
									оформления заказа остаётся понятным, аккуратным и коротким.
								</p>
							</div>

							<div className='flex flex-col gap-3 sm:flex-row'>
								<Button
									asChild
									className='h-12 rounded-full bg-blue-600 px-6 text-white shadow-[0_10px_24px_rgba(37,99,235,0.18)] transition hover:bg-blue-700 hover:shadow-[0_14px_28px_rgba(37,99,235,0.24)]'
								>
									<Link href='/catalog'>Открыть каталог</Link>
								</Button>

								<Button
									asChild
									variant='outline'
									className='h-12 rounded-full border-black/10 bg-white px-6 text-zinc-900 hover:bg-zinc-50'
								>
									<Link href='/contacts'>Связаться с нами</Link>
								</Button>
							</div>
						</div>

						<div className='grid gap-3 sm:grid-cols-3'>
							{values.map(item => (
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
					<div className='space-y-4'>
						{sections.map(section => (
							<article
								key={section.title}
								className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] lg:p-8'
							>
								<h2 className='text-[30px] font-semibold tracking-tight text-zinc-950'>
									{section.title}
								</h2>
								<p className='mt-4 max-w-2xl text-sm leading-7 text-zinc-600'>
									{section.text}
								</p>
							</article>
						))}
					</div>

					<aside className='space-y-4'>
						<div className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]'>
							<p className='text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500'>
								Принцип работы
							</p>
							<div className='mt-4 space-y-3'>
								<div className='rounded-[20px] border border-black/6 bg-[#f8f8f6] p-4'>
									<p className='text-sm font-semibold text-zinc-950'>
										Выбор тарифа
									</p>
									<p className='mt-1 text-sm leading-6 text-zinc-600'>
										Пользователь быстро находит провайдера и срок действия.
									</p>
								</div>
								<div className='rounded-[20px] border border-black/6 bg-[#f8f8f6] p-4'>
									<p className='text-sm font-semibold text-zinc-950'>
										Оформление заказа
									</p>
									<p className='mt-1 text-sm leading-6 text-zinc-600'>
										Контактные данные и email указываются без сложной анкеты.
									</p>
								</div>
								<div className='rounded-[20px] border border-black/6 bg-[#f8f8f6] p-4'>
									<p className='text-sm font-semibold text-zinc-950'>
										Получение ключа
									</p>
									<p className='mt-1 text-sm leading-6 text-zinc-600'>
										После обработки ключ и инструкция приходят на email.
									</p>
								</div>
							</div>
						</div>
					</aside>
				</div>
			</section>
		</main>
	)
}
