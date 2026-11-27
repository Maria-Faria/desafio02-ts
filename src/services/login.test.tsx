import { login } from "./login";

describe("login", () => {
  const mockAlert = jest.fn();
  window.alert = mockAlert;
  const mockCpf = "492.816.568-33";
  it("Deve exibir um alert com boas vindas caso o cpf seja válido", async() => {
    await login(mockCpf);
    expect(mockAlert).toHaveBeenCalledWith(`Bem vindo(a), ${mockCpf}!`);
  });

  it("Não deve exibir a mensagem de boas vindas sem o cpf", async() => {
    await login(mockCpf);
    expect(mockAlert).not.toHaveBeenCalledWith("Bem vindo(a)!");
  });

	it("Deve exibir um erro caso o cpf seja inválido", async() => {
		await login('785.846.856-99');
		expect(mockAlert).toHaveBeenCalledWith('CPF inválido!');
	})
});
