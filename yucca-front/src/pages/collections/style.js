import styled from "styled-components";
import theme from "../../styles/theme";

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
    gap: 2rem;
    align-items: center;
    margin-bottom: 2rem
`;