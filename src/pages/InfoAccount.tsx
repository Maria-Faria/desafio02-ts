import { Text } from "@chakra-ui/react"
import { Link } from "react-router-dom";

const InfoAccount = () => {
  return (
		<>
			<Text fontSize="3xl" color="#000000" fontWeight="bold">
				Informações da conta
			</Text>

			<Link to="/conta/1" >
				<Text fontSize="xl" color="#000000">
					Conta
				</Text>
			</Link>
		</>
	)  
}

export default InfoAccount;