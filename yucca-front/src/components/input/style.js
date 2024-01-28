import styled from "styled-components";
import theme from "../../styles/theme";

export const InputContainer = styled.div`
    position:relative;
    display: flex;
    flex-direction: column;
    outline: none;
    width: 100%;
    position: relative;

    label {
        flex: none;
        font-size: ${theme.fontSize.xxxs};
        font-weight: ${theme.fontWeight.light};
        line-height: ${theme.lineHeight.small};
        margin-bottom: ${theme.spacing.stack_quarck};
        color: ${theme.colors.neutral_dark};
        
        transition: color 0.3s ease-in-out; 
    }

    .MuiOutlinedInput-root {
        border-radius: ${theme.borderRadius.sm};
        transition: border-color 0.3s ease-in-out;

        & > input {
            padding: 0.5rem 1rem;
        }
    }
`;