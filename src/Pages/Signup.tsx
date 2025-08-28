import React from 'react'
import InputComponent from '../components/InputComponent'
import { Button } from '../components/Button'
import { BACKEND_URL } from '../Config';
import axios from 'axios';
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export const Signup = () => {

  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

    const  SignUnHandler = async () => {
    const username =  usernameRef.current?.value;
    const password = passwordRef.current?.value;

    try {
      const response = await axios.post(`${BACKEND_URL}/api/v1/signup`, {
        username,
        password
      });

      if (response.status === 201) {
        alert("User created successfully");
      }

      navigate("/signin");
    } catch (error) {
      alert("User already exists");
      navigate("/signin");
    }
  }
  return (
    <div className="h-screen w-screen flex justify-center items-center bg-gray-100">
      {/* Card */}
      <div className="bg-white rounded-2xl shadow-lg border w-full max-w-sm p-8 flex flex-col items-center justify-center  ">
        
        {/* Heading */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Create Account</h2>

        {/* Inputs */}
        <div className="w-full space-y-4 flex flex-col items-center">
          <InputComponent ref={usernameRef} text="Username" />
         
          <InputComponent ref= {passwordRef} text="Password" />
        </div>

        {/* Button */}
        <div className="w-58 h-12 mt-6 flex justify-center ">
          <Button onClick={SignUnHandler} variant="danger" label="Sign Up" size='full' />
        </div>

 
       

 
      </div>
    </div>
  )
}
