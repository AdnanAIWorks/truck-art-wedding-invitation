import React from 'react';
import { Composition } from 'remotion';
import { WeddingVideo } from './WeddingVideo';
import { weddingConfig } from '../config/weddingConfig';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PakistaniTruckArtWeddingInvitation"
        component={WeddingVideo}
        durationInFrames={weddingConfig.theme.remotionDurationInFrames}
        fps={weddingConfig.theme.fps}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
    </>
  );
};
