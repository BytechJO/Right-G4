import React, { useRef, useState, useEffect } from "react";
import page_6 from "../../../assets/imgs/pages/Class Book/Right 4 Unit 10 Stella Goes Shopping Folder/Page 82.png";
import mainSound from "../../../assets/audio/ClassBook/Grade 4/cd52pg82-conversation-adult-lady_1ZbTMbBN.mp3";
import vocSound from "../../../assets/audio/ClassBook/Grade 4/cd53pg82-instruction-adult-lady_aDKW3OzV.mp3";
import AudioWithCaption from "../../AudioWithCaption";
import audioBtn from "../../../assets/Page 01/Audio btn.svg";
import arrowBtn from "../../../assets/Page 01/Arrow.svg";
import Vocabulary from "../Vocabulary";
import CriticalThinking from "../CriticalThinking";
import pauseBtn from "../../../assets/Page 01/Right Video Button.svg";
import videoFile from "../../../assets/right grade 4/grade 4 unit 10 page 82.mp4";
import "./Unit10_Page1.css";
import { useAudio } from "../../../context/AudioContext";
const pageKeys = {
  onKeyDown: (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    event.stopPropagation();
    if (!event.repeat)
      event.currentTarget.dispatchEvent(
        new MouseEvent("click", { bubbles: true, cancelable: true }),
      );
  },
  onKeyUp: (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      event.stopPropagation();
    }
  },
};

const PAGE_ID = "unit10-page82";

const Page6 = ({ openPopup }) => {
  const audioRef = useRef(null);
  const { registerAudio, stopCurrent, activePageId } = useAudio();

  const [hoveredAreaIndex, setHoveredAreaIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeAreaIndex, setActiveAreaIndex] = useState(null);

  useEffect(() => {
    if (activePageId !== PAGE_ID && activePageId !== null) {
      if (audioRef.current) audioRef.current.pause();
      setIsPlaying(false);
      setActiveAreaIndex(null);
      setHoveredAreaIndex(null);
    }
  }, [activePageId]);

  const captions = [
    { start: 0.5, end: 2.78, text: "Page 82, Conversation." },
    {
      start: 2.78,
      end: 9.54,
      text: "Listen and read, then say. Good morning. How can I help you?",
    },
    {
      start: 9.54,
      end: 14.62,
      text: "Have you any shirts? I'd like some casual and comfortable shirts.",
    },
    {
      start: 14.62,
      end: 21.32,
      text: "Sure. I'm here to help. Let's look at this rack over here. What about these shirts?",
    },
    { start: 21.32, end: 25.18, text: "Yes. These shirts look casual." },
    {
      start: 25.18,
      end: 32.7,
      text: "Are you looking for a particular color? This shirt comes in three colors. I have yellow, blue, and green.",
    },
    { start: 32.7, end: 34.58, text: "I'll take the blue shirt." },
    {
      start: 34.58,
      end: 38.84,
      text: "Great. Have you got a particular size in mind?",
    },
    { start: 38.84, end: 40.8, text: "I'll go with a large size." },
    {
      start: 41.82,
      end: 48.12,
      text: "Wonderful. Let's go to the checkout counter to pay for your purchase. It'll be $9.",
    },
    {
      start: 48.12,
      end: 51.56,
      text: "I really love this shirt. Thanks so much for your help.",
    },
    {
      start: 52.7,
      end: 55.36,
      text: "You're very welcome. Please come again.",
    },
  ];

  const captionsV = [
    { start: 0.26, end: 3.84, text: "Page 82, unit 10, vocabulary." },
    {
      start: 3.84,
      end: 10.52,
      text: "Listen and repeat. Find the words and expressions in the conversation above.",
    },
    { start: 10.52, end: 11.76, text: "Shirts," },
    { start: 11.76, end: 12.96, text: "rack," },
    { start: 12.96, end: 14.8, text: "checkout counter," },
    { start: 14.8, end: 16.24, text: "dollars," },
    { start: 16.24, end: 17.72, text: "casual," },
    { start: 17.72, end: 19.28, text: "comfortable," },
    { start: 20.3, end: 21.12, text: "particular," },
    { start: 21.12, end: 22.64, text: "size," },
    { start: 23.74, end: 24.2, text: "pay," },
    { start: 25.3, end: 25.96, text: "purchase," },
    { start: 25.96, end: 27.4, text: "wonderful." },
    { start: 27.4, end: 29.42, text: "How can I help you?" },
    { start: 29.42, end: 31.38, text: "Have you any..." },
    { start: 32.8, end: 33.78, text: "I'd like some..." },
    { start: 35.2, end: 36.22, text: "I'm here to help." },
    { start: 37.34, end: 38.6, text: "You're very welcome." },
  ];

  const wordTimingsVoc = [
    { start: 11.2, end: 11.7 }, // Shirts
    { start: 12.52, end: 12.9 }, // Rack
    { start: 13.78, end: 14.78 }, // Checkout counter
    { start: 15.56, end: 16.18 }, // Dollars
    { start: 17.04, end: 17.68 }, // Casual
    { start: 18.62, end: 19.24 }, // Comfortable
    { start: 20.28, end: 21.06 }, // Particular
    { start: 21.96, end: 22.6 }, // Size
    { start: 23.7, end: 24.12 }, // Pay
    { start: 25.28, end: 25.9 }, // Purchase
    { start: 26.72, end: 27.4 }, // Wonderful
    { start: 28.38, end: 29.42 }, // How can I help you?
    { start: 30.36, end: 31.3 }, // Have you any...
    { start: 32.82, end: 33.74 }, // I'd like some...
    { start: 35.2, end: 36.24 }, // I'm here to help
    { start: 37.34, end: 38.58 }, // You're very welcome
  ];

  const clickableAreas = [
    {
      x1: 9.7,
      y1: 21.4,
      x2: 25.4,
      y2: 26.8,
      slice: { startFrom: 6.7, stopAt: 9.54 },
    },
    {
      x1: 25.5,
      y1: 25.4,
      x2: 47.5,
      y2: 31.4,
      slice: { startFrom: 9.54, stopAt: 14.62 },
    },
    {
      x1: 55.9,
      y1: 21.5,
      x2: 93.2,
      y2: 25.5,
      slice: { startFrom: 14.62, stopAt: 21.32 },
    },
    {
      x1: 78.5,
      y1: 26.6,
      x2: 93.5,
      y2: 30.8,
      slice: { startFrom: 21.32, stopAt: 25.18 },
    },
    {
      x1: 49.5,
      y1: 39.1,
      x2: 75.1,
      y2: 46.8,
      slice: { startFrom: 25.18, stopAt: 32.7 },
    },
    {
      x1: 76,
      y1: 43.8,
      x2: 95.6,
      y2: 47,
      slice: { startFrom: 32.7, stopAt: 34.58 },
    },
    {
      x1: 10.5,
      y1: 47.3,
      x2: 31.9,
      y2: 51.8,
      slice: { startFrom: 34.58, stopAt: 38.84 },
    },
    {
      x1: 33.5,
      y1: 51,
      x2: 47.2,
      y2: 55.5,
      slice: { startFrom: 38.84, stopAt: 40.8 },
    },
    {
      x1: 56.1,
      y1: 47.3,
      x2: 88.5,
      y2: 53.5,
      slice: { startFrom: 41.82, stopAt: 48.12 },
    },
    {
      x1: 68.5,
      y1: 54.4,
      x2: 94,
      y2: 58.9,
      slice: { startFrom: 48.12, stopAt: 51.56 },
    },
    {
      x1: 51.9,
      y1: 69.5,
      x2: 72.5,
      y2: 74,
      slice: { startFrom: 52.7, stopAt: 55.36 },
    },
  ];

  const playSlice = (slice, index) => {
    const audio = audioRef.current;
    if (!audio) return;

    stopCurrent();

    audio.src = mainSound;
    audio.currentTime = slice.startFrom;
    audio.play();
    setIsPlaying(true);
    setActiveAreaIndex(index);
    setHoveredAreaIndex(null);

    const intervalId = setInterval(() => {
      if (audio.currentTime >= slice.stopAt) {
        audio.pause();
        clearInterval(intervalId);
        setIsPlaying(false);
        setActiveAreaIndex(null);
      }
    }, 100);

    registerAudio(audio, intervalId, PAGE_ID);

    audio.onended = () => {
      clearInterval(intervalId);
      setIsPlaying(false);
      setActiveAreaIndex(null);
    };
  };

  const handleMouseEnter = (e, index) => {
    e.stopPropagation();
    if (!isPlaying) setHoveredAreaIndex(index);
  };

  const handleMouseLeave = (e, index) => {
    e.stopPropagation();
    setHoveredAreaIndex((prev) => (prev === index ? null : prev));
  };

  return (
    <div
      data-page-scope="unit10_Unit10_Page1"
      role="group"
      aria-label="Unit 10 page with activity launchers"
      className="page1-img-wrapper"
      style={{ backgroundImage: `url(${page_6})` }}
    >
      <style>{`[data-page-scope="unit10_Unit10_Page1"] :focus-visible {outline:3px solid #2563eb !important;outline-offset:3px;border-radius:6px;}`}</style>

      {/* Main Audio Button */}
      <div
        className="headset-icon-CD-page4-1 hover:scale-110 transition"
        style={{ overflow: "visible" }}
      >
        <svg
          role="button"
          tabIndex={0}
          data-keyboard-choice
          {...pageKeys}
          aria-label="Play conversation audio"
          width="22"
          height="22"
          viewBox="0 0 90 90"
          onClick={(e) => {
            e.stopPropagation();
            stopCurrent();
            openPopup(
              "audio",
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignContent: "center",
                }}
              >
                <AudioWithCaption
                  pageId="sb_unit10_page1_audio"
                  src={mainSound}
                  captions={captions}
                />
              </div>,
            );
          }}
          style={{ overflow: "visible" }}
        >
          <image
            className="svg-img"
            href={audioBtn}
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid meet"
          />
        </svg>
      </div>

      {/* Video Button */}
      <div
        className="headset-icon-CD-unit10-page1-2 hover:scale-110 transition"
        style={{ overflow: "visible" }}
      >
        <svg
          role="button"
          tabIndex={0}
          data-keyboard-choice
          {...pageKeys}
          aria-label="Open conversation video"
          width="22"
          height="22"
          viewBox="0 0 90 90"
          onClick={(e) => {
            e.stopPropagation();
            stopCurrent();
            openPopup(
              "video",
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignContent: "center",
                  alignItems: "center",
                  height: "100%",
                  width: "100%",
                }}
              >
                <video
                  autoPlay
                  controls
                  style={{
                    width: "auto",
                    height: "80%",
                    objectFit: "fill",
                    borderRadius: "20px",
                  }}
                >
                  <source src={videoFile} type="video/mp4" />
                </video>
              </div>,
            );
          }}
          style={{ overflow: "visible" }}
        >
          <image
            className="svg-img"
            href={pauseBtn}
            x="0"
            y="0"
            width="90"
            height="90"
          />
        </svg>
      </div>

      {/* Vocabulary Button */}
      <div
        className="aaaa hover:scale-110 transition"
        style={{ overflow: "visible" }}
      >
        <svg
          role="button"
          tabIndex={0}
          data-keyboard-choice
          {...pageKeys}
          aria-label="Open vocabulary"
          width="22"
          height="22"
          viewBox="0 0 90 90"
          onClick={() => {
            stopCurrent();
            openPopup(
              "html",
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignContent: "center",
                }}
              >
                <Vocabulary
                  pageId="sb_unit10_page1_vocabulary"
                  title="VOCABULARY"
                  subtitle="Listen and repeat. Find the words and expressions in the conversation above."
                  sound={vocSound}
                  captions={captionsV}
                  stopAtSecond={3.84}
                  wordTimings={wordTimingsVoc}
                  words={[
                    "Shirts,",
                    "rack,",
                    "checkout counter,",
                    "dollars,",
                    "casual,",
                    "comfortable,",
                    "particular,",
                    "size,",
                    "pay,",
                    "purchase,",
                    "wonderful.",
                    "How can I help you?",
                    "Have you any...",
                    "I'd like some...",
                    "I'm here to help.",
                    "You're very welcome.",
                  ]}
                />
              </div>,
            );
          }}
          style={{ overflow: "visible" }}
        >
          <image
            className="svg-img"
            href={audioBtn}
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid meet"
          />
        </svg>
      </div>

      {/* Critical Thinking Button */}
      <div
        className="headset-icon-CD-page4-3 hover:scale-110 transition"
        style={{ overflow: "visible" }}
      >
        <svg
          role="button"
          tabIndex={0}
          data-keyboard-choice
          {...pageKeys}
          aria-label="Open critical thinking"
          width="22"
          height="22"
          viewBox="0 0 90 90"
          onClick={() =>
            openPopup(
              "html",
              <CriticalThinking title="What size shirt did Stella choose?" />,
            )
          }
          style={{ overflow: "visible" }}
        >
          <image
            className="svg-img"
            href={arrowBtn}
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid meet"
          />
        </svg>
      </div>

      {clickableAreas.map((area, index) => (
        <div
          role="button"
          tabIndex={0}
          data-keyboard-choice
          {...pageKeys}
          aria-label={`Play conversation fragment ${index + 1}`}
          key={index}
          className={`clickable-area ${
            hoveredAreaIndex === index || activeAreaIndex === index
              ? "highlight"
              : ""
          }`}
          style={{
            position: "absolute",
            left: `${area.x1}%`,
            top: `${area.y1}%`,
            width: `${area.x2 - area.x1}%`,
            height: `${area.y2 - area.y1}%`,
            pointerEvents: "auto",
            zIndex:
              hoveredAreaIndex === index || activeAreaIndex === index ? 10 : 1,
          }}
          onClick={(e) => {
            e.stopPropagation();
            playSlice(area.slice, index);
          }}
          onMouseEnter={(e) => handleMouseEnter(e, index)}
          onMouseLeave={(e) => handleMouseLeave(e, index)}
        />
      ))}

      <audio ref={audioRef} style={{ display: "none" }} />
    </div>
  );
};

export default Page6;
