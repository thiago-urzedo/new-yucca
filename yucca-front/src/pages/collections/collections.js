import { useEffect } from "react";
import Button from "../../components/button/button";
import { useCrawlerStore } from "../../contexts/crawler/crawlerContext";
import { HeaderContainer, CollectionsContainer } from "./style";
import { useNavigate } from "react-router-dom";

export default function Collections() {

    const navigate = useNavigate();
    const { data: { collection, config, terms }, actions: { postExportCollection } } = useCrawlerStore();

    const handleExportCollection = async () => {
        const data = {
            "collection": collection
        }

        await postExportCollection(data);
    }

    useEffect(() => {
        if (!collection || collection.length === 0) {
            navigate("/");
        }
    }, [collection])

    return (
        <CollectionsContainer>
            <HeaderContainer>
                <h2>Páginas encontradas: </h2>
                <Button 
                    text="Exportar coleção"
                    onClick={handleExportCollection}
                />
            </HeaderContainer>
            <ul>
                { 
                    collection.map((value, index) => {
                        return (
                            <li key={index}>
                                <a href={value} target="_blank">{value}</a>
                            </li>
                        )
                    })
                }
            </ul>
            
        </CollectionsContainer>
    )

}