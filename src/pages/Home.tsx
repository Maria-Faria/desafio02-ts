import { Center, Flex } from "@chakra-ui/react";
import { Header } from "../components/Header/Header";
import { LoginForm } from "../components/LoginForm/LoginForm";

const Home = () => {
  return (
    <Flex
      minHeight="100vh"
      bgImage="url(/background-login.svg)"
      bgSize="cover"
      backgroundPosition="center"
      bgRepeat="no-repeat"
      direction="column"
    >
      <Center flex="1">
        <LoginForm />
      </Center>
    </Flex>
  );
};

export default Home;