import { Box, Flex, Image, Text } from "@chakra-ui/react"
import { MenuIcon } from "./MenuIcon"
import { useState } from "react"
import { useAuth } from "./AuthContext"

type MenuItem = {
  icon: string
  text: string
}

const items: MenuItem[] = [
  {icon: "inicio.svg", text: "Início" },
  { icon: "contas.svg", text: "Contas" },
  { icon: "cartoes.svg", text: "Cartões" },
  { icon: "perfil.svg", text: "Perfil"},
  { icon: "seguranca.svg", text: "Segurança" },
  { icon: "configuracoes.svg", text: "Configurações" },
];

export const SideMenu = () => {
  const [ isActive, setIsActive ] = useState<string>("Perfil");
  const { logout } = useAuth();

  return (
    <Flex bgImage="url(/background-menu.svg)" bgSize="cover" bgRepeat="no-repeat" width="20%" direction="column" padding="20px" gap="20px" position="sticky" top="72px" height="calc(100vh - 72px)">
      {items.map((item) => (
        <MenuIcon
          key={item.text}
          icon={item.icon}
          text={item.text}
          isActive={isActive === item.text}
          onClick={() => setIsActive(item.text)}
        />
      ))}

      <Flex marginTop="auto" cursor="pointer" padding="10px" color="red" alignItems="center" gap="8px" onClick={logout}>
        <Image src="/icons/saida.png" boxSize="24px"/>
        <Text fontSize="16px" fontWeight="semibold">
          Sair
        </Text>
      </Flex>
    </Flex>
  )
}