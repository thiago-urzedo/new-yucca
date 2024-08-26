import styled from "styled-components";
import theme from "../../../styles/theme";

export const ModalBackground = styled.div`
    position: fixed;
    inset: 0;
    z-index: 999;
    height: 100vh;
    width: 100vw;
    display: flex;
    align-items:center;
    justify-content:center;
    background: #00000080;
`

export const ModalContainer = styled.div`
    display:flex;
    flex-direction:column;
    gap: 1.5rem;
    background-color: ${theme.colors.neutral_based};
    border-radius: ${theme.borderRadius.sm};
    padding: 1.5rem;
    width: 30rem;
    max-height: 92vh;
    overflow-x: scroll;
`

export const ModalHeader = styled.div`
    display:flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;

    & > h1 {
        font-size: ${theme.fontSize.md};
        font-weight: ${theme.fontWeight.bold};
        line-height: ${theme.lineHeight.distant};
        color: ${theme.colors.neutral_darkest};
    }

    & > svg {
        color: ${theme.colors.neutral_dark};
        font-size: ${theme.fontSize.sm};
        font-weight: ${theme.fontWeight.bold};
        line-height: ${theme.lineHeight.distant};
        cursor: pointer;
    }
`;

export const InputsGroup = styled.div`
    display: flex;
    gap: 1.5rem; 

    .subtitle {
        font-weight: ${theme.fontWeight.bold};
        line-height: ${theme.lineHeight.distant};
        color: ${theme.colors.neutral_darkest};
    }
`;

export const Divider = styled.div`
    width: 100%;
    height: 0.0625rem;
    background: ${theme.colors.neutral_ligth};
`

export const ButtonGroup = styled.div`
    display: flex;
    justify-content: space-between;
    gap: 0.5rem;
`