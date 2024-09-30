import { useState } from "react";
import { ModalBackground, ModalContainer, ModalHeader } from "./style";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose } from "@fortawesome/free-solid-svg-icons";
import { ButtonGroup, Divider, InputsGroup } from "../../home/configModal/style";
import { Radio } from "../../../components/radio/radio";
import Button from "../../../components/button/button";
import { useCrawlerStore } from "../../../contexts/crawler/crawlerContext";

export default function ExportModal( { openModal = false, setOpenModal } ) {

    const { data: { collection }, actions: { postExportCollection } } = useCrawlerStore();
    const [exportType, setExportType] = useState('xlsx');

    const handleCloseModal = () => {
        setOpenModal(false);
    };

    const handleExportCollection = async () => {
        const data = {
            "collection": collection,
            "format": exportType
        }

        await postExportCollection(data);
        handleCloseModal();
    }

    return openModal ?
        <ModalBackground onClick={handleCloseModal}>
            <ModalContainer onClick={(event) => { event.stopPropagation()}} >
                <ModalHeader>
                    <h1>Exportar coleção</h1>
                    <FontAwesomeIcon icon={faClose} onClick={handleCloseModal} />
                </ModalHeader>
                <InputsGroup><span className="subtitle">Selecione o formato da exportação:</span></InputsGroup>
                <div style={{display: 'flex', gap: '1rem'}}>
                    <Radio
                        label="xlsx" 
                        value="xlsx" 
                        name="export-radio" 
                        onChange={(event) => { setExportType(event.target.value) }}
                        checked={exportType === 'xlsx'}
                    />
                    <Radio
                        label="csv" 
                        value="csv" 
                        name="export-radio" 
                        onChange={(event) => { setExportType(event.target.value) }}
                        checked={exportType === 'csv'}
                    />
                    <Radio
                        label="txt" 
                        value="txt" 
                        name="export-radio" 
                        onChange={(event) => { setExportType(event.target.value) }}
                        checked={exportType === 'txt'}
                    />
                </div>
                <Divider />
                <ButtonGroup>
                    <Button text="Exportar" onClick={handleExportCollection} />
                </ButtonGroup>
            </ModalContainer>
        </ModalBackground>
    : null

}
