import { ButtonHTMLAttributes } from "react";
import { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { StyledButton, StyledButtonSecondary } from "./style";

type ButtonVariant = "primary" | "secondary";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    text: string;
    icon?: IconDefinition;
    variant?: ButtonVariant;
}

const styledButtons = {
    primary: StyledButton,
    secondary: StyledButtonSecondary,
};

export default function Button({ text, icon, variant = "primary", ...rest }: ButtonProps) {
    const Component = styledButtons[variant];

    return (
        <Component {...rest}>
            {text}
            {!!icon && <FontAwesomeIcon icon={icon} />}
        </Component>
    );
}
