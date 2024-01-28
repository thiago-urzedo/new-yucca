import { useLoadingStore } from "../../contexts/loading/loadingContext";
import { LoadingContainer, StyledSpinner } from "./style";

export function Loading(){
    const { state: { loading } } = useLoadingStore();

    return loading ? 
    <LoadingContainer>
        <StyledSpinner />
    </LoadingContainer> 
    : null
    
}
