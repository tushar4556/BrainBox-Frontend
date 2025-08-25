import React from 'react'


interface InputVariant {
    text: string
    onChange?: () => void
    
}

const InputComponent = (props: InputVariant) => {
  return (
    <input type="text" className='rounded border border-gray-200 p-2 shadow' onChange={props.onChange} placeholder={props.text} />
  )
}

export default InputComponent