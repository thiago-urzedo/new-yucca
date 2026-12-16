import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import Button from "../../components/button/button";
import { useCrawlerStore } from "../../contexts/crawler/crawlerContext";
import { HeaderContainer, CollectionsContainer, CustomTableContainer, BackButton, InfoContainer } from "./style";

export default function Collections() {

    const navigate = useNavigate();
    const { data: { collection, terms, similarity }, actions: { postExportCollection } } = useCrawlerStore();

    const handleExportCollection = async () => {
        await postExportCollection({ collection });
    };

    useEffect(() => {
        if (collection.length === 0) {
            navigate("/");
        }
    }, [collection, navigate]);

    return (
        <CollectionsContainer>
            <InfoContainer>
                <h2>Informações da coleta: </h2>
                <p>Limite de similaridade: <b>{similarity}</b></p>
                <p>Número de páginas relevantes: <b>{collection.length}</b></p>
                <p>Termos de gênero utilizados: <b>{terms.genre.join(", ")}</b></p>
                <p>Termos de conteúdo utilizados: <b>{terms.content.join(", ")}</b></p>
            </InfoContainer>
            <HeaderContainer>
                <div>
                    <h2>Páginas encontradas: </h2>
                </div>
                <Button
                    text="Exportar coleção"
                    variant="secondary"
                    onClick={handleExportCollection}
                />
            </HeaderContainer>
            <CustomTableContainer>
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{ fontWeight: "bold" }}>Índice</TableCell>
                                <TableCell sx={{ fontWeight: "bold" }}>URL</TableCell>
                                <TableCell sx={{ fontWeight: "bold" }}>Similaridade</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {collection.map((elem) => (
                                <TableRow key={elem.id} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                                    <TableCell component="th" scope="row">{elem.id + 1}</TableCell>
                                    <TableCell><a href={elem.url} target="_blank" rel="noopener noreferrer">{elem.url}</a></TableCell>
                                    <TableCell>{elem.similarity}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </CustomTableContainer>
            <BackButton onClick={() => navigate("/")}>
                <FontAwesomeIcon icon={faArrowLeft} />
                <p>Voltar</p>
            </BackButton>
        </CollectionsContainer>
    );
}
