import { RouterProvider } from 'react-router-dom';
import { ThemeProvider } from "styled-components";
import { appRouter } from './router';
import GlobalStyles from "./styles/global"
import theme from "./styles/theme";

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <RouterProvider router={appRouter} />
    </ThemeProvider>
  );
}
