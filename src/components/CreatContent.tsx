import React from "react";
import { CrossIcon } from "../assets/CrossIcon";
import InputComponent from "./InputComponent";
import { Button } from "./Button";

export const CreatContent = ({ open , onClose }) => {
  return (
    <div>
      {open && (
        <div className="w-screen h-screen fixed top-0 left-0 bg-gray-500/80  flex justify-center ">
          <div className="flex flex-col justify-center gap-2 ">
            <span className="bg-white rounded p-4 shadow-lg  " >
                <div onClick={onClose} className="flex justify-end mt-0 mb-2 text-gray-400 cursor-pointer">
                    <CrossIcon size="lg"  />
                </div>
                <div className="flex flex-col justify-center gap-2">
                   <InputComponent text="Title" onChange={() => {}}/>
                   <InputComponent text="Link" onChange={() => {}}/>
                </div>
                <div className="flex justify-center mt-4 ">
                <Button variant="primary" label="Submit" size="md"/>
                </div>
                

            </span>
          </div>
          
        </div>
      )}
    </div>
  );
};
