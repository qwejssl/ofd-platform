type PublicPagePlaceholderProps = {
	title: string
	description: string
}

export function PublicPagePlaceholder({
	title,
	description,
}: PublicPagePlaceholderProps) {
	return (
		<section className='mx-auto flex min-h-[calc(100vh-160px)] max-w-5xl items-center px-6 py-16'>
			<div className='space-y-4'>
				<p className='text-sm uppercase tracking-[0.2em] text-zinc-500'>
					OFD Platform
				</p>
				<h1 className='text-4xl font-semibold tracking-tight text-white sm:text-5xl'>
					{title}
				</h1>
				<p className='max-w-2xl text-base text-zinc-400 sm:text-lg'>
					{description}
				</p>
			</div>
		</section>
	)
}
