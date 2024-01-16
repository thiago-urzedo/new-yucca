import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose } from "@fortawesome/free-solid-svg-icons";
import { Container } from "./style";

export function Alert({
  variant,
  size = "medium",
  noClose = false,
  titleText,
  buttonText,
  buttonAction,
  children,
  setOpen,
  open,
  width,
}) {
  return (
    <>
      {open && (
        <Container
          variant={variant ? variant : "success"}
          size={size}
          width={width}>
          
          {!!titleText && <p>{titleText}</p>}
          {!noClose && (
            <i onClick={() => setOpen(false)}>
              <FontAwesomeIcon icon={faClose} />
            </i>
          )}
          <div>
            <span>{children}</span>
            {!!buttonText && !!buttonAction && <button onClick={buttonAction}>{buttonText}</button>}
          </div>
        </Container>
      )}
    </>
  );
}
