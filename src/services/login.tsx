import { api } from "../api";

export const login = async(cpf: string, password: string): Promise<void> => {
	const data = await api();

	if(cpf !== data.cpf || password !== data.password) {
		return alert('CPF e/ou senha inválidos!')
	
	}else {
		alert(`Bem vindo(a), ${data.name}!`);

	}
};
