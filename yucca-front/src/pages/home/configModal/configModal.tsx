import { ChangeEvent, useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose } from "@fortawesome/free-solid-svg-icons";
import Input from "../../../components/input/input";
import { Radio } from "../../../components/radio/radio";
import Button from "../../../components/button/button";
import { DEFAULT_CRAWLER_CONFIG, useConfigStore } from "../../../contexts/config/configConext";
import { CrawlerConfig, Heuristic } from "../../../types/crawler";
import { ModalBackground, ModalContainer, ModalHeader, InputsGroup, Divider, ButtonGroup } from "./style";

interface ConfigModalProps {
    openModal?: boolean;
    setOpenModal: (open: boolean) => void;
}

const heuristicOptions: { label: string; value: Heuristic }[] = [
    { label: "K-Means", value: "kmeans" },
    { label: "Coeficiente de Silhueta", value: "silhouette" },
    { label: "Média Aritmética", value: "average" },
    { label: "BIRCH", value: "birch" },
];

export default function ConfigModal({ openModal = false, setOpenModal }: ConfigModalProps) {

    const { config: { crawler }, actions: { setCrawlerConfig } } = useConfigStore();

    const [maxSeeds, setMaxSeeds] = useState<string | number>(0);
    const [maxPages, setMaxPages] = useState<string | number>(0);
    const [genreWeight, setGenreWeight] = useState<string | number>(0.0);
    const [contentWeight, setContentWeight] = useState<string | number>(0.0);
    const [urlWeight, setUrlWeight] = useState<string | number>(0.0);
    const [genreContentWeight, setGenreContentWeight] = useState<string | number>(0.0);
    const [heuristic, setHeuristic] = useState<Heuristic>("kmeans");
    const [expandTerms, setExpandTerms] = useState(true);

    const handleCloseModal = () => {
        setOpenModal(false);
    };

    const saveConfig = () => {
        const auxConfig: CrawlerConfig = {
            maxSeedPages: parseInt(String(maxSeeds)),
            maxVisitedPages: parseInt(String(maxPages)),
            genreWeight: parseFloat(String(genreWeight)),
            contentWeight: parseFloat(String(contentWeight)),
            urlWeight: parseFloat(String(urlWeight)),
            genreContentWeight: parseFloat(String(genreContentWeight)),
            expandTerms: expandTerms,
            heuristic: heuristic,
        };

        setCrawlerConfig(auxConfig);
        handleCloseModal();
    };

    const restoreDefault = () => {
        setCrawlerConfig(DEFAULT_CRAWLER_CONFIG);
    };

    const handleHeuristicChange = (event: ChangeEvent<HTMLInputElement>) => {
        setHeuristic(event.target.value as Heuristic);
    };

    useEffect(() => {
        setMaxSeeds(crawler.maxSeedPages);
        setMaxPages(crawler.maxVisitedPages);
        setGenreWeight(crawler.genreWeight);
        setContentWeight(crawler.contentWeight);
        setUrlWeight(crawler.urlWeight);
        setGenreContentWeight(crawler.genreContentWeight);
        setHeuristic(crawler.heuristic);
        setExpandTerms(crawler.expandTerms);
    }, [crawler]);

    if (!openModal) return null;

    return (
        <ModalBackground onClick={handleCloseModal}>
            <ModalContainer onClick={(event) => { event.stopPropagation(); }} >
                <ModalHeader>
                    <h1>Configurar coleta</h1>
                    <FontAwesomeIcon icon={faClose} onClick={handleCloseModal} />
                </ModalHeader>
                <InputsGroup style={{ marginBottom: "-1rem" }}><span className="subtitle">Páginas</span></InputsGroup>
                <InputsGroup>
                    <Input
                        value={maxSeeds}
                        setValue={setMaxSeeds}
                        label="Máximo de páginas semente"
                        type="number"
                        min="1"
                    />
                    <Input
                        value={maxPages}
                        setValue={setMaxPages}
                        label="Máximo de páginas visitadas"
                        type="number"
                        min="1"
                    />
                </InputsGroup>
                <InputsGroup style={{ marginBottom: "-1rem" }}><span className="subtitle">Pesos</span></InputsGroup>
                <InputsGroup>
                    <Input
                        value={genreWeight}
                        setValue={setGenreWeight}
                        label="Gênero"
                        type="number"
                        step="0.1"
                        min="0"
                        max="1"
                    />
                    <Input
                        value={contentWeight}
                        setValue={setContentWeight}
                        label="Conteúdo"
                        type="number"
                        step="0.1"
                        min="0"
                        max="1"
                    />
                </InputsGroup>
                <InputsGroup>
                    <Input
                        value={urlWeight}
                        setValue={setUrlWeight}
                        label="URL"
                        type="number"
                        step="0.1"
                        min="0"
                        max="1"
                    />
                    <Input
                        value={genreContentWeight}
                        setValue={setGenreContentWeight}
                        label="Gênero/Conteúdo"
                        type="number"
                        step="0.1"
                        min="0"
                        max="1"
                    />
                </InputsGroup>
                <InputsGroup style={{ marginBottom: "-1rem" }}><span className="subtitle">Heurística do limite de similaridade</span></InputsGroup>
                <InputsGroup style={{ flexDirection: "column", gap: "0.5rem" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                        {heuristicOptions.map((option) => (
                            <Radio
                                key={option.value}
                                label={option.label}
                                value={option.value}
                                name="heuristic-radio"
                                onChange={handleHeuristicChange}
                                checked={heuristic === option.value}
                            />
                        ))}
                    </div>
                </InputsGroup>
                <Divider />
                <ButtonGroup>
                    <Button text="Restaurar valores padrão" onClick={restoreDefault} />
                    <Button text="Salvar" onClick={saveConfig} />
                </ButtonGroup>
            </ModalContainer>
        </ModalBackground>
    );
}
