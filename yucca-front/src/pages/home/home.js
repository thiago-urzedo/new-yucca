import Creatable from 'react-select/creatable';
import makeAnimated from 'react-select/animated';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleInfo, faPlusCircle, faXmark } from '@fortawesome/free-solid-svg-icons'
import { ButtonsContainer, InputsContainer, SelectContainer, SelectLabel, ConfigContainer, Icon, Divider, OptionsContainer } from "./style";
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
import Input from '../../components/input/input';

export default function Home() {
    const { config: { crawler, newTerms }, actions: { postConfigureTerms } } = useConfigStore();
    const { actions: { postSendConfigAndTerms } } = useCrawlerStore();

    const navigate = useNavigate();

    const contentInfo = "Entende-se por termos de conteúdo o assunto ou tópico a ser pesquisado.";
    const genreInfo = "Entende-se por termos de gênero o tipo, categoria ou estilo de texto do tópico a ser pesquisado. Ex.: artigo, resumo, apresentação, etc.";
    const createTermsInfo = "A partir do contedeúdo do conteúdo de páginas web ou arquivos pdf especificados, novos termos de gênero e conteúdo serão criados e aparecerão nas listas acima, como uma opção para seleção.";
    const seedUrlsInfo = "Possibilita a inserção de páginas semente para o início do processo de coleta.";
    const similarityInfo = "Possibilita especificar o limite de similaridade, desconsiderando o processo automático para o cálculo do mesmo. O valor deve estar compreendido entre 0 e 1.";

    const animatedComponents = makeAnimated();
    
    const [createTerms, setCreateTerms] = useState(false);
    const [insertSeedUrls, setInsertSeedUrls] = useState(false);
    const [insertCustomSimilarity, setInsertCustomSimilarity] = useState(false);
    const [showAlert, setShowAlert] = useState(false);

    const [uploadType, setUploadType] = useState('URL');
    const [termUrls, setTermUrls] = useState([]);
    const [newTermUrl, setNewTermUrl] = useState('');
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [customSimilarity, setCustomSimilarity] = useState(0);

    const [seedUrls, setSeedUrls] = useState([]);
    const [newSeedUrl, setNewSeedUrl] = useState('');

    const [contentOptions, setContentOptions] = useState([]);
    const [genreOptions, setGenreOptions] = useState([]);

    const [contentValue, setContentValue] = useState();
    const [genreValue, setGenreValue] = useState();

    const [showConfigModal, setShowConfigModal] = useState(false);

    const handleKeyDown = (event, type) => {
        if (event.keyCode !== 13) return;

        addUrl(type);
    }

    const addUrl = (type) => {

        if (type === "terms") {
            if (!newTermUrl) return;
            const auxUrls = [...termUrls, newTermUrl];
            setTermUrls(auxUrls);
            setNewTermUrl('');
        } else {
            if (!newSeedUrl) return;
            const auxUrls = [...seedUrls, newSeedUrl];
            setSeedUrls(auxUrls);
            setNewSeedUrl('');
        }

    }

    const removeFields = (index) => {
        if (uploadType === 'URL') {
            let auxUrls = [...termUrls];
            auxUrls.splice(index, 1);
            setTermUrls(auxUrls);
        } else {
            let auxPdfs = [...selectedFiles];
            auxPdfs.splice(index, 1);
            setSelectedFiles(auxPdfs);
        }
    }

    const removeSeedUrl = (index) => {
        let auxUrls = [...seedUrls];
        auxUrls.splice(index, 1);
        setSeedUrls(auxUrls);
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
        setTermUrls([]);
        setSelectedFiles([]);
    }

    const handleSubmit = async () => {
        const formData = new FormData();
        formData.append('method', uploadType);

        if (uploadType === 'URL') {
            formData.append('urls', termUrls);
        } else {
            selectedFiles.forEach((file, index) => {
                formData.append('pdfs', file);
            });
        }

        await postConfigureTerms(formData);
    }

    const handleSubmitTerms = async () => {

        const formData = {
            content: !!contentValue ? contentValue.map((content) => content.value) : [],
            genre: !!genreValue ? genreValue.map((genre) => genre.value): [],
            config: crawler,
            seedUrls: insertSeedUrls ? seedUrls : [],
            customSimilarity: customSimilarity,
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
            </InputsContainer>
            <OptionsContainer>
                <InputsContainer style={ createTerms ? {marginBottom: '0'} : {}}>
                    <SelectLabel style={{marginBottom: '0'}}>
                        <FormControlLabel control={<Switch checked={createTerms} />} label="Gerar os termos de forma semiautomática" onChange={() => setCreateTerms(!createTerms)} style={{marginRight: "0"}} />
                        <BootstrapTooltip title={createTermsInfo} placement="top" arrow>
                            <FontAwesomeIcon icon={faCircleInfo} />
                        </BootstrapTooltip>
                    </SelectLabel>
                </InputsContainer>
                { createTerms &&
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
                                        {   termUrls.map((url, index) => {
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
                                            id="terms_urls_input"
                                            key="terms_urls_input_1"
                                            placeholder="Insira uma URL" 
                                            variant="standard" 
                                            value={newTermUrl} 
                                            onChange={(e) => setNewTermUrl(e.target.value)} 
                                            onKeyDown={(e) => handleKeyDown(e, "terms")}
                                            disabled={termUrls.length >= 4}
                                        />
                                        <Icon disabled={termUrls.length >= 4}>
                                            <FontAwesomeIcon icon={faPlusCircle} onClick={() => addUrl("terms")} />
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
                                    disabled={uploadType === "URL" ? termUrls.length > 0 ? false : true : selectedFiles.length > 0 ? false : true}
                                    onClick={handleSubmit}
                                />
                            </div>
                        </ConfigContainer>
                    </InputsContainer>
                }
                <InputsContainer style={ insertSeedUrls ? {marginBottom: '0'} : {}}>
                    <SelectLabel style={{marginBottom: '0'}}>
                        <FormControlLabel control={<Switch checked={insertSeedUrls} />} label="Especificar páginas semente" onChange={() => setInsertSeedUrls(!insertSeedUrls)} style={{marginRight: "0"}} />
                        <BootstrapTooltip title={seedUrlsInfo} placement="top" arrow>
                            <FontAwesomeIcon icon={faCircleInfo} />
                        </BootstrapTooltip>
                    </SelectLabel>
                </InputsContainer>
                { insertSeedUrls &&
                    <InputsContainer>
                        <ConfigContainer>
                            <div className='info'>
                                <span className='info-title'>Páginas sementes: </span>
                            </div>
                            <div className='inputs-group'>
                                <ul>
                                    { seedUrls.map((url, index) => {
                                            const formattedUrl = url.startsWith('http') ? url : `http://${url}`;
                                            return (
                                                <li key={index}>
                                                    <a href={formattedUrl} rel="noopener noreferrer" target="_blank" title={url}>{url}</a>
                                                    <span title='Remover'>
                                                        <FontAwesomeIcon icon={faXmark} onClick={() => removeSeedUrl(index)} />
                                                    </span>
                                                </li>
                                            )
                                        })
                                    }
                                </ul>
                                <div className='url-input'>
                                    <TextField 
                                        label="" 
                                        id="seeds_urls_input"
                                        key="seeds_urls_input_1"
                                        placeholder="Insira o endereço da página" 
                                        variant="standard" 
                                        value={newSeedUrl} 
                                        onChange={(e) => setNewSeedUrl(e.target.value)} 
                                        onKeyDown={(e) => handleKeyDown(e, "seeds")}
                                    />
                                    <Icon>
                                        <FontAwesomeIcon icon={faPlusCircle} onClick={() => addUrl("seeds")} />
                                    </Icon>
                                </div>
                            </div>
                            <Divider />
                            <div className='buttons-group'>
                                <Button 
                                    text="Limpar" 
                                    onClick={() => setSeedUrls([])} 
                                />
                            </div>
                        </ConfigContainer>
                    </InputsContainer>
                }
                <InputsContainer style={ insertCustomSimilarity ? {marginBottom: '0'} : {}}>
                    <SelectLabel style={{marginBottom: '0'}}>
                        <FormControlLabel control={<Switch checked={insertCustomSimilarity} />} label="Especificar limite de similaridade" onChange={() => setInsertCustomSimilarity(!insertCustomSimilarity)} style={{marginRight: "0"}} />
                        <BootstrapTooltip title={similarityInfo} placement="top" arrow>
                            <FontAwesomeIcon icon={faCircleInfo} />
                        </BootstrapTooltip>
                    </SelectLabel>
                </InputsContainer>
                { insertCustomSimilarity &&
                    <InputsContainer>
                        <ConfigContainer>
                            <div className='info'>
                                <span className='info-title'>Limite de similaridade: </span>
                            </div>
                            <div className='inputs-group'>
                                <Input 
                                    value={customSimilarity}
                                    setValue={setCustomSimilarity}
                                    type="number"
                                    step="0.1"
                                    min='0'
                                    max='1'
                                />
                            </div>
                        </ConfigContainer>
                    </InputsContainer>
                }
            </OptionsContainer>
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