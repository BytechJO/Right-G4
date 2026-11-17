import React, { useRef, useState, useEffect } from "react";
import page_6 from "../../../assets/imgs/pages/Class Book/Right 4 Unit 4 Joy Makes a Friend Folder/Page 28.png";
import mainSound from "../../../assets/audio/ClassBook/Grade 4/cd19pg28-conversation-adult-lady_19pJeyjD.mp3";
import vocSound from "../../../assets/audio/ClassBook/Grade 4/cd20pg28-instruction-adult-lady_OHdtIIDe.mp3";
import AudioWithCaption from "../../AudioWithCaption";
import audioBtn from "../../../assets/Page 01/Audio btn.svg";
import arrowBtn from "../../../assets/Page 01/Arrow.svg";
import Vocabulary from "../Vocabulary";
import CriticalThinking from "../CriticalThinking";
import pauseBtn from "../../../assets/Page 01/Right Video Button.svg";
import videoFile from "../../../assets/right grade 4/grade 4 unit 4 page 28.mp4";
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

const PAGE_ID = "unit4-page28";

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

  const wordTimingsVoc = [
    { start: 9.1, end: 9.64 }, // Picnic
    { start: 10.4, end: 10.9 }, // Cousin
    { start: 11.7, end: 12.32 }, // Grass
    { start: 13.08, end: 13.54 }, // Baby
    { start: 14.36, end: 14.92 }, // Glad
    { start: 15.78, end: 16.32 }, // Taller
    { start: 17.14, end: 17.62 }, // Shorter
    { start: 18.64, end: 19.34 }, // Youngest
    { start: 20.1, end: 20.58 }, // Leave
    { start: 21.38, end: 21.88 }, // Today
    { start: 22.88, end: 23.28 }, // Over
    { start: 24.36, end: 25.04 }, // I forgot
    { start: 25.98, end: 26.3 }, // Hey
    { start: 26.82, end: 27.72 }, // What are you doing
    { start: 28.58, end: 29.46 }, // A blast
    { start: 30.2, end: 31.42 }, // It sure does
  ];

  const captions = [
    {
      start: 0.24,
      end: 5.5,
      text: "Page 28. Conversation. Listen and read, then say.",
    },
    {
      start: 6.58,
      end: 11.16,
      text: "I'm so glad we went on a picnic today. Let's take a picture before we leave.",
    },
    {
      start: 11.94,
      end: 15.02,
      text: "I forgot. But is that your cousin Tom?",
    },
    {
      start: 15.52,
      end: 22.24,
      text: "Yes, they're both my cousins. The taller one is my cousin Tony. The shorter one is my cousin Angela.",
    },
    {
      start: 22.9,
      end: 24.52,
      text: "Hey! What are you doing?",
    },
    {
      start: 25.18,
      end: 28.9,
      text: "I'm just taking pictures. This picnic has been a blast.",
    },
    {
      start: 29.6,
      end: 31.54,
      text: "Who's that over there in the grass?",
    },
    {
      start: 32.18,
      end: 35.66,
      text: "That's my baby cousin Joy. She's the youngest of my cousins.",
    },
    {
      start: 36.7,
      end: 38.78,
      text: "It looks like Joy has made a new friend.",
    },
    {
      start: 39.16,
      end: 40.52,
      text: "Yes, she has!",
    },
  ];

  const clickableAreas = [
    {
      x1: 9.37,
      y1: 21.2,
      x2: 32.07,
      y2: 27.4,
      slice: { startFrom: 6.58, stopAt: 11.16 },
    },
    {
      x1: 32,
      y1: 27.8,
      x2: 49.8,
      y2: 32,
      slice: { startFrom: 11.94, stopAt: 15.02 },
    },
    {
      x1: 6.1,
      y1: 41,
      x2: 36.1,
      y2: 47,
      slice: { startFrom: 15.52, stopAt: 22.24 },
    },
    {
      x1: 55.1,
      y1: 23,
      x2: 79.1,
      y2: 26.4,
      slice: { startFrom: 22.9, stopAt: 24.52 },
    },
    {
      x1: 69.5,
      y1: 42.6,
      x2: 94.9,
      y2: 47.1,
      slice: { startFrom: 25.18, stopAt: 28.9 },
    },
    {
      x1: 9.5,
      y1: 48.5,
      x2: 40.9,
      y2: 51.37,
      slice: { startFrom: 29.6, stopAt: 31.54 },
    },
    {
      x1: 19.5,
      y1: 69.5,
      x2: 49.3,
      y2: 73.97,
      slice: { startFrom: 32.18, stopAt: 35.66 },
    },
    {
      x1: 55.6,
      y1: 49.5,
      x2: 90.1,
      y2: 52.5,
      slice: { startFrom: 36.7, stopAt: 38.78 },
    },
    {
      x1: 77.6,
      y1: 69.8,
      x2: 90.8,
      y2: 72.8,
      slice: { startFrom: 39.16, stopAt: 40.52 },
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
      data-page-scope="unit4_Unit4_Page1"
      role="group"
      aria-label="Unit 4 page with activity launchers"
      className="page1-img-wrapper"
      style={{ backgroundImage: `url(${page_6})` }}
    >
      <style>{`[data-page-scope="unit4_Unit4_Page1"] :focus-visible {outline:4px solid #2563eb;outline-offset:3px;border-radius:6px;}`}</style>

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
          aria-label={"Open conversation audio"}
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
                  pageId="sb_unit4_page1_conversation_audio"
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
        className="pauseBtn-icon-CD-page4 hover:scale-110 transition"
        style={{ overflow: "visible" }}
      >
        <svg
          role="button"
          tabIndex={0}
          data-keyboard-choice
          {...pageKeys}
          aria-label={"Open video"}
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
          aria-label={"Open vocabulary"}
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
                  pageId="sb_unit4_page1_vocabulary"
                  title="VOCABULARY"
                  subtitle="Listen and repeat. Find the words and expressions in the conversation above."
                  sound={vocSound}
                  captions={captions}
                  stopAtSecond={2.8}
                  wordTimings={wordTimingsVoc}
                  words={[
                    "Picnic",
                    "Cousin",
                    "Grass",
                    "Baby",
                    "Glad",
                    "Taller",
                    "Shorter",
                    "Youngest",
                    "Leave",
                    "Today",
                    "Over",
                    "I forgot",
                    "Hey",
                    "What are you doing?",
                    "A blast",
                    "It sure does!",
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
          aria-label={"Open critical thinking"}
          width="22"
          height="22"
          viewBox="0 0 90 90"
          onClick={() =>
            openPopup(
              "html",
              <CriticalThinking title="What did Tom decide to do before leaving?" />,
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
