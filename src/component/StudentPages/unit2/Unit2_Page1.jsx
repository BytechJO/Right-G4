import React, { useRef, useState, useEffect } from "react";
import page_6 from "../../../assets/imgs/pages/Class Book/Right 4 Unit 2 Welcome to the Big Apple Folder/Page 10.png";
import mainSound from "../../../assets/audio/ClassBook/Grade 4/cd6pg10-conversation-adult-lady_1yUntrwQ.mp3";
import vocSound from "../../../assets/audio/ClassBook/Grade 4/cd7pg10-instruction-adult-lady_y7K6Hghf.mp3";
import AudioWithCaption from "../../AudioWithCaption";
import audioBtn from "../../../assets/Page 01/Audio btn.svg";
import arrowBtn from "../../../assets/Page 01/Arrow.svg";
import Vocabulary from "../Vocabulary";
import "./Unit2_Page1.css";
import CriticalThinking from "../CriticalThinking";
import pauseBtn from "../../../assets/Page 01/Right Video Button.svg";
import videoFile from "../../../assets/right grade 4/grade 4 unit 2 page 10.mp4";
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

const PAGE_ID = "unit2-page10";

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
    {
      start: 0.78,
      end: 5.84,
      text: "Page ten. Conversation. Listen and read, then say.",
    },
    {
      start: 7.28,
      end: 11.86,
      text: "Wow, that's the Statue of Liberty. We are really here in New York City.",
    },
    {
      start: 13.0,
      end: 17.28,
      text: "I know. It's amazing. Are you going to take a picture, Harley?",
    },
    {
      start: 18.36,
      end: 24.22,
      text: "I sure am. You two stand over there while I take a picture of you both. Say cheese.",
    },
    {
      start: 25.26,
      end: 30.16,
      text: "I'm really enjoying this trip. Where are you going to go next summer, Helen?",
    },
    {
      start: 30.9,
      end: 33.0,
      text: "I'm going to visit Japan for a week.",
    },
    {
      start: 33.56,
      end: 38.06,
      text: "How about you, Stella? Are you still going to Australia next summer?",
    },
    {
      start: 38.98,
      end: 50.06,
      text: "Yes, we're still going next summer. I want to see the kangaroos. I can't wait. I'm going to take lots of pictures to bring back for all of you to see.",
    },
    {
      start: 50.82,
      end: 53.08,
      text: "It sounds like it's going to be a nice trip.",
    },
    {
      start: 54.06,
      end: 58.8,
      text: "Look, the Statue of Liberty is so tall. I can't believe it.",
    },
  ];

  const captionsC = [
    { start: 0.74, end: 3.82, text: "Page 10, Unit 2, Vocabulary." },
    {
      start: 3.82,
      end: 10.46,
      text: "Listen and repeat. Find the words and expressions in the conversation above.",
    },
    { start: 10.46, end: 12.22, text: "Statue of Liberty." },
    { start: 12.22, end: 14.12, text: "New York City." },
    { start: 14.12, end: 15.4, text: "Picture." },
    { start: 15.4, end: 16.62, text: "Summer." },
    { start: 16.62, end: 18.12, text: "Japan." },
    { start: 18.12, end: 19.64, text: "Visit." },
    { start: 19.64, end: 21.0, text: "Week." },
    { start: 21.0, end: 22.88, text: "Australia." },
    { start: 22.88, end: 24.68, text: "Kangaroos." },
    { start: 24.68, end: 26.22, text: "Believe." },
    { start: 27.54, end: 28.08, text: "I know." },
    { start: 28.08, end: 29.92, text: "I sure am." },
    { start: 29.92, end: 31.92, text: "Say cheese!." },
    { start: 31.92, end: 33.96, text: "Really enjoying." },
    { start: 33.96, end: 35.78, text: "How about you?" },
    { start: 36.86, end: 38.18, text: "I can't believe it!" },
  ];

  const wordTimingsVoc = [
    { start: 10.9, end: 12.16 }, // Statue of Liberty
    { start: 13.0, end: 14.08 }, // New York City
    { start: 14.84, end: 15.34 }, // Picture
    { start: 16.14, end: 16.52 }, // Summer
    { start: 17.4, end: 18.06 }, // Japan
    { start: 19.06, end: 19.54 }, // Visit
    { start: 20.58, end: 20.92 }, // Week
    { start: 21.96, end: 22.78 }, // Australia
    { start: 23.66, end: 24.64 }, // Kangaroos
    { start: 25.42, end: 26.18 }, // Believe
    { start: 27.58, end: 28.06 }, // I know
    { start: 29.04, end: 29.92 }, // I sure am
    { start: 30.9, end: 31.9 }, // Say cheese
    { start: 32.78, end: 33.94 }, // Really enjoying
    { start: 34.94, end: 35.78 }, // How about you
    { start: 36.88, end: 38.2 }, // I can't believe it
  ];

  const clickableAreas = [
    {
      x1: 7.37,
      y1: 25,
      x2: 28.37,
      y2: 31.5,
      slice: { startFrom: captions[1].start, stopAt: captions[1].end },
    },
    {
      x1: 38.91,
      y1: 28.5,
      x2: 49.01,
      y2: 40.95,
      slice: { startFrom: captions[2].start, stopAt: captions[2].end },
    },
    {
      x1: 8,
      y1: 43.1,
      x2: 47.2,
      y2: 48.1,
      slice: { startFrom: captions[3].start, stopAt: captions[3].end },
    },
    {
      x1: 55.1,
      y1: 22.1,
      x2: 73.6,
      y2: 30.1,
      slice: { startFrom: captions[4].start, stopAt: captions[4].end },
    },
    {
      x1: 74,
      y1: 41.6,
      x2: 90.5,
      y2: 45.5,
      slice: { startFrom: captions[5].start, stopAt: captions[5].end },
    },
    {
      x1: 9,
      y1: 51.49,
      x2: 35.4,
      y2: 57.36,
      slice: { startFrom: captions[6].start, stopAt: captions[6].end },
    },
    {
      x1: 5.37,
      y1: 68.2,
      x2: 50.77,
      y2: 74.57,
      slice: { startFrom: captions[7].start, stopAt: captions[7].end },
    },
    {
      x1: 59.17,
      y1: 51.2,
      x2: 81.17,
      y2: 55.57,
      slice: { startFrom: captions[8].start, stopAt: captions[8].end },
    },
    {
      x1: 53.127,
      y1: 69.6,
      x2: 90.327,
      y2: 74.1,
      slice: { startFrom: captions[9].start, stopAt: captions[9].end },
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
      className="page1-img-wrapper"
      data-unit2-scope="Unit2_Page1"
      style={{ backgroundImage: `url(${page_6})` }}
    >
      {/* Main Audio Button */}
      <div
        className="headset-icon-CD-page4-1 hover:scale-110 transition"
        style={{ overflow: "visible" }}
      >
        <svg
          role="button"
          tabIndex={0}
          data-keyboard-choice
          aria-label={"Open conversation audio"}
          {...pageKeys}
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
                  src={mainSound}
                  captions={captions}
                  pageId={"sb-unit2-page10-main-audio"}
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
        className="pauseBtn-icon-CD-page4 hover:scale-110 transition"
        style={{ overflow: "visible" }}
      >
        <svg
          role="button"
          tabIndex={0}
          data-keyboard-choice
          aria-label={"Open video"}
          {...pageKeys}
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
          aria-label={"Open vocabulary"}
          {...pageKeys}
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
                  pageId="sb_unit2_page10_vocabulary"
                  title="VOCABULARY"
                  subtitle="Listen and repeat. Find the words and expressions in the conversation above."
                  sound={vocSound}
                  captions={captionsC}
                  stopAtSecond={3.9}
                  wordTimings={wordTimingsVoc}
                  words={[
                    "Statue of Liberty",
                    "New York City",
                    "Picture",
                    "Summer",
                    "Japan",
                    "Visit",
                    "Week",
                    "Australia",
                    "Kangaroos",
                    "Believe",
                    "I know",
                    "I sure am",
                    "Say cheese!",
                    "Really enjoying",
                    "How about you?",
                    "I can't believe it!",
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
          aria-label={"Open critical thinking"}
          {...pageKeys}
          width="22"
          height="22"
          viewBox="0 0 90 90"
          onClick={() =>
            openPopup(
              "html",
              <CriticalThinking
                title={`Do you know what the "Big Apple" refers to?`}
              />,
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
          aria-label={`Play conversation fragment ${index + 1}`}
          {...pageKeys}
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
