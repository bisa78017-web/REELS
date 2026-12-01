// QA: one frame per registered static layer (baked when available).
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import './RoomsV9';
import './ExteriorsV9';
import './SetsV9';
import './MicroV9';
import { Static, STATIC } from './StaticV9';

export const galleryKeys = () => Object.keys(STATIC).filter((k) => !k.endsWith('_v1') || !Object.keys(STATIC).includes(k.replace('_v1', '_v2')));
export const GalleryV9: React.FC = () => {
  const f = useCurrentFrame(); const k = galleryKeys()[f];
  return <AbsoluteFill style={{ backgroundColor: '#000' }}><svg width={1080} height={1920} viewBox="0 0 1080 1920">{k ? <Static k={k} /> : null}</svg></AbsoluteFill>;
};
