import { Center, Flex } from "@chakra-ui/react";
import { LoginForm } from "../components/LoginForm/LoginForm";

const Home = () => {
  return (
    <Flex
      flex="1"
      bgImage="url(/background-login.svg)"
      bgSize="cover"
      backgroundPosition="center"
      bgRepeat="no-repeat"
      direction="column"
    >
      <Center flex="1" paddingX={{ base: "4", sm: "0" }}>
        <LoginForm />
      </Center>
    </Flex>
  );
};

export default Home;