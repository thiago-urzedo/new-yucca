import styled from "styled-components";
import theme from "../../styles/theme";

export const TopBarContainer = styled.div`
    width: 100%;
    height: 5rem;
    background-color: ${theme.colors.brandPrimary};

    & > img {
        height: 5rem;
        width: auto;
        cursor: pointer;
    }
`;
