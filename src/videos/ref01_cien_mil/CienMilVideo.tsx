import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { Subtitles } from '../../components/Subtitles';
import { SUBTITLES } from './words';
import { SceneKitchen } from './SceneKitchen';
import {
  SceneHallway,
  SceneClassroom,
  SceneVehicles,
  SceneHouseSplit,
  ScenePingPong,
  SceneBirthday,
} from './SceneFlashbacks';
import { SceneCafe } from './SceneCafe';

export const CienMilVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#1a1816' }}>
      {/* Original synced Spanish narration + music + SFX for 1:1 visual comparison */}
      <Audio src={staticFile('audio/ref_audio.mp3')} />

      {/* 1. Cocina nocturna: Oferta de 100.000 / 200.000 (0.00s - 17.80s) */}
      <Sequence from={0} durationInFrames={534}>
        <SceneKitchen mode="offer" />
      </Sequence>

      {/* 2A. Flashback: Pasillo — Pablo siempre un paso por delante (17.80s - 20.80s) */}
      <Sequence from={534} durationInFrames={90}>
        <SceneHallway />
      </Sequence>

      {/* 2B. Flashback: Examen de Mates — 9 contra 7 (20.80s - 23.40s) */}
      <Sequence from={624} durationInFrames={78}>
        <SceneClassroom />
      </Sequence>

      {/* 2C. Flashback: A los 18 — Moto roja contra bici azul (23.40s - 26.15s) */}
      <Sequence from={702} durationInFrames={83}>
        <SceneVehicles />
      </Sequence>

      {/* 2D. Flashback: A los 30 — Casa con jardín vs split-screen piso gris (26.15s - 29.40s) */}
      <Sequence from={785} durationInFrames={97}>
        <SceneHouseSplit />
      </Sequence>

      {/* 2E. Flashback: Ping-pong en el jardín — "¿Otra vez segundo, Marcos?" (29.40s - 33.40s) */}
      <Sequence from={882} durationInFrames={120}>
        <ScenePingPong />
      </Sequence>

      {/* 3A. Regreso breve a la cocina: "Se imaginó el próximo cumpleaños..." (33.40s - 35.75s) */}
      <Sequence from={1002} durationInFrames={70}>
        <SceneKitchen mode="imagineIntro" />
      </Sequence>

      {/* 3B. Cumpleaños de Pablo: Coche rojo con lazo + Marcos aplaudiendo (35.75s - 38.70s) */}
      <Sequence from={1072} durationInFrames={89}>
        <SceneBirthday />
      </Sequence>

      {/* 4. La decisión: Cierra el maletín, dice "No", el hombre se toca el sombrero y se va (38.70s - 44.20s) */}
      <Sequence from={1161} durationInFrames={165}>
        <SceneKitchen mode="decision" />
      </Sequence>

      {/* 5. Cafetería La Esquina: Confesión, Marcos helado, 300.000 fantasma y pull-back final (44.20s - 71.33s) */}
      <Sequence from={1326} durationInFrames={814}>
        <SceneCafe />
      </Sequence>

      {/* Subtítulos 1:1 estilo Un Minuto de Porqués */}
      <Subtitles chunks={SUBTITLES} />
    </AbsoluteFill>
  );
};
