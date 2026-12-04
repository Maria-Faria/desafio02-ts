import { Center, SimpleGrid, Spinner, Text } from "@chakra-ui/react";
import { useParams, useNavigate } from "react-router-dom";
import CardInfo from "../components/CardInfo/CardInfo";
import { useEffect, useState } from "react";
import { api } from "../api";
import { IAccount } from "../types";

type IUserData = Omit<IAccount, "password">;

const Account = () => {
	const [ userData, setUserData ] = useState<IUserData | null>(null);
	const [ error, setError ] = useState<boolean>(false);

	const { id } = useParams();
	const navigate = useNavigate();

	useEffect(() => {
		const getData = async () => {
			try {
				const data = await api();
				setUserData({ cpf: data.cpf, name: data.name, balance: data.balance, id: data.id });
			} catch {
				setError(true);
			}
		}

		getData();
	}, []);

	const currentDate = new Date();
	const pad = (value: number) => String(value).padStart(2, "0");
	const formattedDate = `${pad(currentDate.getDate())}/${pad(currentDate.getMonth() + 1)}/${currentDate.getFullYear()} ${pad(currentDate.getHours())}:${pad(currentDate.getMinutes())}`;

	useEffect(() => {
		if (userData && id !== userData.id) navigate('/');
	}, [userData, id, navigate]);

  return (
    <Center>
      <SimpleGrid color='black' columns={2} gap={8} paddingTop={16}>
				{ userData === undefined || userData === null ?
					(
						<Center>
							{ error ?
								<Text color="red.600">Não foi possível carregar os dados da conta.</Text>
								:
								<Spinner size="xl" color="#082249"/>
							}
						</Center>
					)
					: 
					(
						<>
							<CardInfo mainContent={`Bem-vindo(a), ${userData?.name}!`} content={formattedDate} />

							<CardInfo mainContent="Saldo" content={`R$ ${userData.balance}`}/>
						</>
					)
				}
      </SimpleGrid>
    </Center>
  );
};

export default Account;
