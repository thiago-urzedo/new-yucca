import { DefaultPageContainer, Content } from "./style";
import { TopBar } from "../../components/topBar/topBar"; 

export function DefaultPageTemplate({ children }) {
    return (
        <DefaultPageContainer>
            <TopBar />
            <Content>
                {children}
            </Content>
        </DefaultPageContainer>
    )
}