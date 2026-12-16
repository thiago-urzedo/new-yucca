import { ChangeEvent } from "react";
import { TextField, TextFieldProps } from "@mui/material";
import { InputContainer } from "./style";

type InputProps = Omit<TextFieldProps, "value" | "onChange" | "label"> & {
    value: string | number;
    setValue: (value: string) => void;
    label?: string;
    step?: string;
    min?: string;
    max?: string;
};

export default function Input({ value, setValue, label = "", placeholder = "", step = "1", min = "", max = "", ...rest }: InputProps) {

    const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setValue(event.target.value);
    };

    return (
        <InputContainer>
            {!!label && <label>{label}</label>}
            <TextField variant="outlined" placeholder={placeholder} value={value} onChange={handleChange} inputProps={{ step, min, max }} {...rest} />
        </InputContainer>
    );
}
