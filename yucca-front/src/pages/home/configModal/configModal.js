import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ModalBackground, ModalContainer, ModalHeader, InputsGroup, Divider, ButtonGroup } from "./style";
import { faClose } from "@fortawesome/free-solid-svg-icons";
import Input from "../../../components/input/input";
import { useEffect, useState } from "react";
import { Radio } from "../../../components/radio/radio";
import Button from "../../../components/button/button";
import { Checkbox } from "../../../components/checkbox/checkbox";
import { useConfigStore } from "../../../contexts/config/configConext";

export default function ConfigModal( { openModal = false, setOpenModal } ) {

    const { config: { crawler }, actions: { setCrawlerConfig } } = useConfigStore();

    const [maxSeeds, setMaxSeeds] = useState(0);
    const [maxPages, setMaxPages] = useState(0);
    const [genreWeight, setGenreWeight] = useState(0.0);
    const [contentWeight, setContentWeight] = useState(0.0);
    const [urlWeight, setUrlWeight] = useState(0.0);
    const [genreContentWeight, setGenreContentWeight] = useState(0.0);
    const [heuristic, setHeuristic] = useState('kmeans');
    const [expandTerms, setExpandTerms] = useState(true);

    const handleCloseModal = () => {
        setOpenModal(false);
    };

    const saveConfig = () => {
        const auxConfig = {
            maxSeedPages: parseInt(maxSeeds),
            maxVisitedPages: parseInt(maxPages),
            genreWeight: parseFloat(genreWeight),
            contentWeight: parseFloat(contentWeight),
            urlWeight: parseFloat(urlWeight),
            genreContentWeight: parseFloat(genreContentWeight),
            expandTerms: expandTerms,
            heuristic: heuristic,
        }

        setCrawlerConfig(auxConfig);
        handleCloseModal();
    }

    const restoreDefault = () => {
        const auxConfig = {
            maxSeedPages: 10,
            maxVisitedPages: 100,
            genreWeight: 0.7,
            contentWeight: 0.3,
            urlWeight: 0.5,
            genreContentWeight: 0.5,
            expandTerms: true,
            heuristic: 'kmeans',
        }

        setCrawlerConfig(auxConfig);
    }

    useEffect(() => {
        if (!!crawler) {
            setMaxSeeds(crawler.maxSeedPages);
            setMaxPages(crawler.maxVisitedPages);
            setGenreWeight(crawler.genreWeight);
            setContentWeight(crawler.contentWeight);
            setUrlWeight(crawler.urlWeight);
            setGenreContentWeight(crawler.genreContentWeight);
            setHeuristic(crawler.heuristic);
            setExpandTerms(crawler.expandTerms);
        }
    }, [crawler])

    return openModal ?
        <ModalBackground onClick={handleCloseModal}>
            <ModalContainer onClick={(event) => { event.stopPropagation()}} >
                <ModalHeader>
                    <h1>Configurar coleta</h1>
                    <FontAwesomeIcon icon={faClose} onClick={handleCloseModal} />
                </ModalHeader>
                <InputsGroup style={{marginBottom: "-1rem"}}><span className="subtitle">Páginas</span></InputsGroup>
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
                <InputsGroup style={{marginBottom: "-1rem"}}><span className="subtitle">Pesos</span></InputsGroup>
                <InputsGroup>
                    <Input 
                        value={genreWeight}
                        setValue={setGenreWeight}
                        label="Gênero"
                        type="number"
                        step="0.1"
                        min='0'
                        max='1'
                    />
                    <Input 
                        value={contentWeight}
                        setValue={setContentWeight}
                        label="Conteúdo"
                        type="number"
                        step="0.1"
                        min='0'
                        max='1'
                    />
                </InputsGroup>
                <InputsGroup>
                    <Input 
                        value={urlWeight}
                        setValue={setUrlWeight}
                        label="URL"
                        type="number"
                        step="0.1"
                        min='0'
                        max='1'
                    />
                    <Input 
                        value={genreContentWeight}
                        setValue={setGenreContentWeight}
                        label="Gênero/Conteúdo"
                        type="number"
                        step="0.1"
                        min='0'
                        max='1'
                    />
                </InputsGroup>
                <InputsGroup style={{marginBottom: "-1rem"}}><span className="subtitle">Heurística do limite de similaridade</span></InputsGroup>
                <InputsGroup style={{flexDirection: 'column', gap: '0.5rem'}}>
                    <div style={{display: 'flex',flexDirection: 'column', gap: '0.5rem'}}>
                        <Radio 
                            label="K-Means" 
                            value="kmeans" 
                            name="heuristic-radio" 
                            onChange={(event) => { setHeuristic(event.target.value) }}
                            checked={heuristic === 'kmeans'}
                        />
                        <Radio 
                            label="Coeficiente de Silhueta" 
                            value="silhouette" 
                            name="heuristic-radio" 
                            onChange={(event) => { setHeuristic(event.target.value) }}
                            checked={heuristic === 'silhouette'}
                        />
                        <Radio 
                            label="Média Aritmética" 
                            value="average" 
                            name="heuristic-radio" 
                            onChange={(event) => { setHeuristic(event.target.value) }}
                            checked={heuristic === 'average'}
                        />
                        <Radio 
                            label="BIRCH" 
                            value="birch" 
                            name="heuristic-radio" 
                            onChange={(event) => { setHeuristic(event.target.value) }}
                            checked={heuristic === 'birch'}
                        />
                    </div>
                </InputsGroup>
                {/* <InputsGroup style={{gap: '0.5rem', alignItems: 'center'}} >
                    <Checkbox 
                        label="Expansão de Termos"
                        onChange={() => { setExpandTerms(!expandTerms) }}
                        checked={expandTerms}
                    />
                </InputsGroup> */}
                <Divider />
                <ButtonGroup>
                    <Button text="Restaurar valores padrão" onClick={restoreDefault}/>
                    <Button text="Salvar" onClick={saveConfig} />
                </ButtonGroup>
            </ModalContainer>
        </ModalBackground>
    : null

}
