import React from 'react';
import Scene2, { scene2Schema } from './Scene2';
import { z } from 'zod';
import { BackgroundProps } from '../backgrounds';

export const scene4Schema = scene2Schema;

type Scene4Props = z.infer<typeof scene2Schema> & {
  background: BackgroundProps;
};

const Scene4: React.FC<Scene4Props> = (props) => {
  return <Scene2 {...props} />;
};

export default Scene4;
