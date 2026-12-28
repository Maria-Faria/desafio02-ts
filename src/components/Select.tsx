import { HStack, Image, NativeSelect, Text } from "@chakra-ui/react";

export type Language = "pt" | "en" | "es";

type LanguageSelectProps = {
  value: Language;
  onChange: (language: Language) => void;
}

export const Select = ({ value, onChange }: LanguageSelectProps) => {
  return (
    <HStack justifyContent="space-between">
      <HStack gap="4">
        <Image src="/icons/world.png" boxSize="24px"/>
        <Text>Idioma</Text>
      </HStack>

      <NativeSelect.Root width="280px">
        <NativeSelect.Field
          aria-label="Idioma"
          value={value}
          onChange={(e) => onChange(e.currentTarget.value as Language)}
          borderColor="#DCE4EF"
          borderRadius="8px"
        >
          <option value="pt">Português</option>
          <option value="en">Inglês</option>
          <option value="es">Espanhol</option>
        </NativeSelect.Field>

        <NativeSelect.Indicator />
        
      </NativeSelect.Root>
    </HStack>
  )
}