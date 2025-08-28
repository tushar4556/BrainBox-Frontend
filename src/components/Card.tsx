import React from "react";
import ShareIcon from "../assets/ShareIcon";
import YoutubeIcon from "../assets/YoutubeIcon";
import TwitterIcon from "../assets/TwitterIcon";
import { useEffect, useState } from "react";
import { DeleteIcon } from "../assets/DeleteIcon";
import axios from "axios";
import { BACKEND_URL } from "../Config";

interface CardProps {
  title: string;
  type: "Twitter" | "Youtube" | "github";
  link: string;
}




const Card = ({
  type,
  link,
  title,
  contentId,
  onDelete,
}: {
  type: string;
  link: string;
  title: string;
  contentId?: string;
  onDelete?: (id: string) => void;
}) => {
  function getYoutubeEmbedUrl(url: string): string {
    // Handles both youtube.com and youtu.be links
    const regExp = /(?:youtube\.com\/.*v=|youtu\.be\/)([^&?/]+)/;
    const match = url.match(regExp);
    return match ? `https://www.youtube.com/embed/${match[1]}` : "";
  }
  useEffect(() => {
    //@ts-ignore
    if (window.twttr && window.twttr.widgets) {
      // Re-render tweets inside the page
      window.twttr.widgets.load();
    }
  }, [link]); // re-run when the tweet link changes

  async function CardDeleteHandler(contentId: string) {
    try {
      await axios.delete(`${BACKEND_URL}/api/v1/content`, {
        headers: {
          Authorization: `${localStorage.getItem("jwt")}`,
        },
        data: {
          contentId,
        },
      });
      alert("Content deleted successfully");
      onDelete(contentId);
    } catch (error) {
      console.log(error);
      alert("Error deleting content");
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-300 p-4 shadow-md max-w-70 max-h-100">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          {type === "Youtube" ? (
            <YoutubeIcon size="md" />
          ) : (
            <TwitterIcon size="md" />
          )}
          <p className="font-bold text-lg text-gray-800 truncate max-w-xs">
            {title}
          </p>
        </div>
        <div className="flex">
          <div className="text-gray-400">
            <a href={link} target="_blank">
              <ShareIcon size="md" />
            </a>
          </div>
          <div className="text-gray-600 ml-4 cursor-pointer">
            <DeleteIcon
              size="md"
              onClick={() => CardDeleteHandler(contentId)}
            />
          </div>
        </div>
      </div>
      <div className="pt-6">
        {type === "Youtube" && (
          <iframe
            className="w-full h-48 "
            src={getYoutubeEmbedUrl(link)}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        )}

        {type === "Twitter" && (
          <div className="h-48 w-full overflow-y-auto rounded-md border border-gray-200 p-2">
            <blockquote className="twitter-tweet ">
              <a href={link.replace("x.com", "twitter.com")}></a>
            </blockquote>
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
