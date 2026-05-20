'use client'

import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type CatalogProduct = {
	id: string
	provider: string
	duration: string
	price: number
	description: string
}

export type CartItem = CatalogProduct & {
	quantity: number
}

type CartStore = {
	items: CartItem[]
	hydrated: boolean
	setHydrated: (value: boolean) => void
	addItem: (product: CatalogProduct) => void
	removeItem: (id: string) => void
	increaseQuantity: (id: string) => void
	decreaseQuantity: (id: string) => void
	clearCart: () => void
	getItemsCount: () => number
	getTotalPrice: () => number
}

export const useCartStore = create<CartStore>()(
	persist(
		(set, get) => ({
			items: [],
			hydrated: false,

			setHydrated: value => set({ hydrated: value }),

			addItem: product =>
				set(state => {
					const existingItem = state.items.find(item => item.id === product.id)

					if (existingItem) {
						return {
							items: state.items.map(item =>
								item.id === product.id
									? { ...item, quantity: item.quantity + 1 }
									: item,
							),
						}
					}

					return {
						items: [...state.items, { ...product, quantity: 1 }],
					}
				}),

			removeItem: id =>
				set(state => ({
					items: state.items.filter(item => item.id !== id),
				})),

			increaseQuantity: id =>
				set(state => ({
					items: state.items.map(item =>
						item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
					),
				})),

			decreaseQuantity: id =>
				set(state => ({
					items: state.items
						.map(item =>
							item.id === id
								? { ...item, quantity: Math.max(1, item.quantity - 1) }
								: item,
						)
						.filter(item => item.quantity > 0),
				})),

			clearCart: () => set({ items: [] }),

			getItemsCount: () =>
				get().items.reduce((sum, item) => sum + item.quantity, 0),

			getTotalPrice: () =>
				get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
		}),
		{
			name: 'ofd-cart',
			storage: createJSONStorage(() => localStorage),
			onRehydrateStorage: () => state => {
				state?.setHydrated(true)
			},
		},
	),
)
