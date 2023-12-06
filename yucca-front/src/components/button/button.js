import { faCircleInfo } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { StyledButton } from "./style";


export default function Button({text, icon = '', variant = 'primary'}) {
    return (
        <StyledButton>
            {text}
            {
                !!icon && <FontAwesomeIcon icon={icon} />
            }
        </StyledButton>
    )
}