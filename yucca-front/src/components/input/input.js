import { TextField } from "@mui/material"
import { InputContainer } from "./style"


export default function Input( { value, setValue, label = '', placeholder = '', step = '1', min = "" , max = '', ...rest } ) {

    const handleChange = (event) => {
        setValue(event.target.value)
    }

    return (
        <InputContainer>
            { !!label && <label>{label}</label> }
            <TextField variant="outlined" placeholder={placeholder} value={value} onChange={handleChange} inputProps={{step: step, min: min, max: max}} {...rest} />
        </InputContainer>
    )
}
