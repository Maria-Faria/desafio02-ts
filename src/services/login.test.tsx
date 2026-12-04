import { login } from "./login";

describe("login", () => {
  const mockAlert = jest.fn();
  window.alert = mockAlert;
  const mockCpf = "492.816.568-33";
  const mockPassword = "123456";
  const mockName = "Maria Eduarda"

  beforeEach(() => {
    mockAlert.mockClear();
  });

  it("Deve exibir um alert com boas vindas caso o cpf e a senha sejam válidos", async() => {
    await login(mockCpf, mockPassword);
    expect(mockAlert).toHaveBeenCalledWith(`Bem vindo(a), ${mockName}!`);
  });

  it("Não deve exibir a mensagem de boas vindas sem o cpf", async() => {
    await login(mockCpf, mockPassword);
    expect(mockAlert).not.toHaveBeenCalledWith("Bem vindo(a)!");
  });

	it("Deve exibir um erro caso o cpf seja inválido", async() => {
		await login('785.846.856-99', mockPassword);
		expect(mockAlert).toHaveBeenCalledWith('CPF e/ou senha inválidos!');
	});

	it("Deve exibir um erro caso a senha seja inválida", async() => {
		await login(mockCpf, 'senhaerrada');
		expect(mockAlert).toHaveBeenCalledWith('CPF e/ou senha inválidos!');
		expect(mockAlert).not.toHaveBeenCalledWith(`Bem vindo(a), ${mockCpf}!`);
	});
});
