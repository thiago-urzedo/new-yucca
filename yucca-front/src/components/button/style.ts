import styled, { css } from "styled-components";
import theme from "../../styles/theme";

const baseStyle = css`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.25rem;
  font-size: ${theme.fontSize.xxxs};
  font-weight: ${theme.fontWeight.medium};
  width: 192px;
  height: 40px;
  border-radius: ${theme.borderRadius.mn};
  cursor: pointer;
`;

export const StyledButton = styled.button`
  ${baseStyle}
  background-color: ${theme.colors.brandPrimary};
  color: ${theme.colors.neutral_based};
  border: none;
  box-shadow: none;

  &:hover {
    ${({ disabled }) => !disabled && css`
      background-color: ${theme.colors.brand_primary_dark};
      border: none;
      box-shadow: none;
    `}
  }
  &:focus {
    border: 2px solid ${theme.colors.brand_primary_darkest};
    box-shadow: none;
  }
  ${({ disabled }) => disabled && css`
    background-color: ${theme.colors.disabled};
    cursor: not-allowed;
    color: ${theme.colors.neutral_medium};
  `}
`;

export const StyledButtonSecondary = styled.button`
  ${baseStyle}
  background-color: transparent;
  color: ${theme.colors.brand_primary_medium};
  border: 0.8px solid ${theme.colors.brand_primary_medium};

  &:hover {
    background-color: ${theme.colors.neutralLight};
  }
  &:focus {
    background-color: ${theme.colors.neutral_medium};
    border: 2px solid ${theme.colors.brand_primary_dark};
  }
  ${({ disabled }) => disabled && css`
    background-color: transparent;
    cursor: not-allowed;
    color: ${theme.colors.neutral_medium};
    border: 0.8px solid ${theme.colors.disabled};
  `}
`;
