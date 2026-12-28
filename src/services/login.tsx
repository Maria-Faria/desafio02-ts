const digitCalculator = (base: string): number => {
  const sum = base
    .split('') //separa os números da base (9 primeiros) em um array 
    .reduce((total, current, index) => total + Number(current) * (base.length + 1 - index), 0); //faz a soma dos números multiplicados pelo peso (10, 9, 8, 7, 6, 5, 4, 3, 2)
  
  const rest = (sum * 10) % 11; //faz o cálculo do dígito verificador (resto da divisão da soma por 11)

  return rest === 10 ? 0 : rest;
}

export const cpfValidate = (cpf: string): boolean => {
  const numbers = cpf.replace(/[.\-]/g, ''); //remove os pontos e traços do CPF

  if(!/^\d{11}$/.test(numbers)) return false; //verifica se o CPF tem 11 dígitos
  if(/^(\d)\1{10}$/.test(numbers)) return false; //verifica se todos os dígitos são iguais

  const firstDigit = digitCalculator(numbers.slice(0, 9));
  const secondDigit = digitCalculator(numbers.slice(0, 10));

  return numbers.endsWith(`${firstDigit}${secondDigit}`); //verifica se os dígitos verificadores são iguais aos calculados
}

export const passwordValidate = (password: string): boolean => {
  if(password.length < 8) return false;
  if(!/[A-Z]/.test(password)) return false;
  if(!/[a-z]/.test(password)) return false;
  if(!/\d/.test(password)) return false;
  if(!/[^A-Za-z0-9\s]/.test(password)) return false;

  return true;
}

export const login = (cpf: string, password: string): void => {
  if(!cpfValidate(cpf)) {
    alert('CPF e/ou senha inválidos!');
    return;
  }

  if(!passwordValidate(password)) {
    alert('CPF e/ou senha inválidos!');
    return;
  }

  alert('Bem vindo(a)!');
}
