import React from 'react';
import Scene2, { scene2Schema } from './Scene2';
import { z } from 'zod';
import { BackgroundProps } from '../backgrounds';

export const scene5Schema = scene2Schema;

type Scene5Props = z.infer<typeof scene2Schema> & {
  background: BackgroundProps;
};

const Scene5: React.FC<Scene5Props> = (props) => {
  return <Scene2 {...props} />;
};

export default Scene5;
