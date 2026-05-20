import crypto from 'node:crypto'

type TBankInitItem = {
	Name: string
	Price: number
	Quantity: number
	Amount: number
	Tax: 'none'
}

type TBankInitPayload = {
	Amount: number
	OrderId: string
	Description?: string
	CustomerKey?: string
	NotificationURL?: string
	SuccessURL?: string
	FailURL?: string
	Receipt?: {
		Email?: string
		Phone?: string
		Taxation: 'usn_income'
		Items: TBankInitItem[]
	}
}

type TBankInitResponse = {
	Success: boolean
	ErrorCode: string
	Message?: string
	Details?: string
	TerminalKey?: string
	Status?: string
	PaymentId?: string
	OrderId?: string
	Amount?: number
	PaymentURL?: string
}

const TERMINAL_KEY = process.env.TBANK_TERMINAL_KEY || ''
const PASSWORD = process.env.TBANK_PASSWORD || ''
const API_URL = process.env.TBANK_API_URL || 'https://securepay.tinkoff.ru/v2'

function makeToken(data: Record<string, unknown>) {
	const plain = Object.entries(data)
		.filter(
			([, value]) =>
				value !== undefined && value !== null && typeof value !== 'object',
		)
		.map(([key, value]) => [key, String(value)] as const)
		.sort(([a], [b]) => a.localeCompare(b))
		.reduce(
			(acc, [key, value]) => {
				acc[key] = value
				return acc
			},
			{} as Record<string, string>,
		)

	plain.Password = PASSWORD

	const joined = Object.values(plain).join('')

	return crypto.createHash('sha256').update(joined).digest('hex')
}

export async function initTBankPayment(payload: TBankInitPayload) {
	if (!TERMINAL_KEY || !PASSWORD) {
		throw new Error('TBANK_TERMINAL_KEY or TBANK_PASSWORD is not set')
	}

	const body: Record<string, unknown> = {
		TerminalKey: TERMINAL_KEY,
		Amount: payload.Amount,
		OrderId: payload.OrderId,
		Description: payload.Description,
		CustomerKey: payload.CustomerKey,
		NotificationURL: payload.NotificationURL,
		SuccessURL: payload.SuccessURL,
		FailURL: payload.FailURL,
		Receipt: payload.Receipt,
	}

	body.Token = makeToken(body)

	const response = await fetch(`${API_URL}/Init`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(body),
		cache: 'no-store',
	})

	if (!response.ok) {
		throw new Error(`TBank Init HTTP ${response.status}`)
	}

	const data = (await response.json()) as TBankInitResponse

	if (!data.Success) {
		throw new Error(
			data.Message ||
				data.Details ||
				`TBank Init failed with code ${data.ErrorCode}`,
		)
	}

	return data
}
