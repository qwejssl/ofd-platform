'use client'

import { Button } from '@/components/ui/button'
import { useCartStore } from '@/store/cart-store'
import Link from 'next/link'
import { useMemo, useState, type ReactNode } from 'react'

const navigation = [
	{ href: '/catalog', label: 'Каталог' },
	{ href: '/delivery', label: 'Доставка' },
	{ href: '/faq', label: 'FAQ' },
	{ href: '/contacts', label: 'Контакты' },
	{ href: '/about', label: 'О нас' },
]

type SiteChromeProps = {
	children: ReactNode
}

export function SiteChrome({ children }: SiteChromeProps) {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
	const items = useCartStore(state => state.items)
	const hydrated = useCartStore(state => state.hydrated)

	const itemsCount = useMemo(
		() => items.reduce((sum, item) => sum + item.quantity, 0),
		[items],
	)

	return (
		<div className='min-h-screen bg-[#f7f7f5] text-zinc-900'>
			<header className='sticky top-0 z-50 border-b border-black/5 bg-white/92 backdrop-blur-md'>
				<div className='page-container'>
					<div className='flex min-h-[72px] items-center justify-between gap-4 py-3 xl:min-h-[82px] xl:py-4'>
						<Link
							href='/'
							className='flex min-w-0 shrink-0 items-center gap-3 rounded-2xl transition hover:opacity-95'
						>
							<div className='flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-950 text-sm font-bold text-white'>
								OFD
							</div>

							<div className='min-w-0'>
								<p className='truncate text-[15px] font-semibold tracking-tight text-zinc-950'>
									OFD Platform
								</p>
								<p className='hidden text-xs text-zinc-500 sm:block'>
									Покупка ОФД-ключей онлайн
								</p>
							</div>
						</Link>

						<nav className='hidden items-center gap-7 xl:flex'>
							{navigation.map(item => (
								<Link
									key={item.href}
									href={item.href}
									className='text-[15px] font-medium text-zinc-600 transition hover:text-zinc-950'
								>
									{item.label}
								</Link>
							))}
						</nav>

						<div className='hidden shrink-0 items-center gap-6 xl:flex'>
							<div className='text-right'>
								<p className='text-[16px] font-semibold tracking-tight text-zinc-950'>
									+7 812 603 77 57
								</p>
								<p className='text-[11px] text-zinc-500'>
									Поддержка по заказам
								</p>
							</div>

							<div className='inline-flex items-center gap-2 rounded-full border border-black/8 bg-white px-4 py-2 text-sm font-medium text-zinc-700'>
								<span>Корзина</span>
								<span className='inline-flex min-w-[22px] items-center justify-center rounded-full bg-zinc-950 px-1.5 py-0.5 text-[11px] font-semibold text-white'>
									{hydrated ? itemsCount : 0}
								</span>
							</div>

							<Button
								asChild
								className='h-10 rounded-full bg-blue-600 px-5 text-white shadow-[0_10px_24px_rgba(37,99,235,0.18)] transition hover:bg-blue-700 hover:shadow-[0_14px_28px_rgba(37,99,235,0.24)]'
							>
								<Link href='/cart'>Перейти в корзину</Link>
							</Button>
						</div>

						<div className='flex items-center gap-2 xl:hidden'>
							<div className='inline-flex h-10 items-center justify-center gap-2 rounded-full border border-black/8 bg-white px-4 text-sm font-medium text-zinc-700'>
								<span>Корзина</span>
								<span className='inline-flex min-w-[20px] items-center justify-center rounded-full bg-zinc-950 px-1.5 py-0.5 text-[10px] font-semibold text-white'>
									{hydrated ? itemsCount : 0}
								</span>
							</div>

							<button
								type='button'
								aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
								aria-expanded={mobileMenuOpen}
								onClick={() => setMobileMenuOpen(prev => !prev)}
								className='inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/8 bg-white text-zinc-900 transition hover:bg-black/[0.03]'
							>
								<span className='relative block h-4 w-4'>
									<span
										className={`absolute left-0 top-[2px] h-[1.5px] w-4 bg-current transition ${
											mobileMenuOpen ? 'translate-y-[5px] rotate-45' : ''
										}`}
									/>
									<span
										className={`absolute left-0 top-[7px] h-[1.5px] w-4 bg-current transition ${
											mobileMenuOpen ? 'opacity-0' : ''
										}`}
									/>
									<span
										className={`absolute left-0 top-[12px] h-[1.5px] w-4 bg-current transition ${
											mobileMenuOpen ? '-translate-y-[5px] -rotate-45' : ''
										}`}
									/>
								</span>
							</button>
						</div>
					</div>

					{mobileMenuOpen && (
						<div className='border-t border-black/5 py-4 xl:hidden'>
							<div className='space-y-5'>
								<div className='space-y-1'>
									{navigation.map(item => (
										<Link
											key={item.href}
											href={item.href}
											onClick={() => setMobileMenuOpen(false)}
											className='flex items-center justify-between rounded-2xl px-3 py-3 text-[15px] font-medium text-zinc-800 transition hover:bg-black/[0.03]'
										>
											<span>{item.label}</span>
											<span className='text-zinc-400'>→</span>
										</Link>
									))}
								</div>

								<div className='space-y-2 border-t border-black/5 pt-4'>
									<p className='text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500'>
										Поддержка
									</p>
									<p className='text-[17px] font-semibold tracking-tight text-zinc-950'>
										+7 812 603 77 57
									</p>
									<a
										href='mailto:support@ofdplatform.ru'
										className='text-sm text-zinc-600 transition hover:text-zinc-950'
									>
										support@ofdplatform.ru
									</a>
								</div>

								<Button
									asChild
									className='h-11 w-full rounded-full bg-blue-600 text-white hover:bg-blue-700'
								>
									<Link href='/cart' onClick={() => setMobileMenuOpen(false)}>
										Перейти в корзину
									</Link>
								</Button>
							</div>
						</div>
					)}
				</div>
			</header>

			<main>{children}</main>

			<footer className='border-t border-black/5 bg-white'>
				<div className='page-container py-12 lg:py-14'>
					<div className='grid gap-10 lg:grid-cols-[1.15fr_0.85fr_0.85fr_1fr]'>
						<div className='max-w-sm space-y-4'>
							<div className='flex items-center gap-3'>
								<div className='flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-950 text-sm font-bold text-white'>
									OFD
								</div>
								<div>
									<p className='text-[15px] font-semibold tracking-tight text-zinc-950'>
										OFD Platform
									</p>
									<p className='text-xs text-zinc-500'>
										Покупка ОФД-ключей онлайн
									</p>
								</div>
							</div>

							<p className='text-sm leading-7 text-zinc-600'>
								Онлайн-платформа для покупки ОФД-ключей без регистрации:
								выберите тариф, оплатите заказ и получите ключ активации на
								email после обработки заказа.
							</p>
						</div>

						<div className='space-y-4'>
							<p className='text-sm font-semibold text-zinc-950'>Навигация</p>
							<div className='flex flex-col gap-2.5 text-sm text-zinc-600'>
								<Link href='/' className='transition hover:text-zinc-950'>
									Главная
								</Link>
								<Link
									href='/catalog'
									className='transition hover:text-zinc-950'
								>
									Каталог
								</Link>
								<Link
									href='/delivery'
									className='transition hover:text-zinc-950'
								>
									Доставка
								</Link>
								<Link href='/faq' className='transition hover:text-zinc-950'>
									FAQ
								</Link>
								<Link
									href='/contacts'
									className='transition hover:text-zinc-950'
								>
									Контакты
								</Link>
							</div>
						</div>

						<div className='space-y-4'>
							<p className='text-sm font-semibold text-zinc-950'>Компания</p>
							<div className='flex flex-col gap-2.5 text-sm text-zinc-600'>
								<Link href='/about' className='transition hover:text-zinc-950'>
									О нас
								</Link>
								<Link href='/cart' className='transition hover:text-zinc-950'>
									Корзина
								</Link>
							</div>
						</div>

						<div className='space-y-4'>
							<p className='text-sm font-semibold text-zinc-950'>
								Контакты и документы
							</p>
							<div className='space-y-2.5 text-sm text-zinc-600'>
								<p className='font-medium text-zinc-950'>+7 812 603 77 57</p>
								<a
									href='mailto:support@ofdplatform.ru'
									className='block transition hover:text-zinc-950'
								>
									support@ofdplatform.ru
								</a>
								<Link
									href='/policy'
									className='block transition hover:text-zinc-950'
								>
									Политика конфиденциальности
								</Link>
								<Link
									href='/pd'
									className='block transition hover:text-zinc-950'
								>
									Персональные данные
								</Link>
								<Link
									href='/pravila-oplaty'
									className='block transition hover:text-zinc-950'
								>
									Правила оплаты
								</Link>
							</div>
						</div>
					</div>
				</div>

				<div className='border-t border-black/5 bg-[#fbfbfa]'>
					<div className='page-container flex flex-col gap-2 py-4 text-sm text-zinc-500 lg:flex-row lg:items-center lg:justify-between'>
						<p>© 2026 OFD Platform. Все права защищены.</p>
						<p>Продажа ОФД-ключей и цифровых решений для бизнеса.</p>
					</div>
				</div>
			</footer>
		</div>
	)
}
