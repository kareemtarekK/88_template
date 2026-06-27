import React from 'react';
import Scene2, { scene2Schema } from './Scene2';
import { z } from 'zod';
import { BackgroundProps } from '../backgrounds';

export const scene3Schema = scene2Schema;

type Scene3Props = z.infer<typeof scene2Schema> & {
  background: BackgroundProps;
};

const Scene3: React.FC<Scene3Props> = (props) => {
  return <Scene2 {...props} />;
};

export default Scene3;
