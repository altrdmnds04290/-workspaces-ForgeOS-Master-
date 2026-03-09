import React, { useEffect, useRef } from "react";

export default function YouTubePlayer({ videoId, onReady }) {
  const playerRef = useRef(null);

  useEffect(() => {
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.body.appendChild(tag);

    window.onYouTubeIframeAPIReady = () => {
      playerRef.current = new window.YT.Player("yt-player", {
        height: "300",
        width: "500",
        videoId: videoId,
        events: {
          onReady: () => onReady && onReady(playerRef.current)
        }
      });
    };
  }, [videoId]);

  return <div id="yt-player"></div>;
}
