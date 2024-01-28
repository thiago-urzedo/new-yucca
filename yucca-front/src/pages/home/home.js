import Creatable from 'react-select/creatable';
import makeAnimated from 'react-select/animated';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleInfo, faPlusCircle, faXmark } from '@fortawesome/free-solid-svg-icons'
import { ButtonsContainer, InputsContainer, SelectContainer, SelectLabel, ConfigContainer, Icon, Divider } from "./style";
import { HomeContainer } from "./style";
import { BootstrapTooltip } from '../../components/bootstrapTooltip/bootstrapTooltip';
import { useConfigStore } from '../../contexts/config/configConext';
import Button from '../../components/button/button';
import { useEffect, useState } from 'react';
import { Radio } from '../../components/radio/radio';
import { FormControlLabel, Switch, TextField } from '@mui/material';
import { Alert } from '../../components/alert/alert';
import ConfigModal from './configModal/configModal';
import { useCrawlerStore } from '../../contexts/crawler/crawlerContext';
import { useNavigate } from 'react-router-dom';

export default function Home() {
    const { config: { crawler, newTerms }, actions: { postConfigureTerms } } = useConfigStore();
    const { actions: { postSendConfigAndTerms } } = useCrawlerStore();

    const navigate = useNavigate();

    const animatedComponents = makeAnimated();
    
    const [createTerms, setCreateTerms] = useState(false);
    const [showAlert, setShowAlert] = useState(false);

    const [uploadType, setUploadType] = useState('URL');
    const [urls, setUrls] = useState([]);
    const [newUrl, setNewUrl] = useState('');
    const [selectedFiles, setSelectedFiles] = useState([]);

    const contentInfo = "Entende-se por termos de conteúdo o assunto ou tópico a ser pesquisado.";
    const genreInfo = "Entende-se por termos de gênero o tipo, categoria ou estilo de texto do tópico a ser pesquisado. Ex.: artigo, resumo, apresentação, etc.";

    const [contentOptions, setContentOptions] = useState([]);
    const [genreOptions, setGenreOptions] = useState([]);

    const [contentValue, setContentValue] = useState();
    const [genreValue, setGenreValue] = useState();

    const [showConfigModal, setShowConfigModal] = useState(false);

    const handleChangeTerms = () => {
        setCreateTerms(!createTerms);
    }

    const handleKeyDown = (event) => {
        if (event.keyCode === 13) {
            addUrl();
        }
    }

    const addUrl = () => {
        if (!newUrl) return;

        const auxUrls = [...urls, newUrl];
        setUrls(auxUrls);
        setNewUrl('');
    }

    const removeFields = (index) => {
        if (uploadType === 'URL') {
            let auxUrls = [...urls];
            auxUrls.splice(index, 1);
            setUrls(auxUrls);
        } else {
            let auxPdfs = [...selectedFiles];
            auxPdfs.splice(index, 1);
            setSelectedFiles(auxPdfs);
        }
    }

    const handleSelectFiles = (event) => {
        const files = Array.from(event.target.files);
        event.target.value = '';

        if (files.length > 4) {
            setSelectedFiles([]);
            setShowAlert(true);
        } else {
            setSelectedFiles(files);
            setShowAlert(false);
        }
    }

    const clearForm = () => {
        setUrls([]);
        setSelectedFiles([]);
    }

    const handleSubmit = async () => {
        const formData = new FormData();
        formData.append('method', uploadType);

        if (uploadType === 'URL') {
            formData.append('urls', urls);
        } else {
            selectedFiles.forEach((file, index) => {
                formData.append('pdfs', file);
            });
        }

        await postConfigureTerms(formData);
    }

    const handleSubmitTerms = async () => {

        const formData = {
            content: contentValue.map((content) => content.value),
            genre: genreValue.map((genre) => genre.value),
            config: crawler
        }

        await postSendConfigAndTerms(formData);
        navigate("/collections");
    }

    useEffect(() => {
        if ((!!newTerms) && (newTerms.genero.length > 0 || newTerms.conteudo.length > 0)) {

            const auxGenre = newTerms.genero.map((genre) => ({ label: genre, value: genre }));
            const auxContent = newTerms.conteudo.map((content) => ({ label: content, value: content }));

            clearForm();
            setGenreOptions(auxGenre);
            setContentOptions(auxContent);
        }
    }, [newTerms])

    useEffect(() => {
        if (!createTerms) {
            clearForm();
            setGenreOptions([]);
            setContentOptions([]);
        }
    }, [createTerms])

    return ( 
        <HomeContainer>
            <img src="/assets/images/logo_min.png" alt="logo"/>
            <h1 className="title">Yucca</h1>
            <InputsContainer>
                <SelectContainer>
                    <SelectLabel>
                        <label>Especificar termos de conteúdo</label>
                        <BootstrapTooltip title={contentInfo} placement="top" arrow>
                            <FontAwesomeIcon icon={faCircleInfo} />
                        </BootstrapTooltip>
                    </SelectLabel>
                    <Creatable 
                        options={contentOptions} 
                        isMulti={true}
                        closeMenuOnSelect={false}
                        components={animatedComponents}
                        value={contentValue}
                        onChange={setContentValue}
                        placeholder="Digite ou selecione um novo termo"
                    />
                </SelectContainer>
                <SelectContainer>
                    <SelectLabel>
                        <label>Especificar termos de gênero</label>
                        <BootstrapTooltip title={genreInfo} placement="top" arrow>
                            <FontAwesomeIcon icon={faCircleInfo} />
                        </BootstrapTooltip>
                    </SelectLabel>
                    <Creatable 
                        options={genreOptions} 
                        isMulti={true}
                        closeMenuOnSelect={false}
                        components={animatedComponents}
                        value={genreValue}
                        onChange={setGenreValue}
                        placeholder="Digite ou selecione um novo termo"
                    />
                </SelectContainer>
            </InputsContainer>
            <InputsContainer style={ createTerms ? {marginBottom: '0'} : {}}>
                <FormControlLabel control={<Switch checked={createTerms} />} label="Gerar os termos de forma semi-automática" onChange={handleChangeTerms}  />
            </InputsContainer>
            {   createTerms &&
                <InputsContainer>
                    <ConfigContainer>
                        {
                            showAlert &&
                            <div className='error'>
                                <Alert  
                                    variant="danger"
                                    open={showAlert}
                                    setOpen={setShowAlert}
                                    noClose
                                >   A quantidade de arquivos não pode ser maior do que 4.
                                </Alert>
                            </div>
                        }
                        <div className='info'>
                            <span className='info-title'>Tipo de entrada: </span>
                            <p>*Máximo de 4 URLs / PDFs</p>
                        </div>
                        <div className='radio-group'>
                            <Radio label="URL" value="URL" name="radio-options" onChange={(e) => setUploadType(e.target.value)} checked={uploadType === "URL"} />
                            <Radio label="PDF" value="PDF" name="radio-options" onChange={(e) => setUploadType(e.target.value)}/>
                        </div>
                        {   uploadType === "URL" && 
                            <div className='inputs-group'>
                                <ul>
                                    {   urls.map((url, index) => {
                                            const formattedUrl = url.startsWith('http') ? url : `http://${url}`;
                                            return (
                                                <li key={index}>
                                                    <a href={formattedUrl} rel="noopener noreferrer" target="_blank" title={url}>{url}</a>
                                                    <span title='Remover'>
                                                        <FontAwesomeIcon icon={faXmark} onClick={() => removeFields(index)} />
                                                    </span>
                                                </li>
                                            )
                                        })
                                    }
                                </ul>
                                <div className='url-input'>
                                    <TextField 
                                        label="" 
                                        placeholder="Insira uma URL" 
                                        variant="standard" 
                                        value={newUrl} 
                                        onChange={(e) => setNewUrl(e.target.value)} 
                                        onKeyDown={handleKeyDown}
                                        disabled={urls.length >= 4}
                                    />
                                    <Icon disabled={urls.length >= 4}>
                                        <FontAwesomeIcon icon={faPlusCircle} onClick={addUrl} />
                                    </Icon>
                                </div>
                            </div>
                        }
                        {   uploadType === "PDF" && 
                            <div className='inputs-group'>
                                <ul>
                                    {   selectedFiles.map((file, index) => {
                                            return (
                                                <li key={index}>
                                                    <p title={file.name}>{file.name}</p>
                                                    <span title='Remover'>
                                                        <FontAwesomeIcon icon={faXmark} onClick={() => removeFields(index)} />
                                                    </span>
                                                </li>
                                            )
                                        })
                                    }
                                </ul>
                                <div className='upload-input'>
                                    <label className='select-file' htmlFor="arquivo">Selecionar arquivos</label>
                                    <input
                                        type="file"
                                        id="arquivo"
                                        encType="multipart/form-data"
                                        accept="application/pdf"
                                        onChange={handleSelectFiles}
                                        multiple
                                        hidden
                                    />
                                </div>
                            </div>
                        }
                        <Divider />
                        <div className='buttons-group'>
                            <Button 
                                text="Limpar" 
                                onClick={() => clearForm()} 
                            />
                            <Button 
                                text="Enviar" 
                                disabled={uploadType === "URL" ? urls.length > 0 ? false : true : selectedFiles.length > 0 ? false : true}
                                onClick={handleSubmit}
                            />
                        </div>
                    </ConfigContainer>
                </InputsContainer>
            }
            <ButtonsContainer>
                <Button text="Configurar coleta" onClick={() => setShowConfigModal(true)} />
                <Button text="Iniciar coleta" onClick={handleSubmitTerms} />
            </ButtonsContainer>
            <ConfigModal
                openModal={showConfigModal}
                setOpenModal={setShowConfigModal}
            />
        </HomeContainer>
    )
}