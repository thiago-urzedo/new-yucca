import styled from "styled-components";
import theme from "../../styles/theme";

export const HomeContainer = styled.div`
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 4rem;

    .title {
        margin-bottom: 3rem;
    }
`;

export const InputsContainer = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 3rem;

    .MuiSwitch-switchBase ~ .MuiSwitch-track {
        background-color: ${theme.colors.status_disabled};
        opacity: unset;
    }

    .MuiSwitch-switchBase.Mui-checked {
        color: ${theme.colors.brand_primary_medium};
    }

    .MuiSwitch-switchBase.Mui-checked ~ .MuiSwitch-track {
        background-color: ${theme.colors.brand_primary_light};
    }

    .MuiFormControlLabel-label {
        font-weight: ${theme.fontWeight.bold}
    }
`;

export const ConfigContainer = styled.div`
    width: 25rem;
    padding: 1rem;
    border: ${theme.borderWidth.thinner} solid ${theme.colors.brand_primary_darkest};
    border-radius: ${theme.borderRadius.sm};
    background-color: ${props => props.disabled ? theme.colors.status_disabled : theme.colors.neutral_lightest};

    .info {
        display: flex;
        justify-content: space-between;
        margin-bottom: 1rem;

        & > p {
            font-size: ${theme.fontSize.xxxs}
        }
    }

    .info-title {
        font-weight: ${theme.fontWeight.medium}
    }

    .error {
        margin-bottom: 1rem;
    }

    .radio-group {
        display: flex;
        gap: 1.25rem;
        margin-top: 0.25rem;
    }

    .inputs-group {

        .MuiTextField-root {
            width: 100%;
        }

        .MuiInput-underline:after{
            border-bottom: 2px solid ${theme.colors.brand_primary_medium};
        }

        & > ul {
            list-style-type: none;
            margin-top: 1rem;
            margin-bottom: 1rem;

            & > li {
                display: flex;
                justify-content: space-between;
            }

            & > li:not(:last-child) { 
                margin-bottom: 0.5rem;  
            }

            & > li > a {
                max-width: 90%;
                display: block;
                text-overflow: ellipsis;
                overflow: hidden;
                white-space: nowrap;
            }

            & > li > p {
                max-width: 90%;
                display: block;
                text-overflow: ellipsis;
                overflow: hidden;
                white-space: nowrap;
            }

            & > li > span {
                color: ${theme.colors.red.medium};
                cursor: pointer;
            }

            & > li > span:hover {
                color: ${theme.colors.red.dark};
                cursor: pointer;
            }
        }

        .url-input {
            display: flex;
            align-items: center;
            gap: 1rem;

            & > span {
                color: ${theme.colors.brandPrimary};
                cursor: pointer;
            }

            & > span:hover {
                color: ${theme.colors.brand_primary_dark};
            }
        }

        .upload-input {
            font-size: ${theme.fontSize.xxxs};
            font-weight: ${theme.fontWeight.medium};
            width: 192px;
            height: 40px;
            background-color: ${theme.colors.brandPrimary};
            color: ${theme.colors.neutral_based};
            border: none;  
            box-shadow: none;  
            border-radius: ${theme.borderRadius.mn};
            margin-top: 1rem;

            &:hover {
                background-color: ${theme.colors.brand_primary_dark};  
                border: none;  
                box-shadow: none;  
            }

            &:focus {
                border: 2px solid ${theme.colors.brand_primary_darkest};    
                box-shadow: none;  
            }

            input[type="file"] {
                display: none;
            }

            .select-file {
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 0.25rem;
                width: 100%;
                height: 100%;
                cursor: pointer;
            }
        }
    }

    .buttons-group {
        margin-top: 1rem;
        display: flex;
        gap: 0.5rem;
    }
`;

export const Icon = styled.div`
    color: ${props => props.disabled ? theme.colors.disabled : theme.colors.brandPrimary};
    cursor: ${props => !props.disabled ? 'pointer' : 'arrow'};
    
    & > svg {
        width: 1.125rem;
        height: 1.125rem;
    }

    &:hover {
        ${props => !props.disabled ? `color: ${theme.colors.brand_primary_dark};` : ''}
    }
`;

export const ButtonsContainer = styled.div`
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
`;

export const SelectContainer = styled.div`
    width: 25rem;
`;

export const SelectLabel = styled.div`
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 0.5rem;
    
    label {
        font-size: ${theme.fontSize.md};
        font-weight: ${theme.fontWeight.bold};
    }

    svg {
        color: ${theme.colors.brandPrimary};
        cursor: pointer;
    }
`;

export const Divider = styled.div`
    width: 100%;
    height: 0.0625rem;
    margin-top: 2rem;
    background: ${theme.colors.neutral_ligth};
`
export const OptionsContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
    margin-top: 1rem;
    margin-bottom: 1rem;
`