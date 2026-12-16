import { forwardRef, InputHTMLAttributes } from "react";
import { RadioContainer } from "./style";

interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(({ label, ...rest }, forwardedRef) => {
  return (
    <RadioContainer>
      <input
        type="radio"
        className="radio"
        {...rest}
        ref={forwardedRef}
      />
      <span className="label">{label}</span>
    </RadioContainer>
  );
});
