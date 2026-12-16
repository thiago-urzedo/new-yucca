import { ReactNode } from "react";
import { DefaultPageContainer, Content } from "./style";
import { TopBar } from "../../components/topBar/topBar";

interface DefaultPageTemplateProps {
    children: ReactNode;
}

export function DefaultPageTemplate({ children }: DefaultPageTemplateProps) {
    return (
        <DefaultPageContainer>
            <TopBar />
            <Content>
                {children}
            </Content>
        </DefaultPageContainer>
    );
}
