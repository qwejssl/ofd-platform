export default function PaymentRulesPage() {
	return (
		<main className='bg-[#f8f8f6]'>
			<section className='border-b border-black/5 bg-white'>
				<div className='mx-auto max-w-[1200px] px-6 py-12 lg:py-14'>
					<div className='max-w-3xl space-y-4'>
						<p className='text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500'>
							Правила оплаты
						</p>
						<h1 className='max-w-[14ch] text-[42px] font-semibold leading-[0.96] tracking-tight text-zinc-950 sm:text-[54px] lg:text-[60px]'>
							Информация о порядке и условиях оплаты
						</h1>
						<p className='max-w-2xl text-[17px] leading-8 text-zinc-600'>
							На этой странице размещаются основные условия оплаты заказа,
							порядок подтверждения платежа и действия пользователя в случае
							ошибки или задержки.
						</p>
					</div>
				</div>
			</section>

			<section>
				<div className='mx-auto max-w-[1200px] px-6 py-8'>
					<article className='rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] lg:p-8'>
						<div className='max-w-[780px] space-y-8'>
							<section className='space-y-3'>
								<h2 className='text-[30px] font-semibold tracking-tight text-zinc-950'>
									Способы оплаты
								</h2>
								<p className='text-sm leading-8 text-zinc-600'>
									Пользователь может оплатить заказ доступным на сайте способом,
									например банковской картой или через быстрые платёжные
									инструменты, если они предусмотрены в checkout.
								</p>
							</section>

							<section className='space-y-3'>
								<h2 className='text-[30px] font-semibold tracking-tight text-zinc-950'>
									Подтверждение платежа
								</h2>
								<p className='text-sm leading-8 text-zinc-600'>
									После успешной оплаты заказ поступает в обработку. Отдельно
									может потребоваться внутреннее подтверждение платежа до
									момента отправки ключа и инструкции на email.
								</p>
							</section>

							<section className='space-y-3'>
								<h2 className='text-[30px] font-semibold tracking-tight text-zinc-950'>
									Ошибки и задержки
								</h2>
								<p className='text-sm leading-8 text-zinc-600'>
									В случае технической ошибки, отсутствия подтверждения или
									спорной ситуации по списанию пользователь может обратиться в
									поддержку и указать контактные данные, email и детали заказа.
								</p>
							</section>

							<section className='space-y-3'>
								<h2 className='text-[30px] font-semibold tracking-tight text-zinc-950'>
									Отправка цифрового товара
								</h2>
								<p className='text-sm leading-8 text-zinc-600'>
									Ключ активации и инструкция отправляются после обработки
									заказа, поэтому между оплатой и фактической отправкой письма
									может быть рабочая пауза, зависящая от режима поддержки.
								</p>
							</section>
						</div>
					</article>
				</div>
			</section>
		</main>
	)
}
