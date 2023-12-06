import styled from "styled-components";
import theme from "../../styles/theme";

export const HomeContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 4rem;
`;

export const InputsContainer = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 3rem;
    margin-bottom: 2rem;
`;

export const ButtonsContainer = styled.div`
    display: flex;
    gap: 1rem;
`;

export const SelectContainer = styled.div`

`;

export const SelectLabel = styled.div`
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 0.5rem;
    
    label {
        font-size: ${theme.fontSize.md};
        font-weight: ${theme.fontWeight.bold};
    }

    svg {
        color: ${theme.colors.brandPrimary};
        cursor: pointer;
    }
`;