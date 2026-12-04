import { Box, Flex, Image, Text } from "@chakra-ui/react";
import { InputForm } from "../InputForm/InputForm";
import { ButtonForm } from "../Button/ButtonForm";
import React, { useState } from "react";
import { CpfFormat } from "../../utils/CpfFormat";
import { login } from "../../services/login";

export const LoginForm = () => {
	const [cpf, setCpf] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(cpf, password);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Flex as="form" onSubmit={handleSubmit}
      width="100%"
      maxWidth="480px"
      padding={{ base: "6", sm: "10" }}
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
        <InputForm label="Senha" placeholder="●●●●●●●●" type="password" startIcon="/icons/senha.svg" endIcon="/icons/olho.svg" endIconHidden="/icons/olho-riscado.svg" onChange={(e) => setPassword(e.target.value)} value={password} required/>
      </Flex>

			<Flex direction="column" gap="2.5">
				<ButtonForm text="Entrar" type="submit"/>	

        {isLoading && <Image src="/loading.gif" width="80px" height="100px" alignSelf="center"/>}
				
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
