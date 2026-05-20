export default function PersonalDataPage() {
	return (
		<main className='bg-[#f8f8f6]'>
			<section className='border-b border-black/5 bg-white'>
				<div className='mx-auto max-w-[1200px] px-6 py-12 lg:py-14'>
					<div className='max-w-3xl space-y-4'>
						<p className='text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500'>
							Персональные данные
						</p>
						<h1 className='max-w-[14ch] text-[42px] font-semibold leading-[0.96] tracking-tight text-zinc-950 sm:text-[54px] lg:text-[60px]'>
							Условия обработки персональных данных
						</h1>
						<p className='max-w-2xl text-[17px] leading-8 text-zinc-600'>
							Здесь размещается информация о согласии на обработку персональных
							данных, целях использования и правах пользователя.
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
									Согласие пользователя
								</h2>
								<p className='text-sm leading-8 text-zinc-600'>
									Отправляя форму на сайте или оформляя заказ, пользователь
									подтверждает согласие на обработку предоставленных данных в
									объёме, необходимом для исполнения заказа и обратной связи.
								</p>
							</section>

							<section className='space-y-3'>
								<h2 className='text-[30px] font-semibold tracking-tight text-zinc-950'>
									Цели обработки
								</h2>
								<p className='text-sm leading-8 text-zinc-600'>
									Персональные данные могут использоваться для подтверждения
									заказа, отправки ключа, уточнения реквизитов, ответа по
									обращению, а также для решения вопросов, связанных с оплатой и
									доставкой цифрового товара.
								</p>
							</section>

							<section className='space-y-3'>
								<h2 className='text-[30px] font-semibold tracking-tight text-zinc-950'>
									Состав данных
								</h2>
								<p className='text-sm leading-8 text-zinc-600'>
									В зависимости от действия пользователя это могут быть email,
									имя, телефон, сведения о тарифе, выбранном провайдере и другие
									данные, которые напрямую относятся к исполнению заказа.
								</p>
							</section>

							<section className='space-y-3'>
								<h2 className='text-[30px] font-semibold tracking-tight text-zinc-950'>
									Права пользователя
								</h2>
								<p className='text-sm leading-8 text-zinc-600'>
									Пользователь вправе уточнять сведения об обработке своих
									данных, обращаться по вопросам исправления или удаления данных
									в рамках применимых правил и действующего законодательства.
								</p>
							</section>
						</div>
					</article>
				</div>
			</section>
		</main>
	)
}
