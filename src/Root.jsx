import React from 'react';
import {Composition} from 'remotion';
import {FootballScene} from './FootballScene';

export const Root = () => (
  <Composition
    id="BolalerrRecap"
    component={FootballScene}
    durationInFrames={introFrames + eventFrames + outroFrames}
    fps={30}
    width={1920}
    height={1080}
  />
);

const introFrames = 300;
const eventFrames = 6 * 1400;
const outroFrames = 300;
