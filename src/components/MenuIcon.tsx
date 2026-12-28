import { Flex, Icon, Image, Text } from "@chakra-ui/react"

interface IMenuIcon {
  icon: string
  text: string
  isActive?: boolean
  onClick?: () => void
}

export const MenuIcon = ({ icon, text, isActive, onClick }: IMenuIcon) => {
  const basePath = "/icones-menu-lateral";

  return (
    <Flex 
      className="group" 
      color={isActive ? "#1546B3" : "#475569"} 
      fontWeight={isActive ? "bold" : "normal"} 
      cursor="pointer" 
      alignItems="center" 
      border="1px solid transparent" 
      borderRadius="10px" 
      transition="background-color 0.2s, border-color 0.2s, color 0.2s" 
      _hover={{bg: "#D6E5FB", color: "#1546B3", fontWeight:"bold"}} 
      height="50px" 
      padding="10px"
      bg={isActive ? "#D6E5FB" : "transparent"}
      onClick={onClick}
    >
      <Image src={`${basePath}/padrao/${icon}`} boxSize="24px" marginRight="10px" display={isActive ? "none" : "block"} _groupHover={{display: "none"}}/>
      <Image src={`${basePath}/ativo/${icon}`} boxSize="24px" marginRight="10px" display={isActive ? "block" : "none"} _groupHover={{ display: "block" }}/>

      <Text fontSize="16px">{text}</Text>
    </Flex>
  )
}