import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { z } from 'zod';
import { BackgroundProps } from '../backgrounds';

export const scene2Schema = z.object({
  title: z.string(),
});

type Scene2Props = z.infer<typeof scene2Schema> & {
  background: BackgroundProps;
};

const Scene2: React.FC<Scene2Props> = ({ title }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    fps,
    frame,
    config: {
      damping: 100,
      stiffness: 120,
    },
  });


  const textX = interpolate(progress, [0, 1], [-120, 0]);

  const fade = interpolate(progress, [0, 1], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        background: '#000',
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
          d="M120 150 L750 150"
          stroke="white"
          strokeWidth="5"
          strokeDasharray="12 8"
          fill="none"
        />

        <path
          d="M1180 920 L1800 920"
          stroke="white"
          strokeWidth="5"
          strokeDasharray="12 8"
          fill="none"
        />

        <path
          d="M250 820 L650 820"
          stroke="white"
          strokeWidth="3"
          strokeDasharray="10 10"
          fill="none"
        />
      </svg>
      {/* Top Rectangle */}
      <div
        style={{
          position: 'absolute',
          right: 120,
          top: 110,
          width: 130,
          height: 12,
          background: '#D72638',
          opacity: fade,
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: 120,
          top: 110,
          width: 12,
          height: 130,
          background: '#D72638',
          opacity: fade,
        }}
      />
      {/* Bottom Rectangle */}
      <div
        style={{
          position: 'absolute',
          right: 150,
          bottom: 90,
          width: 130,
          height: 12,
          background: '#D72638',
          opacity: fade,
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: 150,
          bottom: 90,
          width: 12,
          height: 130,
          background: '#D72638',
          opacity: fade,
        }}
      />{' '}
      {/* Chalk Glow */}
      <div
        style={{
          position: 'absolute',
          left: 1080,
          top: 180,
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,.08), transparent 70%)',
          filter: 'blur(80px)',
          opacity: 0.4,
        }}
      />
      {/* Title */}
      <h1
        style={{
          position: 'absolute',
          left: 160,
          top: 220,
          width: 620,
          color: '#ffffff',
          fontSize: 78,
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: 2,
          fontFamily: 'Montserrat',
          whiteSpace: 'pre-line',
          margin: 0,
          opacity: fade,
          transform: `translateX(${textX}px)`,
        }}
      >
        {title}
      </h1>
      {/* Small line under title */}
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: 640,
          width: 180,
          height: 4,
          background: '#D72638',
          opacity: fade,
          transform: `translateX(${textX}px)`,
        }}
      />
      {/* Fade Out */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: '#000',
          opacity: interpolate(frame, [120, 150], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      />
    </AbsoluteFill>
  );
};

export default Scene2;
