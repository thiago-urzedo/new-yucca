import Creatable from 'react-select/creatable';
import makeAnimated from 'react-select/animated';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleInfo } from '@fortawesome/free-solid-svg-icons'
import { ButtonsContainer, InputsContainer, SelectContainer, SelectLabel } from "../home/style";
import { HomeContainer } from "./style";
import { BootstrapTooltip } from '../../components/bootstrapTooltip/bootstrapTooltip';
import Button from '../../components/button/button';

export default function Home2() {
    const animatedComponents = makeAnimated();

    const contentInfo = "Entende-se por termos de conteúdo o assunto ou tópico a ser pesquisado.";
    const genreInfo = "Entende-se por termos de gênero o tipo, categoria ou estilo de texto do tópico a ser pesquisado. Ex.: artigo, resumo, apresentação, etc.";

    const contentOptions = [
        { value: 'global_warming', label: 'Aquecimento Global' },
        { value: 'covid19', label: 'COVID-19' },
        { value: 'carrot_cake_recipe', label: 'Receita de bolo de cenoura' }
    ]

    const genreOptions = [
        { value: 'presentation', label: 'Apresentação' },
        { value: 'article', label: 'Artigo' },
        { value: 'summary', label: 'Resumo' }
    ]

    return (
        <HomeContainer>
            <img src="/assets/images/logo_min.png" alt="image"/>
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
                        placeholder="Digite ou selecione um novo termo"
                    />
                </SelectContainer>
            </InputsContainer>
            <ButtonsContainer>
                <Button text={"Configurar coleta"}/>
                <Button text={"Iniciar coleta"} />
            </ButtonsContainer>
        </HomeContainer>
    )
}