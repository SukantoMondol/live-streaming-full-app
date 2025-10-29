import React from "react";
import { motion } from "framer-motion";
import { PiBroadcastBold, PiPlanetBold } from "react-icons/pi";
import { HiOutlineChatBubbleLeftRight } from "react-icons/hi2";
import { HiUser } from "react-icons/hi";

/**
 * FooterBar - Complete navbar design based on provided specifications:
 * - Background: 430px × 54px, white 19% opacity, inner shadows
 * - Parrot button: 56px × 56px, green border (#85F99F), white background 19% opacity
 * - Parrot icon: 40px × 40px cartoon parrot
 * - Equal spacing between all icons
 */

interface FooterBarProps {
  onNavigate?: (screen: string) => void
}

const FooterBar: React.FC<FooterBarProps> = ({ onNavigate }) => {
  return (
    <div
      style={{
        width: 430,
        height: 68.99801635742188,
        position: "fixed",
        left: "50%",
        transform: "translateX(-50%)",
        bottom: 0,
        zIndex: 60,
        pointerEvents: "auto",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
      }}
    >
      {/* Main navbar background */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: 430,
          height: 54,
          background: "rgba(255,255,255,0.19)",
          boxShadow: "inset 0 1px 4px rgba(255,255,255,0.25), inset 0 1px 4px rgba(255,255,255,0.25)",
          overflow: "visible",
          pointerEvents: "none",
        }}
      />

      {/* SVG that creates the wavy top edge */}
      <svg
        viewBox="0 0 430 54"
        width="430"
        height="54"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          overflow: "visible",
          pointerEvents: "none",
        }}
      >
        <defs>
          <linearGradient id="centerGrad" x1="0" x2="1">
            <stop offset="0%" stopColor="#8EE6E1" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#8F7AF6" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FF9BAA" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {/* Wavy top edge with center dip for parrot */}
        <path
          d={`
            M0 0
            L140 0
            C170 0 185 18 215 18
            C245 18 260 0 290 0
            L430 0
            L430 54
            L0 54
            Z
          `}
          fill="rgba(255,255,255,0.06)"
          stroke="rgba(255,255,255,0.10)"
          strokeWidth="1"
        />

        {/* subtle colored gradient overlay */}
        <path
          d={`
            M0 0
            L140 0
            C170 0 185 18 215 18
            C245 18 260 0 290 0
            L430 0
            L430 54
            L0 54
            Z
          `}
          fill="url(#centerGrad)"
          opacity="0.6"
          style={{ mixBlendMode: "overlay" }}
        />

        {/* thin highlight along top edge */}
        <path
          d={`
            M0 0
            L140 0
            C170 0 185 18 215 18
            C245 18 260 0 290 0
            L430 0
          `}
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.2"
        />
      </svg>

      {/* Overlay interactive content with more distance between icons */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 54,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 20px",
          pointerEvents: "auto",
        }}
      >
        {/* Broadcast icon */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onNavigate?.('random-video-call')}
          style={{
            width: 50,
            height: 50,
            borderRadius: 12,
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "inset 0 1px 4px rgba(255,255,255,0.05)",
          }}
        >
          <PiBroadcastBold size={24} color="#8E5BFF" />
        </motion.button>

        {/* Parrot button - exact specifications from design */}
        <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate?.('parrot')}
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: -25, // lifts above the wave
              position: "relative",
              background: "rgba(255,255,255,0.19)",
              border: "1px solid #85F99F",
              cursor: "pointer",
              zIndex: 90,
              boxShadow: "inset 0 1px 4px rgba(255,255,255,0.25), inset 0 1px 4px rgba(255,255,255,0.25)",
            }}
          >
            <img src="/thamble.png" alt="parrot" style={{ width: 40, height: 40, objectFit: "contain" }} />
          </motion.button>
        </div>

        {/* Planet icon */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onNavigate?.('moments')}
          style={{
            width: 50,
            height: 50,
            borderRadius: 12,
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "inset 0 1px 4px rgba(255,255,255,0.05)",
          }}
        >
          <PiPlanetBold size={24} color="#8E5BFF" />
        </motion.button>

        {/* Chat bubble icon */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onNavigate?.('messages')}
          style={{
            width: 50,
            height: 50,
            borderRadius: 12,
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "inset 0 1px 4px rgba(255,255,255,0.05)",
          }}
        >
          <HiOutlineChatBubbleLeftRight size={24} color="#A67FFE" />
        </motion.button>

        {/* Profile icon */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onNavigate?.('profile')}
          style={{
            width: 50,
            height: 50,
            borderRadius: "50%",
            background: "linear-gradient(180deg, #9B63FF, #7A57F6)",
            border: "2px solid #fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 4px 15px rgba(124,87,255,0.2)",
          }}
        >
          <HiUser size={20} color="#fff" />
        </motion.button>
      </div>
    </div>
  );
};

export default FooterBar;