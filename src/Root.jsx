import React from 'react';
import {Composition} from 'remotion';
import {FootballScene} from './FootballScene';
export const Root = () => <Composition id="BolalerrRecap" component={FootballScene} durationInFrames={9000} fps={30} width={1920} height={1080}/>;
