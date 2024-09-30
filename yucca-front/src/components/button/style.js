import styled, { FlattenSimpleInterpolation, css, keyframes } from "styled-components";
import theme from "../../styles/theme";

const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const sizeStyles = {
    large: `
      font-size: ${theme.fontSize.xxs};
      font-weight: ${theme.fontWeight.bold};
      width: 240px;
      height: 40px;
    `,
    medium: `
      font-size: ${theme.fontSize.xxxs};
      font-weight: ${theme.fontWeight.medium};
      width: 192px;
      height: 40px;
  
    `,
    small: `
      font-size: ${theme.fontSize.micro};
      font-weight: ${theme.fontWeight.medium};
      width: 96px;
      height: 32px;
    `,
};

const buttonTypeStyles = {
  primary: (props) => css`
    background-color: ${theme.colors.brandPrimary};
    color: ${theme.colors.neutral_based};
    border: none;  
    box-shadow: none;  
    border-radius: ${theme.borderRadius.mn};
    cursor: pointer;
    &:hover {
      ${!props.disabled && `
        background-color: ${theme.colors.brand_primary_dark};  
        border: none;  
        box-shadow: none;  
      `} 
    }
    &:focus {
      border: 2px solid ${theme.colors.brand_primary_darkest};    
      box-shadow: none;  
    }
    ${props.disabled && `
      background-color: ${theme.colors.disabled}; 
      cursor: not-allowed;
      color: ${theme.colors.neutral_medium};
    `}
    ${props.loading && css`
        cursor: progress;
        &:before {
            font-family: 'Roboto';  
            font-weight: 900;
            font-size: 14px;
            color: var(--brand-medium-primary, #0372FF);
            text-align: center;
            position: absolute;
            left: 10%; 
            top: 35%;
            transform: translateY(-50%);
            animation: ${rotate} 2s linear infinite;
        }
        `}

  `,
  secondary: (props) => css`
    background-color: transparent; 
    color: ${theme.colors.brand_primary_medium};
    border-radius: ${theme.borderRadius.mn};
    border: 0.8px solid ${theme.colors.brand_primary_medium};
    cursor: pointer;
    &:hover {
      background-color: ${theme.colors.neutralLight};  
    }
    &:focus {
      background-color: ${theme.colors.neutral_medium}; 
      border: 2px solid ${theme.colors.brand_primary_dark}; 
    }
    ${props.disabled && css`
      background-color: transparent; 
      cursor: not-allowed;
      color: ${theme.colors.neutral_medium};
      border: 0.8px solid ${theme.colors.disabled};
    `}
    ${props.loading && css`
      cursor: progress;
      &:before { 
        font-family: 'Roboto';  
        font-weight: 900;
        font-size: 14px;
        color: var(--brand-medium-primary, #0372FF);
        text-align: center;
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        animation: ${rotate} 2s linear infinite;
      }
    `}
  `,
  ghost: (props) => css`
    background-color: ${theme.colors.disabled};
    color: ${theme.colors.brand_primary_medium};
    border-radius: ${theme.borderRadius.mn};
    border: none;  
    box-shadow: none;  
    border-color: ${theme.colors.disabled};
    cursor: pointer;
    &:hover {
      background-color: ${theme.colors.brandLightest};  
    }
    &:focus {
      background-color: ${theme.colors.brand_primary_lightest}; 
      border: 2px solid ${theme.colors.brand_primary_darkest}; 
    }
    ${props.disabled && css`
      background-color: transparent; 
      cursor: not-allowed;
      color: ${theme.colors.neutral_medium};
      border: 0.8px solid transparent;
    `}
    ${props.loading && css`
      cursor: progress;
      &:before { 
        font-family: 'Roboto';  
        font-weight: 900;
        font-size: 14px;
        color: var(--brand-medium-primary, #0372FF);
        text-align: center;
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        animation: ${rotate} 2s linear infinite;
      }
    `}
  `,
};

export const StyledButton = styled.button`    
    
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.25rem;

    ${(props) => sizeStyles.medium};
    ${(props) => buttonTypeStyles.primary};
`;

export const StyledButtonSecondary = styled.button`    
    
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.25rem;

    ${(props) => sizeStyles.medium};
    ${(props) => buttonTypeStyles.secondary};
`;

export const StyledButtonGhost = styled.button`    
    
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.25rem;

    ${(props) => sizeStyles.medium};
    ${(props) => buttonTypeStyles.ghost};
`;