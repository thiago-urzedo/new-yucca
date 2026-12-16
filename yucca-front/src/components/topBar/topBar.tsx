import { useNavigate } from "react-router-dom";
import { TopBarContainer } from "./style";

export function TopBar() {
    const navigate = useNavigate();

    return (
        <TopBarContainer>
            <img src="/assets/images/logo.png" alt="Yucca" onClick={() => navigate("/")} />
        </TopBarContainer>
    );
}
