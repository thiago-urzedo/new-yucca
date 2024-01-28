import { CircularProgress } from "@mui/material";
import styled from "styled-components";

export const LoadingContainer = styled.div`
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

export const StyledSpinner = styled(CircularProgress)`
    width: 6rem !important;
    height: 6rem !important;
`