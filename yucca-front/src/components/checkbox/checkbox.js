import React from "react";
import { CheckboxContainer } from "./style";
import { genSlug } from "../../utils/utils";

export const Checkbox = React.forwardRef(( { label, ...rest }, fowardRef ) => {

    const labelHandle = Array.isArray(label) ? JSON.stringify(label.map(genSlug)) : genSlug(label)

    return (
      <CheckboxContainer cols={Array.isArray(label) ? label.length : 1}>
        <input ref={fowardRef} type="checkbox" id={labelHandle} className="checkbox" {...rest}  />
        <label className="label" htmlFor={labelHandle}>
          {Array.isArray(label) ? label.map((item, index) => <div key={index}>{item}</div>) : label}
        </label>
      </CheckboxContainer>
    )
})
