import { Box, Field, Flex, Input, Text } from "@chakra-ui/react";
import { ButtonForm } from "../components/Button/ButtonForm";
import { FormEvent, useState } from "react";
import { CpfFormat } from "../utils/CpfFormat";
import { cpfValidate, passwordValidate } from "../services/login";
import { InputForm } from "../components/InputForm/InputForm";
import { useAuth } from "../components/AuthContext";
import { useNavigate } from "react-router-dom";

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

	const [cpf, setCpf] = useState('');
  const [ password, setPassword ] = useState('');

  const [ error, setError ] = useState('');

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    setError('');

    if(!cpfValidate(cpf) || !passwordValidate(password)){
      return setError('CPF e/ou senha inválidos');
    }

    try {
      await login(cpf, password);
      navigate('/meu-perfil', { replace: true });

    } catch (error) {
      setError('Erro ao fazer login. Tente novamente.');
    }
  }

  return (
    <Flex as="form" onSubmit={handleLogin}
      width="480px"
      padding="10"
      borderRadius="16px"
      bg="white"
      border="1px solid"
      borderColor="#DCE4EF"
      color="#082249"
      direction="column"
      gap="7"
			boxShadow="0 4px 20px rgba(8, 34, 73, 0.05)"
    >
      <Box textAlign="center">
        <Text fontSize="32px" fontWeight="bold">
          Acesse sua conta
        </Text>
        <Text fontSize="16px" color="#64748B">
          Entre com os seus dados para acessar o DIO BANK
        </Text>
      </Box>

      <Flex direction="column" gap="4">
        <InputForm label="CPF" placeholder="000.000.000-00" startIcon="/icons/cpf.svg" onChange={(e) => setCpf(CpfFormat(e.target.value))} maxLength={14} value={cpf} required/>
        <InputForm label="Senha" placeholder="●●●●●●●●" type="password" startIcon="/icons/senha.svg" endIcon="/icons/olho.svg" onChange={(e) => setPassword(e.target.value)} required/>
      </Flex>

			<Flex direction="column" gap="2.5">
        { error && <Text color="red.500" fontSize="14px">{error}</Text>}

				<ButtonForm text="Entrar" type="submit"/>	
				
				<Text 
					alignSelf="center" 
					color="#2563EB" 
					cursor="pointer" 
					fontSize="14px"
					fontWeight="semibold"
					_hover={{textDecoration: "underline"}}
				>
					Esqueci minha senha
				</Text>
			</Flex>

    </Flex>
  );
};
