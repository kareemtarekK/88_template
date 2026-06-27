import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { BackgroundProps } from '../backgrounds';

export const scene6Schema = z.object({
  title: z.string(),
});

type Scene6Props = z.infer<typeof scene6Schema> & {
  background: BackgroundProps;
};

const Scene6: React.FC<Scene6Props> = ({ title }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame,
    fps,
    config: {
      damping: 100,
      stiffness: 120,
    },
  });

  const fade = interpolate(progress, [0, 1], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        background: '#000',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <h1
        style={{
          color: 'white',
          fontSize: 72,
          fontWeight: 800,
          marginTop: 60,
          marginBottom: 20,
          textAlign: 'center',
          whiteSpace: 'pre-line',
          opacity: fade,
          fontFamily: 'Montserrat',
        }}
      >
        {title}
      </h1>

      <h2
        style={{
          color: '#D72638',
          fontSize: 42,
          fontWeight: 600,
          opacity: fade,
          fontFamily: 'Montserrat',
        }}
      ></h2>
    </AbsoluteFill>
  );
};

export default Scene6;
