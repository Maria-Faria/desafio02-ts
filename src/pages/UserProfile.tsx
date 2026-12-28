import { Box, Button, Flex, Image, Text } from "@chakra-ui/react"
import { SideMenu } from "../components/SideMenu"
import { useAuth } from "../components/AuthContext"
import { InputForm } from "../components/InputForm/InputForm";
import { useState } from "react";
import { CpfFormat } from "../utils/CpfFormat";
import { ItemAccount } from "../components/ItemAccount";
import { SwitchButton } from "../components/SwitchButton";
import { Language, Select } from "../components/Select";


type Items = {
  icon: string
  text: string
}

type Preferences = {
  notifications: boolean
  lightTheme: boolean
}

type PreferenceItem = {
  id: keyof Preferences
  text: string
  icon: string
}

const securityItems: Items[] = [
  {icon: "/icons/security/cadeado.svg", text: "Alterar senha"},
  {icon: "/icons/security/escudo.svg", text: "Autenticação em duas etapas"},
  {icon: "/icons/security/notebook.svg", text: "Dispositivos confiáveis"}
];

const preferencesItems: PreferenceItem[] = [
  {id: "notifications", icon: "/icons/bell.png", text: "Receber notificações"},
  {id: "lightTheme", icon: "/icons/sun.png", text: "Tema claro"},
  //{icon: "/icons/world.png", text: "Idioma"}
];

export const UserProfile = () => {
  const { user } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [cpf, setCpf] = useState(user?.cpf || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [ birthDate, setBirthDate ] = useState(user?.birthDate || '');

  const [ preferences, setPreferences] = useState<Preferences>({
    notifications: true,
    lightTheme: true
  });

  const [language, setLanguage] = useState<Language>("pt"); 

  function handleChange(id: keyof Preferences, checked: boolean) {
    setPreferences((prev) => ({ ...prev, [id]: checked}));
  }

  return (
    <Flex width="100%" alignSelf="stretch">
      <SideMenu />

      <Flex as="form" width="100%" padding="32px" color="#082249" direction="column" gap="32px">
        <Flex direction="column">
          <Text fontSize="36px" fontWeight="bold">Meu perfil</Text>
          <Text>Gerencie suas informações pessoais e preferências.</Text>
        </Flex>

        <Flex width="100%" height="132px" bg="white" borderRadius="16px" border="1px solid #DCE4EF" padding="24px" alignItems="center" gap="8px">
          <Box width="92px" height="92px" borderRadius="50%" bg="#DCE4EF" marginRight="24px">
            <Image src="icons/user-dark.png"/>
          </Box>

          <Box height="100%" width="3px" bg="#DCE4EF"/>
          
          <Flex direction="column" justifyContent="center" height="100%" paddingLeft="24px">
            <Text fontSize="26px" fontWeight="bold">
              {user?.name}
            </Text>

            <Flex alignItems="center" marginTop="8px">
              <Image src="icons/calendario.svg" boxSize="24px" marginRight="8px"/>
              <Text fontSize="16px" fontWeight="normal">
                Cliente desde {user?.joinedAt}
              </Text>
            </Flex>

          </Flex>

          <Button bg="transparent" color="#1546B3" width="160px" height="44px" border="1px solid #1546B3" borderRadius="8px" _hover={{ bg: "#E6EFFD" }} marginLeft="auto" onClick={() => {}}>
            <Text fontSize="16px" fontWeight="semibold">
              Alterar foto
            </Text>
          </Button>
        </Flex>

        <Flex width="100%"  gap="16px">
          <Flex 
            width="50%" 
            height="auto" 
            bg="white" 
            borderRadius="16px" 
            border="1px solid #DCE4EF" 
            padding="24px" 
            gap="8px"
            direction="column"
          >
            <Text fontSize="24px" color="#082249" fontWeight="bold">Dados pessoais</Text>
            <Text fontSize="16px" color="#475569" fontWeight="normal">Atualize suas informações de cadastro</Text>

            <Box marginTop="16px" gap="32px" display="flex" flexDirection="column">
              <InputForm 
                label="Nome completo" 
                placeholder={user?.name || "Nome completo"} 
                startIcon="/icons/usuario.png" 
                labelColor="#0F172A"
                placeholderColor="#334155"
                onChange={(e) => setName(e.target.value)}
                value={name}
              />

              <InputForm 
                label="CPF" 
                placeholder={user?.cpf || "CPF"} 
                startIcon="/icons/usuario.png" 
                labelColor="#0F172A"
                placeholderColor="#334155"
                onChange={(e) => setCpf(CpfFormat(e.target.value))} maxLength={14} value={cpf} 
              />

              <InputForm 
                label="E-mail" 
                placeholder={user?.email || "E-mail"} 
                startIcon="/icons/usuario.png" 
                labelColor="#0F172A"
                placeholderColor="#334155"
                onChange={(e) => setEmail(e.target.value)} value={email} 
              />

              <Flex gap="24px">
                <InputForm 
                  label="Telefone" 
                  placeholder={user?.phone || "Telefone"} 
                  startIcon="/icons/telefone.png" 
                  labelColor="#0F172A"
                  placeholderColor="#334155"
                  onChange={(e) => setPhone(e.target.value)} value={phone} 
                />

              <InputForm 
                label="Data de nascimento" 
                placeholder={user?.birthDate || "Data de nascimento"} 
                startIcon="/icons/calendario.png" 
                labelColor="#0F172A"
                placeholderColor="#334155"
                onChange={(e) => setBirthDate(e.target.value)} value={birthDate} 
              />
              </Flex>

            </Box>
          </Flex>

          <Flex width="50%" direction="column" gap="16px">
              <Flex bg="white" width="100%" borderRadius="16px" border="1px solid #DCE4EF" padding="24px" gap="8px" direction="column">
                
                <Text fontSize="24px" color="#082249" fontWeight="bold">Segurança</Text>
                <Text fontSize="16px" color="#475569" fontWeight="normal">Proteja sua conta e mantenha seus acessos seguros</Text>

                <Box marginTop="8px">
                  {securityItems.map((item, index) => (
                    <Box
                      key={item.text}
                      paddingY="12px"
                      borderBottom={index < securityItems.length - 1 ? "1px solid #DCE4EF" : "none"}
                    >
                      <ItemAccount icon={item.icon} text={item.text} />
                    </Box>
                  ))}
                </Box>
              </Flex>

              <Flex bg="white" width="100%" borderRadius="16px" border="1px solid #DCE4EF" padding="24px" gap="8px" direction="column">

                <Text fontSize="24px" color="#082249" fontWeight="bold">Preferências</Text>
                <Text fontSize="16px" color="#475569" fontWeight="normal">Personalize sua experiência</Text>

               <Box marginTop="8px">
                  {preferencesItems.map((item, index) => (
                    <Box
                      key={item.id}
                      paddingY="12px"
                      borderBottom={index < preferencesItems.length - 1 ? "1px solid #DCE4EF" : "none"}
                    >
                      <SwitchButton 
                        icon={item.icon}
                        text={item.text}
                        on={preferences[item.id]}
                        onChange={(checked) => handleChange(item.id, checked)}
                      />
                    </Box>
                  ))}

                  <Box paddingY="12px">
                    <Select value={language} onChange={setLanguage}/>
                  </Box>
                </Box>

              </Flex>
          </Flex>
        </Flex>

        <Button bg="#0240AD" color="white" borderRadius="8px" height="48px" fontSize="16px" fontWeight="bold" cursor="pointer" type="submit">Salvar alterações</Button>      
      </Flex>
    </Flex>
  )
}