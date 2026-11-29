import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { DocumentarySubtitles } from '../../v4/DocumentarySubtitles';
import { EP05_SUBTITLES } from './words';
import {
  Scene01Awakening,
  Scene02AltitudeHook,
  Scene03PanguanaStation,
  Scene04FatherLessons,
  Scene05ChristmasFlight,
  Scene06StormTurbulence,
  Scene07LightningAndMother,
  Scene08FallingIntoCanopy,
} from './ScenesJulianeAct1';
import {
  Scene09CallingMother,
  Scene10CandyAndSearchPlane,
  Scene11FollowTheStream,
  Scene12WreckageSolemn,
  Scene13EndlessDaysRiver,
  Scene14CabinDiscovery,
} from './ScenesJulianeAct2';
import {
  Scene15NightRefuge,
  Scene16WorkersRescue,
  Scene17RiverEvacuation,
  Scene18LuckVsKnowledge,
  Scene19ReturnBiologist,
  Scene20FollowTheWaterFinale,
} from './ScenesJulianeAct3';

/**
 * SHADO CLIPS V6 — EPISODIO 05: JULIANE KOEPCKE ("SIGUE EL AGUA")
 * Total duration: 216.00s (6,480 frames @ 30fps)
 * Focus:
 *  - 3-layer spatial depth (Foreground / Midground / Background) across all 20 scenes
 *  - Narrative camera choreography: face close-up cut-in -> measured pull-back -> linear frame traversal
 */
export const JulianeVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0e1714' }}>
      <Audio src={staticFile('audio/ep05_juliane_mix.mp3')} />

      {/* ACT I: HOOK & PANGUANA (0–1155) */}
      <Sequence from={0} durationInFrames={250}><Scene01Awakening dur={250} /></Sequence>
      <Sequence from={250} durationInFrames={254}><Scene02AltitudeHook dur={254} /></Sequence>
      <Sequence from={504} durationInFrames={276}><Scene03PanguanaStation dur={276} /></Sequence>
      <Sequence from={780} durationInFrames={375}><Scene04FatherLessons dur={375} /></Sequence>

      {/* ACT II: LANSA 508 FLIGHT, STORM & FREEFALL (1155–2295) */}
      <Sequence from={1155} durationInFrames={300}><Scene05ChristmasFlight dur={300} /></Sequence>
      <Sequence from={1455} durationInFrames={265}><Scene06StormTurbulence dur={265} /></Sequence>
      <Sequence from={1720} durationInFrames={235}><Scene07LightningAndMother dur={235} /></Sequence>
      <Sequence from={1955} durationInFrames={340}><Scene08FallingIntoCanopy dur={340} /></Sequence>

      {/* ACT III: SURVIVAL ALONG THE STREAM (2295–4330) */}
      <Sequence from={2295} durationInFrames={300}><Scene09CallingMother dur={300} /></Sequence>
      <Sequence from={2595} durationInFrames={300}><Scene10CandyAndSearchPlane dur={300} /></Sequence>
      <Sequence from={2895} durationInFrames={305}><Scene11FollowTheStream dur={305} /></Sequence>
      <Sequence from={3200} durationInFrames={360}><Scene12WreckageSolemn dur={360} /></Sequence>
      <Sequence from={3560} durationInFrames={355}><Scene13EndlessDaysRiver dur={355} /></Sequence>
      <Sequence from={3915} durationInFrames={415}><Scene14CabinDiscovery dur={415} /></Sequence>

      {/* ACT IV & V: RESCUE, REFLECTION & RETURN TO PANGUANA (4330–6480) */}
      <Sequence from={4330} durationInFrames={182}><Scene15NightRefuge dur={182} /></Sequence>
      <Sequence from={4512} durationInFrames={356}><Scene16WorkersRescue dur={356} /></Sequence>
      <Sequence from={4868} durationInFrames={337}><Scene17RiverEvacuation dur={337} /></Sequence>
      <Sequence from={5205} durationInFrames={420}><Scene18LuckVsKnowledge dur={420} /></Sequence>
      <Sequence from={5625} durationInFrames={495}><Scene19ReturnBiologist dur={495} /></Sequence>
      <Sequence from={6120} durationInFrames={360}><Scene20FollowTheWaterFinale dur={360} /></Sequence>

      <DocumentarySubtitles chunks={EP05_SUBTITLES} defaultYPct={81} />
    </AbsoluteFill>
  );
};
