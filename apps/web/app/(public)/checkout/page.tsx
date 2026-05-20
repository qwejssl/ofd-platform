'use client'

import { Button } from '@/components/ui/button'
import { useCartStore } from '@/store/cart-store'
import Link from 'next/link'
import { useMemo, useState } from 'react'

type PaymentMethod = 'card' | 'sbp'

function formatPrice(value: number) {
	return `${value.toLocaleString('ru-RU')} ₽`
}

export default function CheckoutPage() {
	const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card')
	const [email, setEmail] = useState('')
	const [name, setName] = useState('')
	const [phone, setPhone] = useState('')
	const [agree, setAgree] = useState(true)

	const items = useCartStore(state => state.items)
	const hydrated = useCartStore(state => state.hydrated)

	const total = useMemo(
		() => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
		[items],
	)

	const itemsCount = useMemo(
		() => items.reduce((sum, item) => sum + item.quantity, 0),
		[items],
	)

	if (!hydrated) {
		return (
			<main className='bg-[#f8f8f6]'>
				<section className='border-b border-black/5 bg-white'>
					<div className='mx-auto max-w-[1200px] px-6 py-12 lg:py-14'>
						<div className='max-w-3xl space-y-4'>
							<p className='text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500'>
								Оформление заказа
							</p>
							<h1 className='max-w-[12ch] text-[42px] font-semibold leading-[0.96] tracking-tight text-zinc-950 sm:text-[54px] lg:text-[60px]'>
								Загружаем заказ
							</h1>
						</div>
					</div>
				</section>
			</main>
		)
	}

	if (items.length === 0) {
		return (
			<main className='bg-[#f8f8f6]'>
				<section className='border-b border-black/5 bg-white'>
					<div className='mx-auto max-w-[1200px] px-6 py-12 lg:py-14'>
						<div className='max-w-3xl space-y-4'>
							<p className='text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500'>
								Оформление заказа
							</p>
							<h1 className='max-w-[12ch] text-[42px] font-semibold leading-[0.96] tracking-tight text-zinc-950 sm:text-[54px] lg:text-[60px]'>
								Сначала добавьте товары в корзину
							</h1>
							<p className='max-w-2xl text-[17px] leading-8 text-zinc-600'>
								Перед checkout нужно выбрать хотя бы один тариф в каталоге и
								добавить его в корзину.
							</p>

							<div className='pt-2'>
								<Button
									asChild
									className='h-12 rounded-full bg-blue-600 px-6 text-white hover:bg-blue-700'
								>
									<Link href='/catalog'>Перейти в каталог</Link>
								</Button>
							</div>
						</div>
					</div>
				</section>
			</main>
		)
	}

	return (
		<main className='bg-[#f8f8f6]'>
			<section className='border-b border-black/5 bg-white'>
				<div className='mx-auto max-w-[1200px] px-6 py-12 lg:py-14'>
					<div className='max-w-3xl space-y-4'>
						<p className='text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500'>
							Оформление заказа
						</p>
						<h1 className='max-w-[12ch] text-[42px] font-semibold leading-[0.96] tracking-tight text-zinc-950 sm:text-[54px] lg:text-[60px]'>
							Проверьте данные и завершите покупку
						</h1>
						<p className='max-w-2xl text-[17px] leading-8 text-zinc-600'>
							На этом шаге пользователь оставляет контактные данные, выбирает
							способ оплаты и подтверждает заказ перед отправкой ключа на email.
						</p>
					</div>
				</div>
			</section>

			<section>
				<div className='mx-auto grid max-w-[1200px] gap-6 px-6 py-8 lg:grid-cols-[1.04fr_0.96fr]'>
					<div className='space-y-4'>
						<section className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] lg:p-8'>
							<div className='max-w-2xl space-y-3'>
								<p className='text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500'>
									Контактные данные
								</p>
								<h2 className='text-[30px] font-semibold tracking-tight text-zinc-950'>
									Куда отправить ключ и инструкцию
								</h2>
								<p className='text-sm leading-7 text-zinc-600'>
									Укажите email и контакты, чтобы можно было быстро подтвердить
									заказ и отправить письмо после обработки.
								</p>
							</div>

							<div className='mt-6 grid gap-4 sm:grid-cols-2'>
								<label className='space-y-2'>
									<span className='text-sm font-medium text-zinc-900'>
										Email
									</span>
									<input
										type='email'
										value={email}
										onChange={event => setEmail(event.target.value)}
										placeholder='you@example.com'
										className='h-12 w-full rounded-[18px] border border-black/8 bg-[#f8f8f6] px-4 text-sm text-zinc-900 outline-none transition focus:border-blue-500 focus:bg-white'
									/>
								</label>

								<label className='space-y-2'>
									<span className='text-sm font-medium text-zinc-900'>
										Контактное лицо
									</span>
									<input
										type='text'
										value={name}
										onChange={event => setName(event.target.value)}
										placeholder='Иван Иванов'
										className='h-12 w-full rounded-[18px] border border-black/8 bg-[#f8f8f6] px-4 text-sm text-zinc-900 outline-none transition focus:border-blue-500 focus:bg-white'
									/>
								</label>

								<label className='space-y-2 sm:col-span-2'>
									<span className='text-sm font-medium text-zinc-900'>
										Телефон
									</span>
									<input
										type='tel'
										value={phone}
										onChange={event => setPhone(event.target.value)}
										placeholder='+7 (999) 000-00-00'
										className='h-12 w-full rounded-[18px] border border-black/8 bg-[#f8f8f6] px-4 text-sm text-zinc-900 outline-none transition focus:border-blue-500 focus:bg-white'
									/>
								</label>
							</div>
						</section>

						<section className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] lg:p-8'>
							<div className='max-w-2xl space-y-3'>
								<p className='text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500'>
									Способ оплаты
								</p>
								<h2 className='text-[30px] font-semibold tracking-tight text-zinc-950'>
									Выберите удобный вариант
								</h2>
							</div>

							<div className='mt-6 grid gap-3'>
								<button
									type='button'
									onClick={() => setPaymentMethod('card')}
									className={`rounded-[22px] border px-5 py-4 text-left transition ${
										paymentMethod === 'card'
											? 'border-blue-200 bg-blue-50/70'
											: 'border-black/6 bg-[#f8f8f6] hover:border-black/10'
									}`}
								>
									<p className='text-sm font-semibold text-zinc-950'>
										Банковская карта
									</p>
									<p className='mt-1 text-sm leading-6 text-zinc-600'>
										Оплата онлайн с переходом на защищённую платёжную страницу.
									</p>
								</button>

								<button
									type='button'
									onClick={() => setPaymentMethod('sbp')}
									className={`rounded-[22px] border px-5 py-4 text-left transition ${
										paymentMethod === 'sbp'
											? 'border-blue-200 bg-blue-50/70'
											: 'border-black/6 bg-[#f8f8f6] hover:border-black/10'
									}`}
								>
									<p className='text-sm font-semibold text-zinc-950'>
										Система быстрых платежей
									</p>
									<p className='mt-1 text-sm leading-6 text-zinc-600'>
										Быстрая оплата по QR-коду или через приложение банка.
									</p>
								</button>
							</div>
						</section>

						<section className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]'>
							<label className='flex items-start gap-3'>
								<input
									type='checkbox'
									checked={agree}
									onChange={event => setAgree(event.target.checked)}
									className='mt-1 h-4 w-4 rounded border-black/20 text-blue-600'
								/>
								<span className='text-sm leading-7 text-zinc-600'>
									Я подтверждаю корректность данных заказа и соглашаюсь с
									условиями обработки персональных данных и правилами оплаты.
								</span>
							</label>
						</section>
					</div>

					<aside className='space-y-4'>
						<div className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] lg:p-7'>
							<div className='space-y-5'>
								<div>
									<p className='text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500'>
										Сводка заказа
									</p>
									<h2 className='mt-2 text-[30px] font-semibold tracking-tight text-zinc-950'>
										Ваш заказ
									</h2>
								</div>

								<div className='space-y-3'>
									{items.map(item => (
										<div
											key={item.id}
											className='rounded-[22px] border border-black/5 bg-[#f8f8f6] p-5'
										>
											<p className='text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400'>
												{item.provider}
											</p>
											<h3 className='mt-3 text-[22px] font-semibold tracking-tight text-zinc-950'>
												Ключ ОФД на {item.duration}
											</h3>
											<p className='mt-2 text-sm leading-7 text-zinc-600'>
												{item.description}
											</p>
											<div className='mt-4 flex items-center justify-between gap-4'>
												<p className='text-sm text-zinc-500'>
													Количество: {item.quantity}
												</p>
												<p className='text-[15px] font-semibold tracking-tight text-zinc-950'>
													{formatPrice(item.price * item.quantity)}
												</p>
											</div>
										</div>
									))}
								</div>

								<div className='space-y-3 border-t border-black/5 pt-4 text-sm text-zinc-600'>
									<div className='flex items-center justify-between'>
										<span>Позиции</span>
										<span className='font-medium text-zinc-950'>
											{itemsCount}
										</span>
									</div>
									<div className='flex items-center justify-between'>
										<span>Оплата</span>
										<span className='font-medium text-zinc-950'>
											{paymentMethod === 'card' ? 'Карта' : 'СБП'}
										</span>
									</div>
									<div className='flex items-center justify-between'>
										<span>Доставка</span>
										<span className='font-medium text-zinc-950'>На email</span>
									</div>
								</div>

								<div className='rounded-[22px] border border-blue-100 bg-blue-50/70 px-5 py-5'>
									<div className='flex items-center justify-between gap-4'>
										<span className='text-sm font-medium text-zinc-600'>
											Итоговая сумма
										</span>
										<span className='text-[30px] font-semibold leading-none tracking-tight text-zinc-950'>
											{formatPrice(total)}
										</span>
									</div>
								</div>

								<Button
									asChild
									className='hidden h-12 w-full rounded-full bg-blue-600 text-white shadow-[0_10px_24px_rgba(37,99,235,0.22)] transition hover:bg-blue-700 hover:shadow-[0_14px_28px_rgba(37,99,235,0.28)] xl:flex'
								>
									<Link href='/success'>Подтвердить и оплатить</Link>
								</Button>

								<p className='text-[13px] leading-6 text-zinc-500'>
									После подтверждения оплаты ключ и инструкция будут отправлены
									на указанный email.
								</p>
							</div>
						</div>

						<Button
							asChild
							className='h-12 w-full rounded-full bg-blue-600 text-white shadow-[0_10px_24px_rgba(37,99,235,0.22)] transition hover:bg-blue-700 hover:shadow-[0_14px_28px_rgba(37,99,235,0.28)] xl:hidden'
						>
							<Link href='/success'>Подтвердить и оплатить</Link>
						</Button>

						<div className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]'>
							<p className='text-sm font-semibold text-zinc-950'>
								Что произойдёт дальше
							</p>
							<ul className='mt-4 space-y-3 text-sm leading-7 text-zinc-600'>
								<li>Заказ поступит в обработку после оплаты.</li>
								<li>Менеджер проверит данные и подтверждение платежа.</li>
								<li>Ключ и инструкция будут отправлены на email.</li>
							</ul>
						</div>
					</aside>
				</div>
			</section>
		</main>
	)
}
