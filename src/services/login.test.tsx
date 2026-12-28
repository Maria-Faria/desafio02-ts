import { login } from "./login";

describe("login", () => {

  const mockAlert = jest.fn()
  window.alert = mockAlert

  const validCpf = '492.816.568-33';
  const validPassword = 'A123456b@';

  beforeEach(() => {
    mockAlert.mockClear();
  });

  it.each([
    ['com pontuação', '492.816.568-33'],
    ['sem pontuação', '49281656833'],
  ])('Deve exibir boas vindas com CPF válido %s', (_descricao, cpf) => {

    login(cpf, validPassword);

    expect(mockAlert).toHaveBeenCalledTimes(1);
    expect(mockAlert).toHaveBeenCalledWith('Bem vindo(a)!');
  });

  it.each([
    ['vazio', ''],
    ['com menos de 11 dígitos', '123'],
    ['com mais de 11 dígitos', '123456789012'],
    ['com letras', '492.816.568-ab'],
    ['com letra sobrando no final', '492.816.568-3a'],
    ['com todos os dígitos iguais', '111.111.111-11'],
    ['com dígito verificador inválido', '492.816.568-34'],
  ])('Deve exibir alerta de CPF inválido %s', (_descricao, cpf) => {
    
    login(cpf, validPassword);

    expect(mockAlert).toHaveBeenCalledTimes(1);
    expect(mockAlert).toHaveBeenCalledWith('CPF e/ou senha inválidos!');
  });

  it.each([
    ['vazia', ''],
    ['com menos de 8 caracteres', 'Se@1234'],
    ['sem letra maiúscula', 'senha@123'],
    ['sem letra minúscula', 'SENHA@123'],
    ['sem número', 'Senha@abc'],
    ['sem caractere especial', 'Senha1234'],
  ])('Deve exibir alerta de senha inválida %s', (_descricao, password) => {
    
    login(validCpf, password);

    expect(mockAlert).toHaveBeenCalledTimes(1);
    expect(mockAlert).toHaveBeenCalledWith('CPF e/ou senha inválidos!');
  });

})