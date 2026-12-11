import React from 'react';
import {Composition} from 'remotion';
import {FootballScene} from './FootballScene';
export const Root = () => <Composition id="FootballGoal" component={FootballScene} durationInFrames={450} fps={30} width={1920} height={1080}/>;
