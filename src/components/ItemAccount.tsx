import { Flex, Image, Text } from "@chakra-ui/react"

interface IItemAccount {
  icon: string
  text: string
}

export const ItemAccount = ({ icon, text }: IItemAccount) => {
  return (
    <Flex alignItems="center" gap="16px" cursor="pointer">
      <Image src={icon} boxSize="24px"/>
      <Text fontSize="16px" color="#0F172A" fontWeight="semibold">{text}</Text>
      <Image src="/icons/security/chevron-direita.svg" marginLeft="auto" />
    </Flex>
  )
}