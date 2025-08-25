import React from 'react'
import InputComponent from './InputComponent'
import {Button} from './Button'

export const Signup = () => {
  return (
    <div className='h-screen w-screen flex justify-center items-center bg-gray-200'>
        <div className='bg-white rounded border min-w-48 flex flex-col m-2 items-center'>
          <div className='m-2'>
          <div className='m-2'>
            <InputComponent text='Username' />
            </div>
            <div className='m-2'>
            <InputComponent text='Password' />
           </div>
          </div>
           <div className='my-4 rounded'>
            <Button variant='primary' label='Sign Up' size='md'  />
           </div> 
        </div>
    </div>
  )
}

