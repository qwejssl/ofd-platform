'use client'

import { Button } from '@/components/ui/button'
import { useCartStore } from '@/store/cart-store'
import Link from 'next/link'
import { useMemo } from 'react'

function formatPrice(value: number) {
	return `${value.toLocaleString('ru-RU')} ₽`
}

export default function CartPage() {
	const items = useCartStore(state => state.items)
	const hydrated = useCartStore(state => state.hydrated)
	const removeItem = useCartStore(state => state.removeItem)
	const increaseQuantity = useCartStore(state => state.increaseQuantity)
	const decreaseQuantity = useCartStore(state => state.decreaseQuantity)
	const clearCart = useCartStore(state => state.clearCart)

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
								Корзина
							</p>
							<h1 className='max-w-[12ch] text-[42px] font-semibold leading-[0.96] tracking-tight text-zinc-950 sm:text-[54px] lg:text-[60px]'>
								Загружаем выбранные товары
							</h1>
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
							Корзина
						</p>
						<h1 className='max-w-[12ch] text-[42px] font-semibold leading-[0.96] tracking-tight text-zinc-950 sm:text-[54px] lg:text-[60px]'>
							Проверьте выбранные ключи перед оформлением
						</h1>
						<p className='max-w-2xl text-[17px] leading-8 text-zinc-600'>
							В корзине можно изменить количество, удалить ненужные позиции и
							перейти к checkout без лишнего трения.
						</p>
					</div>
				</div>
			</section>

			<section>
				<div className='mx-auto max-w-[1200px] px-6 py-8'>
					{items.length === 0 ? (
						<div className='rounded-[32px] border border-black/6 bg-white p-8 shadow-[0_10px_30px_rgba(15,23,42,0.04)] lg:p-10'>
							<div className='max-w-2xl space-y-4'>
								<p className='text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500'>
									Корзина пуста
								</p>
								<h2 className='text-[34px] font-semibold leading-tight tracking-tight text-zinc-950'>
									Пока здесь нет выбранных тарифов
								</h2>
								<p className='text-[16px] leading-8 text-zinc-600'>
									Вернитесь в каталог, выберите провайдера и срок действия, а
									затем продолжите оформление заказа.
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
					) : (
						<div className='grid gap-6 lg:grid-cols-[1.04fr_0.96fr]'>
							<div className='space-y-4'>
								{items.map(item => (
									<article
										key={item.id}
										className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] lg:p-7'
									>
										<div className='flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between'>
											<div className='max-w-2xl space-y-3'>
												<div className='space-y-2'>
													<p className='text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500'>
														{item.provider}
													</p>
													<h2 className='text-[28px] font-semibold leading-tight tracking-tight text-zinc-950'>
														Ключ ОФД на {item.duration}
													</h2>
												</div>

												<p className='text-sm leading-7 text-zinc-600'>
													{item.description}
												</p>
											</div>

											<div className='rounded-[20px] border border-black/6 bg-[#f8f8f6] px-4 py-3 text-left lg:min-w-[170px] lg:text-right'>
												<p className='text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400'>
													Цена
												</p>
												<p className='mt-1 text-[28px] font-semibold leading-none tracking-tight text-zinc-950'>
													{formatPrice(item.price)}
												</p>
											</div>
										</div>

										<div className='mt-6 flex flex-col gap-4 border-t border-black/5 pt-6 sm:flex-row sm:items-center sm:justify-between'>
											<div className='flex items-center gap-3'>
												<span className='text-sm font-semibold text-zinc-950'>
													Количество
												</span>

												<div className='inline-flex items-center rounded-full border border-black/8 bg-[#f8f8f6] p-1'>
													<button
														type='button'
														onClick={() => decreaseQuantity(item.id)}
														className='flex h-9 w-9 items-center justify-center rounded-full text-lg text-zinc-700 transition hover:bg-white'
														aria-label='Уменьшить количество'
													>
														−
													</button>
													<span className='min-w-[28px] text-center text-sm font-semibold text-zinc-950'>
														{item.quantity}
													</span>
													<button
														type='button'
														onClick={() => increaseQuantity(item.id)}
														className='flex h-9 w-9 items-center justify-center rounded-full text-lg text-zinc-700 transition hover:bg-white'
														aria-label='Увеличить количество'
													>
														+
													</button>
												</div>
											</div>

											<div className='flex items-center gap-5'>
												<p className='text-sm text-zinc-500'>
													Сумма: {formatPrice(item.price * item.quantity)}
												</p>

												<button
													type='button'
													onClick={() => removeItem(item.id)}
													className='text-sm font-medium text-zinc-600 transition hover:text-zinc-950'
												>
													Удалить
												</button>
											</div>
										</div>
									</article>
								))}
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

										<div className='space-y-3 border-t border-black/5 pt-4 text-sm text-zinc-600'>
											<div className='flex items-center justify-between'>
												<span>Позиции</span>
												<span className='font-medium text-zinc-950'>
													{itemsCount}
												</span>
											</div>
											<div className='flex items-center justify-between'>
												<span>Доставка</span>
												<span className='font-medium text-zinc-950'>
													Бесплатно
												</span>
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
											className='h-12 w-full rounded-full bg-blue-600 text-white shadow-[0_10px_24px_rgba(37,99,235,0.22)] transition hover:bg-blue-700 hover:shadow-[0_14px_28px_rgba(37,99,235,0.28)]'
										>
											<Link href='/checkout'>Перейти к оформлению</Link>
										</Button>

										<Button
											variant='outline'
											onClick={clearCart}
											className='h-11 w-full rounded-full border-black/10 bg-white text-zinc-900 hover:bg-zinc-50'
										>
											Очистить корзину
										</Button>

										<p className='text-[13px] leading-6 text-zinc-500'>
											После оформления заказа ключ и инструкция будут отправлены
											на указанный email после обработки.
										</p>
									</div>
								</div>

								<div className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]'>
									<p className='text-sm font-semibold text-zinc-950'>
										Что можно сделать в корзине
									</p>
									<ul className='mt-4 space-y-3 text-sm leading-7 text-zinc-600'>
										<li>Проверить выбранного провайдера и срок действия.</li>
										<li>Изменить количество позиций перед checkout.</li>
										<li>Удалить ненужный тариф из заказа.</li>
										<li>Перейти к оформлению без лишних действий.</li>
									</ul>
								</div>
							</aside>
						</div>
					)}
				</div>
			</section>
		</main>
	)
}
