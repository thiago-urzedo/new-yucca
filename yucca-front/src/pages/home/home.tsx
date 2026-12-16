import { ChangeEvent, KeyboardEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MultiValue } from "react-select";
import Creatable from "react-select/creatable";
import makeAnimated from "react-select/animated";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleInfo, faPlusCircle, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FormControlLabel, Switch, TextField } from "@mui/material";
import { BootstrapTooltip } from "../../components/bootstrapTooltip/bootstrapTooltip";
import Button from "../../components/button/button";
import { Radio } from "../../components/radio/radio";
import Input from "../../components/input/input";
import { useConfigStore } from "../../contexts/config/configConext";
import { useCrawlerStore } from "../../contexts/crawler/crawlerContext";
import ConfigModal from "./configModal/configModal";
import { ButtonsContainer, InputsContainer, SelectContainer, SelectLabel, ConfigContainer, Icon, Divider, OptionsContainer, HomeContainer } from "./style";

interface TermOption {
    label: string;
    value: string;
}

type UploadType = "URL" | "PDF";
type UrlListType = "terms" | "seeds";

const animatedComponents = makeAnimated();

const contentInfo = "Entende-se por termos de conteúdo o assunto ou tópico a ser pesquisado.";
const genreInfo = "Entende-se por termos de gênero o tipo, categoria ou estilo de texto do tópico a ser pesquisado. Ex.: artigo, resumo, apresentação, etc.";
const createTermsInfo = "A partir do conteúdo de páginas web ou arquivos pdf especificados, novos termos de gênero e conteúdo serão criados e aparecerão nas listas acima, como uma opção para seleção.";
const seedUrlsInfo = "Possibilita a inserção de páginas semente para o início do processo de coleta.";
const similarityInfo = "Possibilita especificar o limite de similaridade, desconsiderando o processo automático para o cálculo do mesmo. O valor deve estar compreendido entre 0 e 1.";

const toTermOption = (term: string): TermOption => ({ label: term, value: term });

export default function Home() {
    const { config: { crawler, newTerms }, actions: { postConfigureTerms } } = useConfigStore();
    const { actions: { postSendConfigAndTerms } } = useCrawlerStore();

    const navigate = useNavigate();

    const [createTerms, setCreateTerms] = useState(false);
    const [insertSeedUrls, setInsertSeedUrls] = useState(false);
    const [insertCustomSimilarity, setInsertCustomSimilarity] = useState(false);

    const [uploadType, setUploadType] = useState<UploadType>("URL");
    const [termUrls, setTermUrls] = useState<string[]>([]);
    const [newTermUrl, setNewTermUrl] = useState("");
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const [customSimilarity, setCustomSimilarity] = useState<string | number>(0);

    const [seedUrls, setSeedUrls] = useState<string[]>([]);
    const [newSeedUrl, setNewSeedUrl] = useState("");

    const [contentOptions, setContentOptions] = useState<TermOption[]>([]);
    const [genreOptions, setGenreOptions] = useState<TermOption[]>([]);

    const [contentValue, setContentValue] = useState<MultiValue<TermOption>>([]);
    const [genreValue, setGenreValue] = useState<MultiValue<TermOption>>([]);

    const [showConfigModal, setShowConfigModal] = useState(false);

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>, type: UrlListType) => {
        if (event.key !== "Enter") return;

        addUrl(type);
    };

    const addUrl = (type: UrlListType) => {
        if (type === "terms") {
            if (!newTermUrl) return;
            setTermUrls([...termUrls, newTermUrl]);
            setNewTermUrl("");
        } else {
            if (!newSeedUrl) return;
            setSeedUrls([...seedUrls, newSeedUrl]);
            setNewSeedUrl("");
        }
    };

    const removeFields = (index: number) => {
        if (uploadType === "URL") {
            setTermUrls(termUrls.filter((_, i) => i !== index));
        } else {
            setSelectedFiles(selectedFiles.filter((_, i) => i !== index));
        }
    };

    const removeSeedUrl = (index: number) => {
        setSeedUrls(seedUrls.filter((_, i) => i !== index));
    };

    const handleSelectFiles = (event: ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(event.target.files ?? []);
        event.target.value = "";

        setSelectedFiles(files);
    };

    const clearForm = () => {
        setTermUrls([]);
        setSelectedFiles([]);
    };

    const handleSubmit = async () => {
        const formData = new FormData();
        formData.append("method", uploadType);

        if (uploadType === "URL") {
            formData.append("urls", termUrls.join(","));
        } else {
            selectedFiles.forEach((file) => {
                formData.append("pdfs", file);
            });
        }

        await postConfigureTerms(formData);
    };

    const handleSubmitTerms = async () => {
        const similarity = parseFloat(String(customSimilarity));

        await postSendConfigAndTerms({
            content: contentValue.map((content) => content.value),
            genre: genreValue.map((genre) => genre.value),
            config: crawler,
            seedUrls: insertSeedUrls ? seedUrls : [],
            customSimilarity: insertCustomSimilarity && !isNaN(similarity) ? similarity : 0,
        });
        navigate("/collections");
    };

    useEffect(() => {
        if (newTerms.genero.length > 0 || newTerms.conteudo.length > 0) {
            clearForm();
            setGenreOptions(newTerms.genero.map(toTermOption));
            setContentOptions(newTerms.conteudo.map(toTermOption));
        }
    }, [newTerms]);

    useEffect(() => {
        if (!createTerms) {
            clearForm();
            setGenreOptions([]);
            setContentOptions([]);
        }
    }, [createTerms]);

    return (
        <HomeContainer>
            <img src="/assets/images/logo_min.png" alt="logo" />
            <h1 className="title">Yucca</h1>
            <InputsContainer>
                <SelectContainer>
                    <SelectLabel>
                        <label>Especificar termos de gênero</label>
                        <BootstrapTooltip title={genreInfo} placement="top" arrow>
                            <FontAwesomeIcon icon={faCircleInfo} />
                        </BootstrapTooltip>
                    </SelectLabel>
                    <Creatable<TermOption, true>
                        options={genreOptions}
                        isMulti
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
                    <Creatable<TermOption, true>
                        options={contentOptions}
                        isMulti
                        closeMenuOnSelect={false}
                        components={animatedComponents}
                        value={contentValue}
                        onChange={setContentValue}
                        placeholder="Digite ou selecione um novo termo"
                    />
                </SelectContainer>
            </InputsContainer>
            <OptionsContainer>
                <InputsContainer style={createTerms ? { marginBottom: "0" } : {}}>
                    <SelectLabel style={{ marginBottom: "0" }}>
                        <FormControlLabel control={<Switch checked={createTerms} />} label="Gerar os termos de forma semiautomática" onChange={() => setCreateTerms(!createTerms)} style={{ marginRight: "0" }} />
                        <BootstrapTooltip title={createTermsInfo} placement="top" arrow>
                            <FontAwesomeIcon icon={faCircleInfo} />
                        </BootstrapTooltip>
                    </SelectLabel>
                </InputsContainer>
                {createTerms &&
                    <InputsContainer>
                        <ConfigContainer>
                            <div className="info">
                                <span className="info-title">Tipo de entrada: </span>
                                <p>*Máximo sugerido: 10 URLs / PDFs</p>
                            </div>
                            <div className="radio-group">
                                <Radio label="URL" value="URL" name="radio-options" onChange={() => setUploadType("URL")} checked={uploadType === "URL"} />
                                <Radio label="PDF" value="PDF" name="radio-options" onChange={() => setUploadType("PDF")} checked={uploadType === "PDF"} />
                            </div>
                            {uploadType === "URL" &&
                                <div className="inputs-group">
                                    <ul>
                                        {termUrls.map((url, index) => {
                                            const formattedUrl = url.startsWith("http") ? url : `http://${url}`;
                                            return (
                                                <li key={index}>
                                                    <a href={formattedUrl} rel="noopener noreferrer" target="_blank" title={url}>{url}</a>
                                                    <span title="Remover">
                                                        <FontAwesomeIcon icon={faXmark} onClick={() => removeFields(index)} />
                                                    </span>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                    <div className="url-input">
                                        <TextField
                                            id="terms_urls_input"
                                            placeholder="Insira uma URL"
                                            variant="standard"
                                            value={newTermUrl}
                                            onChange={(e) => setNewTermUrl(e.target.value)}
                                            onKeyDown={(e) => handleKeyDown(e, "terms")}
                                        />
                                        <Icon>
                                            <FontAwesomeIcon icon={faPlusCircle} onClick={() => addUrl("terms")} />
                                        </Icon>
                                    </div>
                                </div>
                            }
                            {uploadType === "PDF" &&
                                <div className="inputs-group">
                                    <ul>
                                        {selectedFiles.map((file, index) => (
                                            <li key={index}>
                                                <p title={file.name}>{file.name}</p>
                                                <span title="Remover">
                                                    <FontAwesomeIcon icon={faXmark} onClick={() => removeFields(index)} />
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="upload-input">
                                        <label className="select-file" htmlFor="arquivo">Selecionar arquivos</label>
                                        <input
                                            type="file"
                                            id="arquivo"
                                            accept="application/pdf"
                                            onChange={handleSelectFiles}
                                            multiple
                                            hidden
                                        />
                                    </div>
                                </div>
                            }
                            <Divider />
                            <div className="buttons-group">
                                <Button
                                    text="Limpar"
                                    onClick={clearForm}
                                />
                                <Button
                                    text="Enviar"
                                    disabled={uploadType === "URL" ? termUrls.length === 0 : selectedFiles.length === 0}
                                    onClick={handleSubmit}
                                />
                            </div>
                        </ConfigContainer>
                    </InputsContainer>
                }
                <InputsContainer style={insertSeedUrls ? { marginBottom: "0" } : {}}>
                    <SelectLabel style={{ marginBottom: "0" }}>
                        <FormControlLabel control={<Switch checked={insertSeedUrls} />} label="Especificar páginas semente" onChange={() => setInsertSeedUrls(!insertSeedUrls)} style={{ marginRight: "0" }} />
                        <BootstrapTooltip title={seedUrlsInfo} placement="top" arrow>
                            <FontAwesomeIcon icon={faCircleInfo} />
                        </BootstrapTooltip>
                    </SelectLabel>
                </InputsContainer>
                {insertSeedUrls &&
                    <InputsContainer>
                        <ConfigContainer>
                            <div className="info">
                                <span className="info-title">Páginas sementes: </span>
                            </div>
                            <div className="inputs-group">
                                <ul>
                                    {seedUrls.map((url, index) => {
                                        const formattedUrl = url.startsWith("http") ? url : `http://${url}`;
                                        return (
                                            <li key={index}>
                                                <a href={formattedUrl} rel="noopener noreferrer" target="_blank" title={url}>{url}</a>
                                                <span title="Remover">
                                                    <FontAwesomeIcon icon={faXmark} onClick={() => removeSeedUrl(index)} />
                                                </span>
                                            </li>
                                        );
                                    })}
                                </ul>
                                <div className="url-input">
                                    <TextField
                                        id="seeds_urls_input"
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
                            <div className="buttons-group">
                                <Button
                                    text="Limpar"
                                    onClick={() => setSeedUrls([])}
                                />
                            </div>
                        </ConfigContainer>
                    </InputsContainer>
                }
                <InputsContainer style={insertCustomSimilarity ? { marginBottom: "0" } : {}}>
                    <SelectLabel style={{ marginBottom: "0" }}>
                        <FormControlLabel control={<Switch checked={insertCustomSimilarity} />} label="Especificar limite de similaridade" onChange={() => setInsertCustomSimilarity(!insertCustomSimilarity)} style={{ marginRight: "0" }} />
                        <BootstrapTooltip title={similarityInfo} placement="top" arrow>
                            <FontAwesomeIcon icon={faCircleInfo} />
                        </BootstrapTooltip>
                    </SelectLabel>
                </InputsContainer>
                {insertCustomSimilarity &&
                    <InputsContainer>
                        <ConfigContainer>
                            <div className="info">
                                <span className="info-title">Limite de similaridade: </span>
                            </div>
                            <div className="inputs-group">
                                <Input
                                    value={customSimilarity}
                                    setValue={setCustomSimilarity}
                                    type="number"
                                    step="0.1"
                                    min="0"
                                    max="1"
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
    );
}
