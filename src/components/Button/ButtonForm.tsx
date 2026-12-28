import { Button } from "@chakra-ui/react"
import { MouseEventHandler } from "react"

interface IButtonForm {
	text: string
	type?: "button" | "submit" | "reset"
	onClick?: () => MouseEventHandler
}

export const ButtonForm = ({ text, type, onClick }: IButtonForm) => {
	return (
		<Button 
			variant="solid"
			bg="#1546B3"
			color="#FFFFFF"
			borderRadius="8px"
			width="100%"
			height="48px"
			fontSize="16px"
			fontWeight="bold"
			type={type || "button"}
			onClick={onClick}
		>{text}</Button>
	)
}