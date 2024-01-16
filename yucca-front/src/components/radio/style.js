import styled from "styled-components";
import theme from "../../styles/theme";

export const RadioContainer = styled.label`
  .radio {
    width: 0;
    height: 0;
    position: relative;
    cursor: pointer;
    -moz-appearance:initial;

    &::after {
      content: '';
      background-color: ${theme.colors.neutral_based};
      box-shadow: inset 0px 0px 0px ${theme.borderWidth.hairline} ${theme.colors.neutral_medium};
      width: 1.125rem;
      height: 1.125rem;
      border-radius: ${theme.borderRadius.circular};
      position: absolute;
      top: -0.9rem;
      left: 0;
      transition: ${theme.transitions.fast};
    }

    &:disabled:checked {
      &::after {
        box-shadow: inset 0px 0px 0px 6px ${theme.colors.status_disabled};
      }
      & + .label {
        color: ${theme.colors.neutral_medium};
        /* font-weight: ${theme.fontWeight.light}; */
      }
    }

    &:checked::after {
      box-shadow: inset 0px 0px 0px 6px ${theme.colors.brand_primary_medium};
    }

    &:checked + .label {
      color: ${theme.colors.neutral_dark};
      font-weight: ${theme.fontWeight.medium}
    }

    &:disabled, &:disabled + .label {
      cursor: default
    }

    &:hover:not(:disabled)::after {
      box-shadow: inset 0px 0px 0px ${theme.borderWidth.hairline} ${theme.colors.brand_primary_dark};
    }
    &:checked:hover:not(:disabled)::after {
      box-shadow: inset 0px 0px 0px 6px ${theme.colors.brand_primary_dark};
    }
  }

  .label {
    font-size: ${theme.fontSize.xxs};
    font-weight: ${theme.fontWeight.light};
    line-height: ${theme.lineHeight.medium};
    color: ${theme.colors.neutral_medium};
    margin-left: ${theme.spacing.stack_xxs};
    cursor: pointer;
  }
`