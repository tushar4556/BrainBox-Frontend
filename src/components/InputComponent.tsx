import React from 'react'


interface InputVariant {
    text: string
    ref?: any
}

const InputComponent = (props: InputVariant) => {
  return (
    <input type="text" className='rounded border border-gray-200 p-2 shadow' ref={props.ref} placeholder={props.text} />
  )
}

export default InputComponent