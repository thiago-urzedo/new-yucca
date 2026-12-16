import { createGlobalStyle } from "styled-components";
import theme from "./theme";

export default createGlobalStyle`
    @font-face {
        font-family: 'Roboto';
        src: url('/fonts/Roboto-Regular.ttf') format('truetype');
    }

    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        a:link {text-decoration: none;
    }

    body {
        font-family: 'Roboto';
        background-color: ${theme.colors.neutral_lightest};
    }

    /* Lagura da barra de rolagem */
    ::-webkit-scrollbar {
      width: 10px;
    }

    /* Fundo da barra de rolagem */
    ::-webkit-scrollbar-track {
      background: none;
    }

    /* Barra de rolagem */
    ::-webkit-scrollbar-thumb {
      background: ${theme.colors.neutral_dark};
      border-radius: ${theme.borderRadius.pill};
      border: ${theme.borderWidth.hairline} solid ${theme.colors.neutral_based};
      opacity: ${theme.opacity.intense};
    }
`;