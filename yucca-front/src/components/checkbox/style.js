import styled from "styled-components";
import theme from "../../styles/theme";

export const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;

  .checkbox {
    width: 0;
    height: 0;
    position: relative;
    cursor: pointer;
    -moz-appearance:initial;

    &::after {
      content: "";
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: ${theme.colors.neutral_based};
      box-shadow: inset 0px 0px 0px ${theme.borderWidth.hairline} ${theme.colors.neutral_medium};
      width: 1.125rem;
      height: 1.125rem;
      border-radius: ${theme.borderRadius.mn};
      position: absolute;
      top: -0.6rem;
      left: 0;
      transition: background-color 0.15s ease-in-out;
    }
    &:checked::after {
      color: ${theme.colors.neutral_based};
      font-size: ${theme.fontSize.xxxs};
      box-shadow: inset 0px 0px 0px ${theme.borderWidth.thin} ${theme.colors.brand_primary_medium};
      background-image: url(${process.env.PUBLIC_URL + '/assets/icons/check2.svg'});
      background-size: 80% 80%;
      background-repeat: no-repeat;
      background-position: center;
      background-color: ${theme.colors.brand_primary_medium};
    }
    &:disabled:checked {
      &::after {
        background-color: ${theme.colors.status_disabled};
        box-shadow: inset 0px 0px 0px ${theme.borderWidth.thin} ${theme.colors.status_disabled};
      }
      & + .label {
        color: ${theme.colors.neutral_medium};
      }
    }

    &:hover:not(:disabled):after {
      box-shadow: inset 0px 0px 0px ${theme.borderWidth.hairline} ${theme.colors.brand_primary_medium};
    }
    &:checked:hover:not(:disabled)::after {
      box-shadow: inset 0px 0px 0px ${theme.borderWidth.hairline} ${theme.colors.brand_primary_dark};
      background-color: ${theme.colors.brand_primary_dark};
    }

    &:checked + .label {
      color: ${theme.colors.neutral_dark};
      font-weight: ${theme.fontWeight.medium};
    }

    &:disabled, &:disabled + .label {
      cursor: default
    }
  }

  .label {
    flex-grow: 2;
    display: grid;
    grid-template-columns: repeat(${props => props.cols}, 1fr);
    font-size: ${theme.fontSize.xxs};
    font-weight: ${theme.fontWeight.light};
    line-height: ${theme.lineHeight.medium};
    color: ${theme.colors.neutral_medium};
    margin-left: calc(0.5rem + ${theme.spacing.stack_xxxs});
    cursor: pointer;
  }
`;