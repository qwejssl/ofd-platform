import { Button } from '@/components/ui/button'
import Link from 'next/link'

const contactCards = [
	{
		title: 'Email поддержки',
		text: 'support@ofd-platform.ru',
		note: 'Лучший вариант для вопросов по заказу и отправке ключа.',
	},
	{
		title: 'Телефон',
		text: '+7 (800) 000-00-00',
		note: 'Подходит для срочных вопросов по оплате и обработке заказа.',
	},
	{
		title: 'Режим работы',
		text: 'Пн–Пт, 09:00–18:00',
		note: 'В нерабочее время ответы могут приходить с задержкой.',
	},
]

const reasons = [
	'Не пришёл ключ активации после оплаты.',
	'Платёж завершился с ошибкой или без подтверждения.',
	'Нужно уточнить провайдера, срок или детали заказа.',
]

export default function ContactsPage() {
	return (
		<main className='bg-[#f8f8f6]'>
			<section className='border-b border-black/5 bg-white'>
				<div className='mx-auto max-w-[1200px] px-6 py-12 lg:py-14'>
					<div className='grid gap-8 xl:grid-cols-[1.02fr_0.98fr] xl:items-end'>
						<div className='max-w-3xl space-y-5'>
							<div className='space-y-4'>
								<p className='text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500'>
									Контакты
								</p>
								<h1 className='max-w-[12ch] text-[42px] font-semibold leading-[0.96] tracking-tight text-zinc-950 sm:text-[54px] lg:text-[60px]'>
									Как связаться с поддержкой
								</h1>
								<p className='max-w-2xl text-[17px] leading-8 text-zinc-600'>
									Если у вас есть вопрос по заказу, оплате, отправке ключа или
									выбору тарифа, свяжитесь с поддержкой удобным способом.
								</p>
							</div>

							<div className='flex flex-col gap-3 sm:flex-row'>
								<Button
									asChild
									className='h-12 rounded-full bg-blue-600 px-6 text-white shadow-[0_10px_24px_rgba(37,99,235,0.18)] transition hover:bg-blue-700 hover:shadow-[0_14px_28px_rgba(37,99,235,0.24)]'
								>
									<Link href='/faq'>Открыть FAQ</Link>
								</Button>

								<Button
									asChild
									variant='outline'
									className='h-12 rounded-full border-black/10 bg-white px-6 text-zinc-900 hover:bg-zinc-50'
								>
									<Link href='/delivery'>Условия доставки</Link>
								</Button>
							</div>
						</div>

						<div className='grid gap-3 sm:grid-cols-3'>
							{contactCards.map(card => (
								<div
									key={card.title}
									className='rounded-[18px] border border-black/6 bg-[#f8f8f6] px-4 py-4'
								>
									<p className='text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400'>
										{card.title}
									</p>
									<p className='mt-2 text-sm font-semibold text-zinc-950'>
										{card.text}
									</p>
									<p className='mt-2 text-sm leading-6 text-zinc-600'>
										{card.note}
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
							<p className='text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500'>
								Когда писать
							</p>
							<h2 className='text-[30px] font-semibold tracking-tight text-zinc-950'>
								Поддержка поможет в типичных ситуациях
							</h2>
							<p className='text-sm leading-7 text-zinc-600'>
								Чем точнее вы опишете проблему, тем быстрее получится проверить
								заказ и дать ответ по вашему запросу.
							</p>
						</div>

						<div className='mt-6 grid gap-3'>
							{reasons.map((reason, index) => (
								<div
									key={reason}
									className='flex items-start gap-3 rounded-[20px] border border-black/6 bg-[#f8f8f6] px-4 py-4'
								>
									<div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-sm font-semibold text-white'>
										{index + 1}
									</div>
									<p className='text-sm leading-7 text-zinc-700'>{reason}</p>
								</div>
							))}
						</div>
					</div>

					<aside className='space-y-4'>
						<div className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]'>
							<p className='text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500'>
								Что указать в сообщении
							</p>

							<div className='mt-4 space-y-3'>
								<div className='rounded-[20px] border border-black/6 bg-[#f8f8f6] p-4'>
									<p className='text-sm font-semibold text-zinc-950'>
										Email из заказа
									</p>
									<p className='mt-1 text-sm leading-6 text-zinc-600'>
										Это поможет быстрее найти нужную заявку в обработке.
									</p>
								</div>

								<div className='rounded-[20px] border border-black/6 bg-[#f8f8f6] p-4'>
									<p className='text-sm font-semibold text-zinc-950'>
										Провайдер и срок действия
									</p>
									<p className='mt-1 text-sm leading-6 text-zinc-600'>
										Например: Платформа ОФД, 12 месяцев.
									</p>
								</div>

								<div className='rounded-[20px] border border-black/6 bg-[#f8f8f6] p-4'>
									<p className='text-sm font-semibold text-zinc-950'>
										Краткое описание проблемы
									</p>
									<p className='mt-1 text-sm leading-6 text-zinc-600'>
										Например: не пришло письмо, ошибка оплаты, нужен статус
										заказа.
									</p>
								</div>
							</div>

							<div className='mt-6'>
								<Button
									asChild
									variant='outline'
									className='h-11 w-full rounded-full border-black/10 bg-white text-zinc-900 hover:bg-zinc-50'
								>
									<Link href='/catalog'>Вернуться в каталог</Link>
								</Button>
							</div>
						</div>
					</aside>
				</div>
			</section>
		</main>
	)
}
