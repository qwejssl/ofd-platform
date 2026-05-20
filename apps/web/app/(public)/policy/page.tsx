export default function PolicyPage() {
	return (
		<main className='bg-[#f8f8f6]'>
			<section className='border-b border-black/5 bg-white'>
				<div className='mx-auto max-w-[1200px] px-6 py-12 lg:py-14'>
					<div className='max-w-3xl space-y-4'>
						<p className='text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500'>
							Политика конфиденциальности
						</p>
						<h1 className='max-w-[14ch] text-[42px] font-semibold leading-[0.96] tracking-tight text-zinc-950 sm:text-[54px] lg:text-[60px]'>
							Как обрабатываются пользовательские данные
						</h1>
						<p className='max-w-2xl text-[17px] leading-8 text-zinc-600'>
							На этой странице собрана базовая информация о том, какие данные
							могут использоваться при оформлении заказа и для чего это нужно.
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
									Общие положения
								</h2>
								<p className='text-sm leading-8 text-zinc-600'>
									Политика конфиденциальности описывает общий подход к работе с
									персональными и контактными данными пользователей сайта при
									оформлении заказа, обращении в поддержку и использовании
									публичных страниц сервиса.
								</p>
							</section>

							<section className='space-y-3'>
								<h2 className='text-[30px] font-semibold tracking-tight text-zinc-950'>
									Какие данные могут использоваться
								</h2>
								<p className='text-sm leading-8 text-zinc-600'>
									В зависимости от сценария могут использоваться email, имя,
									номер телефона, сведения о заказе и иные данные, которые
									пользователь самостоятельно указывает в формах сайта.
								</p>
							</section>

							<section className='space-y-3'>
								<h2 className='text-[30px] font-semibold tracking-tight text-zinc-950'>
									Зачем это нужно
								</h2>
								<p className='text-sm leading-8 text-zinc-600'>
									Данные используются для обработки заказа, связи с клиентом,
									отправки ключа активации, предоставления инструкции, ответа на
									обращения и уточнения спорных ситуаций по оплате или доставке.
								</p>
							</section>

							<section className='space-y-3'>
								<h2 className='text-[30px] font-semibold tracking-tight text-zinc-950'>
									Хранение и защита
								</h2>
								<p className='text-sm leading-8 text-zinc-600'>
									Сервис стремится ограничивать объём используемых данных только
									необходимыми сведениями и применять организационные меры для
									их защиты в рамках рабочих процессов и поддержки заказов.
								</p>
							</section>
						</div>
					</article>
				</div>
			</section>
		</main>
	)
}
