import { Button } from "@chakra-ui/react"

interface IButtonForm {
	text: string
	type?: "button" | "submit" | "reset"
	onClick?: () => void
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