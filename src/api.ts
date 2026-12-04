import { IAccount } from "./types";

const account: IAccount = {
	cpf: '492.816.568-33',
	password: '123456',
	name: 'Maria Eduarda',
	balance: 2000,
	id: '1'
}

export const api = (): Promise<IAccount> => new Promise((resolve) => {
	setTimeout(() => {
		resolve(account)
	}, 3000)
})