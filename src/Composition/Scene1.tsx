import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { BackgroundProps } from '../backgrounds';

export const scene1Schema = z.object({
  title: z.string(),
});

type Scene1Props = z.infer<typeof scene1Schema> & {
  background: BackgroundProps;
};

const Scene1: React.FC<Scene1Props> = ({ title }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fade = spring({
    fps,
    frame,
    config: {
      damping: 100,
      stiffness: 120,
    },
  });

  const titleY = interpolate(fade, [0, 1], [40, 0]);
  const opacityOut = interpolate(frame, [90, 120], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const lineWidth = interpolate(frame, [0, 40], [0, 500], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Chalk Lines */}

      <svg
        width="100%"
        height="100%"
        style={{
          position: 'absolute',
        }}
      >
        <path
          d={`M300 420 L${300 + lineWidth} 420`}
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="12 8"
          fill="none"
        />

        <path
          d={`M1120 700 L${1120 + lineWidth} 700`}
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="12 8"
          fill="none"
        />

        <path
          d={`M250 520 L${250 + lineWidth} 520`}
          stroke="white"
          strokeWidth="3"
          strokeDasharray="10 10"
          opacity=".7"
        />

        <path
          d={`M1150 350 L${1150 + lineWidth} 350`}
          stroke="white"
          strokeWidth="4"
          strokeDasharray="8 8"
          opacity=".6"
        />

        <path
          d={`M500 860 L${500 + lineWidth} 860`}
          stroke="white"
          strokeWidth="3"
          strokeDasharray="15 10"
          opacity=".5"
        />
      </svg>

      {/* Red Rectangle */}

      <div
        style={{
          position: 'absolute',
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(255,255,255,.08),transparent 70%)',
          filter: 'blur(90px)',
          opacity: 0.5,
        }}
      />

      {/* Title */}

      <h1
        style={{
          position: 'absolute',
          top: 470,
          width: '100%',
          textAlign: 'center',
          color: 'white',
          fontSize: 70,
          fontWeight: 700,
          letterSpacing: 6,
          opacity: fade * opacityOut,
          transform: `translateY(${titleY}px)`,
          fontFamily: 'Montserrat',
          margin: 0,
        }}
      >
        {title}
      </h1>
    </AbsoluteFill>
  );
};

export default Scene1;
