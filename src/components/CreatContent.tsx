import React from "react";
import { CrossIcon } from "../assets/CrossIcon";
import InputComponent from "./InputComponent";
import { Button } from "./Button";
import { useRef } from "react";
import { BACKEND_URL } from "../Config";
import axios from "axios";
import { useState } from "react";

enum ContentType {
  Youtube = "Youtube",
  Twitter = "Twitter",
}

export const CreatContent = ({ open, onClose }) => {
  const [type, setType] = useState(ContentType.Youtube);

  const titleRef = useRef<HTMLInputElement>(null);
  const linkRef = useRef<HTMLInputElement>(null);

  const AddContentHandler = async () => {
    const title = titleRef.current?.value;
    const link = linkRef.current?.value;
    try {
      const content = await axios.post(`${BACKEND_URL}/api/v1/content`, {
        title,
        link,
        type,
      },{
        headers: {
          Authorization: `${localStorage.getItem("jwt")}`,
        },
      });

      if (content.status === 201) {
        alert("Content added successfully");
        onClose();
      }
    } catch (error) {
      alert("Error adding content");
    }
  };
  return (
    <div>
      {open && (
        <div className="w-screen h-screen fixed top-0 left-0 bg-gray-500/80  flex justify-center ">
          <div className="flex flex-col justify-center gap-2 ">
            <span className="bg-white rounded p-4 shadow-lg  ">
              <div
                onClick={onClose}
                className="flex justify-end mt-0 mb-2 text-gray-400 cursor-pointer"
              >
                <CrossIcon size="lg" />
              </div>
              <div className="flex flex-col justify-center gap-2">
                <InputComponent text="Title" ref={titleRef} />
                <InputComponent text="Link" ref={linkRef} />
              </div>
              <div className="mt-4 flex flex-col items-center">
                <h1 className="text-gray-500">Type:</h1>
                <div className="flex mt-2 justify-center">
                  <Button
                    onClick={() => setType(ContentType.Youtube)}
                    variant={
                      type == ContentType.Youtube ? "danger" : "secondary"
                    }
                    label="Youtube"
                    size="md"
                  />
                  <Button
                    onClick={() => setType(ContentType.Twitter)}
                    variant={
                      type == ContentType.Twitter ? "danger" : "secondary"
                    }
                    label="Twitter"
                    size="md"
                  />
                </div>
              </div>
              <div className="flex justify-center mt-4 ">
                <Button
                  onClick={AddContentHandler}
                  variant="primary"
                  label="Submit"
                  size="md"
                />
              </div>
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
