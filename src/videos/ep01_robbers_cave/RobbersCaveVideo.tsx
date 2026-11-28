import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { Subtitles } from '../../components/Subtitles';
import { EP01_SUBTITLES } from './words';
import { Scene01BurningHook, Scene02Oklahoma1954, Scene03TwoCabins } from './ScenesAct1';
import {
  Scene04Tournament,
  Scene05MessHallInsults,
  Scene06NightRaids,
  Scene07BurnAndSocks,
  Scene08FoodFight,
} from './ScenesAct2';
import {
  Scene09Sabotage,
  Scene10ThirstSilence,
  Scene11PullTogether,
  Scene12Conclusion,
} from './ScenesAct3';

export const RobbersCaveVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#1a1816' }}>
      {/* Clean voiceover (trimmed "Tensa.") + custom 6-act Robbers Cave score + synced SFX (-14.5 LUFS!) */}
      <Audio src={staticFile('audio/ep01_robbers_cave_mix.mp3')} />

      {/* 1. Hook: Bandera ardiendo + niño 11 años + flashback hace 1 semana (0.00–10.50s) */}
      <Sequence from={0} durationInFrames={315}>
        <Scene01BurningHook />
      </Sequence>

      {/* 2. Oklahoma 1954: Bus 1954 + Dr. Sherif + 22 chicos (10.50–22.00s) */}
      <Sequence from={315} durationInFrames={345}>
        <Scene02Oklahoma1954 />
      </Sequence>

      {/* 3. Dos cabañas aisladas: Rattlers vs Eagles (22.00–33.50s) */}
      <Sequence from={660} durationInFrames={345}>
        <Scene03TwoCabins />
      </Sequence>

      {/* 4. El Torneo: Trofeo "Solo 1 ganador" + Béisbol + Tira y afloja IK (33.50–43.90s) */}
      <Sequence from={1005} durationInFrames={312}>
        <Scene04Tournament />
      </Sequence>

      {/* 5. Insultos en el comedor (43.90–46.00s) */}
      <Sequence from={1317} durationInFrames={63}>
        <Scene05MessHallInsults />
      </Sequence>

      {/* 6. Redadas nocturnas con linternas (46.00–48.40s) */}
      <Sequence from={1380} durationInFrames={72}>
        <Scene06NightRaids />
      </Sequence>

      {/* 7. Quema del estandarte + Calcetines con piedras (48.40–53.40s) */}
      <Sequence from={1452} durationInFrames={150}>
        <Scene07BurnAndSocks />
      </Sequence>

      {/* 8. Juntarlos a comer -> Guerra de comida (53.40–56.00s) */}
      <Sequence from={1602} durationInFrames={78}>
        <Scene08FoodFight />
      </Sequence>

      {/* 9. Sabotaje secreto: Válvula de agua + Camión atascado en barro (56.00–62.45s) */}
      <Sequence from={1680} durationInFrames={194}>
        <Scene09Sabotage />
      </Sequence>

      {/* 10. Silencio dramático: "Nadie podía ganar esa sed." (62.45–64.40s) */}
      <Sequence from={1874} durationInFrames={58}>
        <Scene10ThirstSilence />
      </Sequence>

      {/* 11. CLÍMAX: Tirando JUNTOS de la misma cuerda + Agua restaurada! (64.40–70.40s) */}
      <Sequence from={1932} durationInFrames={180}>
        <Scene11PullTogether />
      </Sequence>

      {/* 12. Cierre reflexivo: Amigos caminando + Teoría del Conflicto Realista (70.40–81.92s) */}
      <Sequence from={2112} durationInFrames={346}>
        <Scene12Conclusion />
      </Sequence>

      {/* Subtítulos v2 en pastilla oscura de alto contraste (zona segura y=79.5%, nunca tapan personajes!) */}
      <Subtitles chunks={EP01_SUBTITLES} defaultYPct={79.5} />
    </AbsoluteFill>
  );
};
