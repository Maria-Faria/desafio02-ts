import { Field, Image, Input, InputGroup } from "@chakra-ui/react";
import React, { useState } from "react";

interface IInputForm {
  labelColor?: string
  placeholderColor?: string
	label: string
	placeholder: string
	type?: string 
	startIcon?: string
  endIcon?: string
  endIconHidden?: string
  maxLength?: number
  value?: string
  required?: boolean
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void 
  onClick?: () => void
}

export const InputForm = ({ label, labelColor, placeholder, placeholderColor, type, startIcon, endIcon, endIconHidden, onChange, onClick, maxLength, value, required }: IInputForm) => {
  const [ showPassword, setShowPassword ] = useState(false);

  const isPassword = type === "password";
  const currentType = isPassword && showPassword ? "text" : type;
  const currentEndIcon = isPassword && !showPassword && endIconHidden ? endIconHidden : endIcon;
  const endIconAlt = isPassword ? (showPassword ? "Ocultar senha" : "Mostrar senha") : "";

  return (
    <Field.Root required={required}>
      <Field.Label fontSize="16px" fontWeight="semibold" color={labelColor}>
        {label}
        <Field.RequiredIndicator />
      </Field.Label>
      <InputGroup 
        startElement={ startIcon ? <Image src={startIcon} boxSize="24px"/> : undefined }
        endElement={ currentEndIcon ? <Image src={currentEndIcon} alt={endIconAlt} boxSize="24px" cursor={isPassword ? "pointer" : ""} onClick={() => isPassword && setShowPassword(!showPassword)}/> : undefined}
      >
        <Input 
          placeholder={placeholder} 
          _placeholder={{ color: placeholderColor }}
          type={currentType} 
          border="1px solid" 
          borderColor="#DCE4EF" 
          maxLength={maxLength}
          value={value}
          _focus={{borderColor: "#2563EB", outline: "none"}} 
          onChange={onChange}  
        />
      </InputGroup>
    </Field.Root>
  );
};
