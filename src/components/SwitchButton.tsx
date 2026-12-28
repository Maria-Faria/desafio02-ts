import { HStack, Image, Switch } from "@chakra-ui/react";

interface ISwitchButton {
  icon: string
  text: string
  on: boolean
  onChange: (on: boolean) => void;
  disabled?: boolean
}

export const SwitchButton = ({ icon, text, on, onChange, disabled }: ISwitchButton) => {
  return (
    <Switch.Root
      checked={on}
      onCheckedChange={(e: any) => onChange(e.checked)}
      disabled={disabled}
      size="lg"
      display="flex"
      w="full"
      justifyContent="space-between"
    >
      <Switch.HiddenInput />

      <HStack gap="4">
        <Image src={icon} boxSize="24px"/>
        <Switch.Label fontSize="16px" color="#0F172A" fontWeight="semibold">{text}</Switch.Label>
      </HStack>

      <Switch.Control _checked={{ bg: "#0042B4"}}>
        <Switch.Thumb bg="white" _checked={{ bg: "white"}}/>
      </Switch.Control>

    </Switch.Root>
  )
}