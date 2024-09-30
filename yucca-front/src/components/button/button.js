import { faCircleInfo } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { StyledButton, StyledButtonGhost, StyledButtonSecondary } from "./style";


export default function Button({text, icon = '', variant = 'primary', onClick, ...rest}) {
    return (
        variant === "secondary" ?
        <StyledButtonSecondary onClick={onClick} {...rest}>
            {text}
            {
                !!icon && <FontAwesomeIcon icon={icon} />
            }
        </StyledButtonSecondary>
        : variant === "ghost" ?
        <StyledButtonGhost onClick={onClick} {...rest}>
            {text}
            {
                !!icon && <FontAwesomeIcon icon={icon} />
            }
        </StyledButtonGhost>
        :
        <StyledButton onClick={onClick} {...rest}>
            {text}
            {
                !!icon && <FontAwesomeIcon icon={icon} />
            }
        </StyledButton>
    )
}