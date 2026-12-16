import { useLoadingStore } from "../../contexts/loading/loadingContext";
import { LoadingContainer, StyledSpinner } from "./style";

export function Loading() {
    const { state: { loading } } = useLoadingStore();

    if (!loading) return null;

    return (
        <LoadingContainer>
            <StyledSpinner />
        </LoadingContainer>
    );
}
