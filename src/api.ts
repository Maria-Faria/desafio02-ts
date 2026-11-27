const account = {
	cpf: '492.816.568-33',
	password: '123456',
	name: 'Maria Eduarda'
}

export const api =  new Promise((resolve) => {
	setTimeout(() => {
		resolve(account)
	}, 3000)
})