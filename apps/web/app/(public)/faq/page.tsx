import Link from 'next/link'

const faqGroups = [
	{
		title: 'Покупка и оплата',
		items: [
			{
				question: 'Нужно ли регистрироваться для покупки?',
				answer:
					'Нет, заказ можно оформить без регистрации, указав необходимые контактные данные и email.',
			},
			{
				question: 'Когда заказ считается оформленным?',
				answer:
					'После успешной оплаты заказ поступает в обработку, а данные передаются менеджеру для проверки.',
			},
			{
				question: 'Почему оплата может не пройти?',
				answer:
					'Причины могут быть разными: недостаточно средств, ограничение банка, ошибка в данных карты или временный сбой платёжного шлюза.',
			},
		],
	},
	{
		title: 'Получение ключа',
		items: [
			{
				question: 'Куда приходит ключ активации?',
				answer:
					'Ключ активации и инструкция отправляются на email, указанный при оформлении заказа.',
			},
			{
				question: 'Сразу ли приходит письмо после оплаты?',
				answer:
					'Не всегда. Сначала заказ проходит обработку, поэтому письмо может прийти позже, особенно в нерабочее время.',
			},
			{
				question: 'Что делать, если письмо не пришло?',
				answer:
					'Проверьте папки «Спам» и «Промоакции». Если письма нет, свяжитесь с поддержкой и укажите детали заказа.',
			},
		],
	},
	{
		title: 'Тарифы и сроки',
		items: [
			{
				question: 'Как выбрать срок действия?',
				answer:
					'Обычно пользователь выбирает срок по удобству продления и своему рабочему сценарию: краткосрочный, стандартный или долгосрочный вариант.',
			},
			{
				question: 'Можно ли сравнить тарифы разных провайдеров?',
				answer:
					'Да, лучше делать это через общий каталог, где можно быстро посмотреть провайдера, срок действия и стоимость.',
			},
			{
				question: 'Можно ли продлить действующий ключ?',
				answer:
					'Да, в зависимости от провайдера можно оформить подходящий тариф продления.',
			},
		],
	},
]

export default function FaqPage() {
	return (
		<main className='bg-[#f8f8f6]'>
			<section className='border-b border-black/5 bg-white'>
				<div className='mx-auto max-w-[1200px] px-6 py-12 lg:py-14'>
					<div className='max-w-3xl space-y-4'>
						<p className='text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500'>
							FAQ
						</p>
						<h1 className='max-w-[12ch] text-[42px] font-semibold leading-[0.96] tracking-tight text-zinc-950 sm:text-[54px] lg:text-[60px]'>
							Частые вопросы по покупке и получению ОФД-ключей
						</h1>
						<p className='max-w-2xl text-[17px] leading-8 text-zinc-600'>
							Откройте нужный раздел и посмотрите популярные вопросы по оплате,
							обработке заказа, отправке ключа и выбору тарифа.
						</p>
					</div>
				</div>
			</section>

			<section>
				<div className='mx-auto max-w-[1200px] px-6 py-8'>
					<div className='space-y-4'>
						{faqGroups.map(group => (
							<details
								key={group.title}
								className='group rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] lg:p-8'
							>
								<summary className='flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden'>
									<div className='max-w-2xl'>
										<p className='text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500'>
											Раздел
										</p>
										<h2 className='mt-2 text-[30px] font-semibold tracking-tight text-zinc-950'>
											{group.title}
										</h2>
										<p className='mt-3 text-sm leading-7 text-zinc-600'>
											Нажмите, чтобы развернуть список популярных вопросов по
											этой теме.
										</p>
									</div>

									<span className='shrink-0 text-zinc-400 transition duration-200 group-open:rotate-90 group-open:text-zinc-700'>
										<svg
											xmlns='http://www.w3.org/2000/svg'
											width='22'
											height='22'
											viewBox='0 0 24 24'
											fill='none'
											stroke='currentColor'
											strokeWidth='2'
											strokeLinecap='round'
											strokeLinejoin='round'
										>
											<path d='m9 18 6-6-6-6' />
										</svg>
									</span>
								</summary>

								<div className='mt-6 grid gap-3 border-t border-black/5 pt-6'>
									{group.items.map(item => (
										<article
											key={item.question}
											className='rounded-[22px] border border-black/6 bg-[#f8f8f6] p-5'
										>
											<h3 className='text-base font-semibold text-zinc-950'>
												{item.question}
											</h3>
											<p className='mt-2 text-sm leading-7 text-zinc-600'>
												{item.answer}
											</p>
										</article>
									))}
								</div>
							</details>
						))}

						<section className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] lg:p-8'>
							<div className='max-w-2xl space-y-3'>
								<p className='text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500'>
									Нужна помощь
								</p>
								<h2 className='text-[30px] font-semibold tracking-tight text-zinc-950'>
									Не нашли нужный ответ?
								</h2>
								<p className='text-sm leading-7 text-zinc-600'>
									Если вопрос не закрыт, лучше сразу написать в поддержку и
									указать провайдера, срок действия и email, использованный в
									заказе.
								</p>
							</div>

							<div className='mt-6 flex flex-col gap-3 sm:flex-row'>
								<Link
									href='/contacts'
									className='inline-flex h-11 items-center justify-center rounded-full bg-blue-600 px-5 text-sm font-medium text-white transition hover:bg-blue-700'
								>
									Связаться с поддержкой
								</Link>
								<Link
									href='/delivery'
									className='inline-flex h-11 items-center justify-center rounded-full border border-black/10 bg-white px-5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50'
								>
									Посмотреть доставку
								</Link>
							</div>
						</section>
					</div>
				</div>
			</section>
		</main>
	)
}
