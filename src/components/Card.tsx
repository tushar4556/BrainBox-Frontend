import React from "react";
import ShareIcon from "../assets/ShareIcon";
import PlusIcon from "../assets/PlusIcon";
import { TwitterTweetEmbed } from "react-twitter-embed";

interface CardProps {
  title: string;
  type: "x" | "youtube" | "github";
  link: string;
  twitterId?: string
}

const Card = (props: CardProps) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-300 p-4 shadow-md max-w-70 max-h-100">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <ShareIcon size="md" />
         {props.title}
        </div>
        <div className="flex">
          <div className="text-gray-400">
            <a href={props.link} target="_blank">
            <ShareIcon size="md" />
            </a>
          </div>
          <div className="text-gray-400">
            <ShareIcon size="md" />
          </div>
        </div>
      </div>
      <div className="pt-6">
        
        {props.type == "youtube" && <iframe
          className="w-full"
          src="https://www.youtube.com/embed/tYKrORILFOg?si=oAGb0x7XNXe7ASYb"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>}
        
        {props.type === "x" && props.twitterId && (
        <div className=" w-full max-w-full max-h-70 overflow-y-auto ">
          <TwitterTweetEmbed tweetId={props.twitterId} options={{width: "100%"}} />
        </div>
      )}

      </div>
    </div>
  );
};

export default Card;
