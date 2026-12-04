import { Box } from "@chakra-ui/react"
import { Header } from "./Header/Header"
import React from "react"

interface ILayout {
  children: React.ReactNode;
}

export const Layout = ({ children }: ILayout) => {
  return(
    <Box display="flex" flexDirection="column" minHeight="100vh" backgroundColor="#F3F6FD">
      <Header />
      { children }
    </Box>
  )
}
