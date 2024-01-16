import styled from "styled-components";
import theme from "../../styles/theme";

const variants = {
  success: {
    backgroundColor: `${theme.colors.green.lightest}`,
    color: `${theme.colors.green.darkest}`,
    borderColor: `${theme.colors.green.darkest}`,
  },
  information: {
    backgroundColor: `${theme.colors.blue.lightest}`,
    color: `${theme.colors.blue.darkest}`,
    borderColor: `${theme.colors.blue.darkest}`,
  },
  warning: {
    backgroundColor: `${theme.colors.orange.lightest}`,
    color: `${theme.colors.orange.darkest}`,
    borderColor: `${theme.colors.orange.darkest}`,
  },
  danger: {
    backgroundColor: `${theme.colors.red.lightest}`,
    color: `${theme.colors.red.darkest}`,
    borderColor: `${theme.colors.red.darkest}`,
  },
};

export const Container = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  width: 100%;
  
  border-radius: ${theme.borderRadius.sm};
  padding: ${theme.spacing.squish_xs};
  font-size: ${theme.fontSize.xxxs};
  line-height: ${theme.lineHeight.small};
  border-width: ${theme.borderWidth.thinner};
  border-style: solid;

  ${(props) => {
    return `
        background-color: ${variants[props.variant].backgroundColor};
        color: ${variants[props.variant].color};
        border-color: ${variants[props.variant].borderColor};
        `;
  }}

  div {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
  }

  p {
    font-weight: ${theme.fontWeight.bold};
  }

  span {
    font-weight: ${theme.fontWeight.regular};
  }

  i {
    position: absolute;
    top: 1rem;
    right: 1.5rem;
    font-size: ${theme.fontSize.xxs};
    font-weight: ${theme.fontWeight.bold};
    cursor: pointer;
  }

  button {
    outline: none;
    border: none;
    background: transparent;
    cursor: pointer;
    padding: 0 1rem;
    margin: 0 1rem;
    align-self: center;
    font-size: ${theme.fontSize.xxxs};
    font-weight: ${theme.fontWeight.bold};
    color: ${(props) => variants[props.variant].color};
  }
`;
