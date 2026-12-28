import { Button, Flex, IconButton, Image, Text } from "@chakra-ui/react"
import { useAuth } from "../AuthContext"

interface IHeader {
  username?: string
}

export const Header  = ({ username }: IHeader) => {
  const { user } = useAuth();

  return(
    <Flex 
      position='sticky'
      top='0'
      zIndex='sticky'
      bg='#082249'
      height='72px'
      padding='30px'
      justify='space-between'
      alignItems='center'
    >
      <Flex 
        width='150px'
        justify='space-between'
        alignItems='center'
      >
        <Image src="/icons/banco.svg" width='48px' height='48px' alt="banco-icon"/>
        <Text fontSize='lg' fontWeight='bold'>DIO BANK</Text>    
      </Flex>

      {user && (
        <Flex width='20%' gap='10px' alignItems='center'>
          <IconButton
            aria-label="Notificações"
            variant='plain'
            size='md'
          >
            <Image src="/icons/notificacoes.svg" width='24px' height='24px'/>
          </IconButton>

          <Text>|</Text>

          <Flex width='100%' gap="8px" alignItems="center">
            <Button
              rounded='full'
              bg='whiteAlpha.400'
              color='white'
              _hover={{ bg: 'whiteAlpha.500' }}
              boxSize='10'
              px='0'
              minW='0'
            >
              <Image src="/icons/user.png" width='30px' height='30px'/>
            </Button>
            <Text fontSize='sm' cursor='pointer'>
              {user.name}
            </Text>

          </Flex>

        </Flex>
      )}
    </Flex>
  )
}
