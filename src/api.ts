export type User = { name: string, joinedAt: string, cpf: string, email?: string, phone: string, birthDate: string };

export const authenticateUser = async (cpf: string, password: string): Promise<User> => {
  const numbers = cpf.replace(/[.\-]/g, '');

  if(numbers === '52998224725' && password === 'Senha@123') {
    return { name: 'Maria Eduarda de Faria', joinedAt: '15/01/2022', cpf: '529.982.247-25', email: 'mail.mail@example.com', phone: '11 99999-9999', birthDate: '15/01/1990' }
  }

  throw new Error('CPF e/ou senha inválidos!');
}