'use client'

import { Button } from '@/components/ui/button'
import { useCartStore, type CatalogProduct } from '@/store/cart-store'
import Link from 'next/link'
import { useMemo, useState } from 'react'

const durationFilters = [
	'Все',
	'3 месяца',
	'12 месяцев',
	'15 месяцев',
	'36 месяцев',
]

const providers = [
	{
		name: 'Платформа ОФД',
		description: 'Для подключения и продления кассового обслуживания.',
		plans: [
			{ duration: '12 месяцев', price: 1490 },
			{ duration: '15 месяцев', price: 1790 },
			{ duration: '36 месяцев', price: 3490 },
		],
	},
	{
		name: 'Первый ОФД',
		description: 'Популярные тарифы для малого и среднего бизнеса.',
		plans: [
			{ duration: '12 месяцев', price: 1390 },
			{ duration: '15 месяцев', price: 1690 },
			{ duration: '36 месяцев', price: 3290 },
		],
	},
	{
		name: 'Астрал.ОФД',
		description: 'Подходит для онлайн-касс и стандартных рабочих сценариев.',
		plans: [
			{ duration: '3 месяца', price: 490 },
			{ duration: '12 месяцев', price: 1350 },
			{ duration: '36 месяцев', price: 3190 },
		],
	},
	{
		name: 'Такском',
		description: 'Для компаний, которым важна предсказуемость продления.',
		plans: [
			{ duration: '12 месяцев', price: 1490 },
			{ duration: '15 месяцев', price: 1990 },
			{ duration: '36 месяцев', price: 4490 },
		],
	},
	{
		name: 'СБИС',
		description: 'Удобный вариант для кассового обслуживания и продления.',
		plans: [
			{ duration: '3 месяца', price: 590 },
			{ duration: '12 месяцев', price: 1450 },
			{ duration: '15 месяцев', price: 1750 },
		],
	},
	{
		name: 'Контур.ОФД',
		description:
			'Подходит для долгого периода использования без частых продлений.',
		plans: [
			{ duration: '12 месяцев', price: 1420 },
			{ duration: '15 месяцев', price: 1820 },
			{ duration: '36 месяцев', price: 3290 },
		],
	},
]

function formatPrice(value: number) {
	return `${value.toLocaleString('ru-RU')} ₽`
}

export default function CatalogPage() {
	const [selectedDuration, setSelectedDuration] = useState('Все')
	const [selectedPlans, setSelectedPlans] = useState<Record<string, string>>(
		Object.fromEntries(
			providers.map(provider => [
				provider.name,
				provider.plans[0]?.duration ?? '',
			]),
		),
	)

	const addItem = useCartStore(state => state.addItem)
	const items = useCartStore(state => state.items)

	const filteredProviders = useMemo(() => {
		if (selectedDuration === 'Все') {
			return providers
		}

		return providers
			.map(provider => ({
				...provider,
				plans: provider.plans.filter(
					plan => plan.duration === selectedDuration,
				),
			}))
			.filter(provider => provider.plans.length > 0)
	}, [selectedDuration])

	return (
		<main className='bg-[#f8f8f6]'>
			<section className='border-b border-black/5 bg-white'>
				<div className='mx-auto max-w-[1200px] px-6 py-12 lg:py-14'>
					<div className='grid gap-8 xl:grid-cols-[1.02fr_0.98fr] xl:items-end'>
						<div className='max-w-3xl space-y-5'>
							<div className='space-y-4'>
								<p className='text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500'>
									Каталог
								</p>
								<h1 className='max-w-[12ch] text-[42px] font-semibold leading-[0.96] tracking-tight text-zinc-950 sm:text-[54px] lg:text-[60px]'>
									Выберите ОФД и добавьте тариф в корзину
								</h1>
								<p className='max-w-2xl text-[17px] leading-8 text-zinc-600'>
									Здесь собраны провайдеры, сроки действия и цены. Выберите
									нужный вариант в одной карточке и переходите к покупке через
									корзину.
								</p>
							</div>

							<div className='flex flex-col gap-3 sm:flex-row'>
								<Button
									asChild
									className='h-12 rounded-full bg-blue-600 px-6 text-white shadow-[0_10px_24px_rgba(37,99,235,0.18)] transition hover:bg-blue-700 hover:shadow-[0_14px_28px_rgba(37,99,235,0.24)]'
								>
									<Link href='/cart'>Перейти в корзину</Link>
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
							<div className='rounded-[18px] border border-black/6 bg-[#f8f8f6] px-4 py-4'>
								<p className='text-sm font-medium leading-6 text-zinc-700'>
									Один каталог вместо нескольких похожих страниц
								</p>
							</div>
							<div className='rounded-[18px] border border-black/6 bg-[#f8f8f6] px-4 py-4'>
								<p className='text-sm font-medium leading-6 text-zinc-700'>
									Срок действия выбирается прямо в карточке
								</p>
							</div>
							<div className='rounded-[18px] border border-black/6 bg-[#f8f8f6] px-4 py-4'>
								<p className='text-sm font-medium leading-6 text-zinc-700'>
									Товар сохраняется в корзине между сессиями
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section>
				<div className='mx-auto max-w-[1200px] px-6 py-8'>
					<div className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]'>
						<div className='flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between'>
							<div className='space-y-3'>
								<p className='text-sm font-semibold text-zinc-950'>
									Фильтр по сроку действия
								</p>

								<div className='flex flex-wrap gap-2'>
									{durationFilters.map(item => (
										<button
											key={item}
											onClick={() => setSelectedDuration(item)}
											className={`rounded-full px-4 py-2 text-sm font-medium transition ${
												selectedDuration === item
													? 'bg-zinc-950 text-white'
													: 'bg-[#f4f5f6] text-zinc-700 hover:bg-zinc-100'
											}`}
										>
											{item}
										</button>
									))}
								</div>
							</div>

							<div className='flex flex-col gap-2 text-sm text-zinc-500 sm:flex-row sm:items-center sm:gap-5'>
								<p>Найдено {filteredProviders.length} провайдеров</p>
								<p>
									В корзине{' '}
									<span className='font-medium text-zinc-950'>
										{items.reduce((sum, item) => sum + item.quantity, 0)}
									</span>{' '}
									поз.
								</p>
							</div>
						</div>
					</div>

					<div className='mt-6 grid gap-4 md:grid-cols-2'>
						{filteredProviders.map(provider => {
							const selectedPlanDuration =
								selectedPlans[provider.name] ?? provider.plans[0]?.duration

							const activePlan =
								provider.plans.find(
									plan => plan.duration === selectedPlanDuration,
								) ?? provider.plans[0]

							const product: CatalogProduct = {
								id: `${provider.name}-${activePlan.duration}`,
								provider: provider.name,
								duration: activePlan.duration,
								price: activePlan.price,
								description: provider.description,
							}

							const cartItem = items.find(item => item.id === product.id)

							return (
								<article
									key={provider.name}
									className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]'
								>
									<div className='flex items-start justify-between gap-4'>
										<div className='space-y-3'>
											<p className='text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500'>
												Провайдер
											</p>
											<h2 className='text-[30px] font-semibold leading-[1.05] tracking-tight text-zinc-950'>
												{provider.name}
											</h2>
										</div>

										<span className='inline-flex rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700'>
											Доступно
										</span>
									</div>

									<p className='mt-4 text-sm leading-7 text-zinc-600'>
										{provider.description}
									</p>

									<div className='mt-6 border-t border-black/5 pt-6'>
										<p className='text-sm font-semibold text-zinc-950'>
											Срок действия
										</p>

										<div className='mt-3 flex flex-wrap gap-2'>
											{provider.plans.map(plan => {
												const isSelected =
													activePlan?.duration === plan.duration

												return (
													<button
														key={`${provider.name}-${plan.duration}`}
														onClick={() =>
															setSelectedPlans(prev => ({
																...prev,
																[provider.name]: plan.duration,
															}))
														}
														className={`rounded-full px-4 py-2 text-sm font-medium transition ${
															isSelected
																? 'bg-zinc-950 text-white'
																: 'bg-[#f4f5f6] text-zinc-700 hover:bg-zinc-100'
														}`}
													>
														{plan.duration}
													</button>
												)
											})}
										</div>
									</div>

									<div className='mt-6 rounded-[20px] border border-black/6 bg-[#f8f8f6] px-4 py-4'>
										<div className='flex items-end justify-between gap-4'>
											<div>
												<p className='text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400'>
													Стоимость
												</p>
												<p className='mt-2 text-[32px] font-semibold leading-none tracking-tight text-zinc-950'>
													{formatPrice(activePlan.price)}
												</p>
											</div>

											<div className='text-right'>
												<p className='text-sm font-semibold text-zinc-950'>
													{activePlan.duration}
												</p>
												<p className='mt-1 text-sm text-zinc-500'>
													Электронный ключ
												</p>
											</div>
										</div>
									</div>

									<div className='mt-6 flex flex-col gap-3 sm:flex-row'>
										<Button
											onClick={() => addItem(product)}
											className='h-11 rounded-full bg-blue-600 px-5 text-white hover:bg-blue-700'
										>
											{cartItem
												? `Добавить ещё (${cartItem.quantity})`
												: 'Добавить в корзину'}
										</Button>

										<Button
											asChild
											variant='outline'
											className='h-11 rounded-full border-black/10 bg-white px-5 text-zinc-900 hover:bg-zinc-50'
										>
											<Link href='/cart'>Открыть корзину</Link>
										</Button>
									</div>
								</article>
							)
						})}
					</div>
				</div>
			</section>
		</main>
	)
}
