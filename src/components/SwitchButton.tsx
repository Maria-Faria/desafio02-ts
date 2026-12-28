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
      onCheckedChange={(e) => onChange(e.checked)}
      disabled={disabled}
      size="lg"
      display="flex"
      w="full"
      justifyContent="space-between"
      p="3"
    >
      <Switch.HiddenInput />

      <HStack gap="4">
        <Image src={icon} boxSize="24px"/>
        <Switch.Label>{text}</Switch.Label>
      </HStack>

      <Switch.Control _checked={{ bg: "#0042B4"}}>
        <Switch.Thumb bg="white" _checked={{ bg: "white"}}/>
      </Switch.Control>

    </Switch.Root>
  )
}