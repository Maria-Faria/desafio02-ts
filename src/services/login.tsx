import { api } from "../api";

export const login = async(cpf: string): Promise<void> => {
	const data: any = await api;

	if(cpf != data.cpf) {
		return alert('CPF inválido!')
	
	}else {
		alert(`Bem vindo(a), ${cpf}!`);

	}
};
