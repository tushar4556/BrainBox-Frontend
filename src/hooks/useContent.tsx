import { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../Config";


export function useContent() {
    const [content, setContent] = useState([]);

    useEffect(() => {
        axios.get(`${BACKEND_URL}/api/v1/content`,{
            headers: {
                Authorization: `${localStorage.getItem("jwt")}`,
            },
        }).then((response) => {
            setContent(response.data.content);
        })
    })
    return content;
}

export function useTwitterContent() {
    const [tweets, setTweets] = useState([]);

    useEffect(() => {
        axios.get(`${BACKEND_URL}/api/v1/tweets`,{
            headers: {
                Authorization: `${localStorage.getItem("jwt")}`,
            },
        }).then((response) => {
            setTweets(response.data.content);
        })
    })
    return tweets;
}

export function useYoutubeContent() {
    const [yVideos, setYVideos] = useState([]);

    useEffect(() => {
        axios.get(`${BACKEND_URL}/api/v1/youtube`,{
            headers: {
                Authorization: `${localStorage.getItem("jwt")}`,
            },
        }).then((response) => {
            setYVideos(response.data.content);
        })
    })

    return yVideos;
}