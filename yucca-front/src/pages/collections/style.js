import styled from "styled-components";
import theme from "../../styles/theme";

export const InfoContainer = styled.div`
    margin-bottom: 1rem;    

    & > h2 {
        margin-bottom: 1rem;
    }
`

export const CollectionsContainer = styled.div`
    & > h2 {
        margin-bottom: 2rem;
    }

    & > ul {
        margin-left: 1rem;
    }

    & > ul > li {
        margin-bottom: 0.5rem;
    }
`;

export const HeaderContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1rem;
`;

export const CustomTableContainer = styled.div`
    overflow-x: hidden;
    overflow-y: auto;
    max-height: 37rem;
`

export const BackButton = styled.div`
    display: flex;
    gap: 0.5rem;
    margin-top: 0.5rem;
    cursor: pointer;
    color: ${theme.colors.brandPrimary};
    font-size: ${theme.fontSize.xxs};
    font-weight: ${theme.fontWeight.bold};
`