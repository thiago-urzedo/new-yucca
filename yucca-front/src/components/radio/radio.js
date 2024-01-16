import React from 'react'
import { RadioContainer } from './style';

export const Radio = React.forwardRef(( { label, ...rest }, fowardRef ) => {
  return (
    <RadioContainer>
      <input 
        type="radio" 
        className='radio'
        {...rest}
        ref={fowardRef}
      />
      <span className='label'>{label}</span>
    </RadioContainer>
  ) 
})