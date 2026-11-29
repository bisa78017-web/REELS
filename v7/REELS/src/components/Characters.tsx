import React from 'react';
import { useCurrentFrame } from 'remotion';

export const INK = '#26201c';

export type CharExpr =
  | 'neutral'
  | 'amazed'
  | 'happy'
  | 'bigLaugh'
  | 'smirk'
  | 'serious'
  | 'frown'
  | 'jealous'
  | 'grit'
  | 'coldNo'
  | 'nervous'
  | 'frozen'
  | 'sadDown'
  | 'painClosed'
  | 'angryGlare'
  | 'gentleSmile'
  | 'talking';

export type ArmPose =
  | 'rest'
  | 'onTable'
  | 'pointUp'
  | 'wave'
  | 'present'
  | 'tipHat'
  | 'carryCases'
  | 'clap'
  | 'bike'
  | 'moto'
  | 'paddle'
  | 'holdPaper'
  | 'handsHead';

export interface CharProps {
  who: 'marcos' | 'pablo' | 'tophat' | 'guestGreen' | 'cafeReader';
  x: number;
  y: number; // feet baseline (or seat baseline if seated)
  scale?: number;
  flip?: boolean;
  expr?: CharExpr;
  armPose?: ArmPose;
  outfit?: 'default' | 'school' | 'moto' | 'party';
  seated?: boolean;
  walkPhase?: number; // radians if walking
  lookX?: number; // -1..+1 pupil offset
  lookY?: number; // -1..+1 pupil offset
  sweat?: boolean;
  partyHat?: boolean;
  headTilt?: number; // degrees
  seed?: number;
}

const BodyOutfit: React.FC<{ who: CharProps['who']; outfit: CharProps['outfit'] }> = ({ who, outfit }) => {
  if (who === 'tophat') {
    return (
      <g>
        {/* Black tuxedo capsule */}
        <rect x={-48} y={-145} width={96} height={152} rx={48} fill="#252730" stroke={INK} strokeWidth={10} />
        {/* Grey lapels */}
        <path d="M -22 -140 L 0 -92 L -36 -112 Z" fill="#4f5463" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 22 -140 L 0 -92 L 36 -112 Z" fill="#4f5463" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {/* White shirt V */}
        <path d="M -14 -140 L 0 -106 L 14 -140 Z" fill="#f5f5f5" />
        {/* Crimson bow tie */}
        <path d="M -22 -136 L -2 -126 L -22 -116 Z" fill="#d92b2b" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
        <path d="M 22 -136 L 2 -126 L 22 -116 Z" fill="#d92b2b" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
        <circle cx={0} cy={-126} r={6} fill="#b71c1c" stroke={INK} strokeWidth={4} />
        {/* Shiny vest buttons */}
        <circle cx={0} cy={-80} r={4.5} fill="#e0e0e0" />
        <circle cx={0} cy={-56} r={4.5} fill="#e0e0e0" />
        <circle cx={0} cy={-32} r={4.5} fill="#e0e0e0" />
      </g>
    );
  }

  if (who === 'pablo') {
    if (outfit === 'school') {
      return (
        <g>
          <clipPath id="pabloSchoolClip">
            <rect x={-44} y={-136} width={88} height={138} rx={44} />
          </clipPath>
          <rect x={-44} y={-136} width={88} height={138} rx={44} fill="#5c718f" />
          <g clipPath="url(#pabloSchoolClip)">
            {[-116, -90, -64, -38, -14].map((sy, i) => (
              <rect key={i} x={-50} y={sy} width={100} height={12} fill="#3a4c66" />
            ))}
          </g>
          <rect x={-44} y={-136} width={88} height={138} rx={44} fill="none" stroke={INK} strokeWidth={10} />
        </g>
      );
    }
    if (outfit === 'moto') {
      return (
        <g>
          <rect x={-44} y={-136} width={88} height={138} rx={44} fill="#2c313d" stroke={INK} strokeWidth={10} />
          <path d="M -14 -132 L 0 -92 L 14 -132 Z" fill="#e6ecf5" />
          <line x1={0} y1={-92} x2={0} y2={-6} stroke="#50586c" strokeWidth={5} />
        </g>
      );
    }
    return (
      <g>
        {/* Navy button shirt */}
        <rect x={-44} y={-136} width={88} height={138} rx={44} fill="#2e4f8f" stroke={INK} strokeWidth={10} />
        {/* Subtle jacket shading + collar */}
        <path d="M 16 -132 C 36 -110 38 -36 16 -4" fill="none" stroke="rgba(10,18,40,0.22)" strokeWidth={14} strokeLinecap="round" />
        <path d="M -16 -134 L 0 -106 L 16 -134" fill="none" stroke="#1b305c" strokeWidth={6} strokeLinejoin="round" />
        <line x1={0} y1={-106} x2={0} y2={-8} stroke="#1d3666" strokeWidth={5} />
        <circle cx={0} cy={-82} r={3.5} fill="#cbd8f0" />
        <circle cx={0} cy={-56} r={3.5} fill="#cbd8f0" />
        <circle cx={0} cy={-30} r={3.5} fill="#cbd8f0" />
      </g>
    );
  }

  if (who === 'guestGreen') {
    return (
      <g>
        <rect x={-42} y={-132} width={84} height={132} rx={42} fill="#46a35e" stroke={INK} strokeWidth={10} />
        <path d="M -14 -130 L 0 -108 L 14 -130" fill="none" stroke="#2c6e3d" strokeWidth={6} />
      </g>
    );
  }

  if (who === 'cafeReader') {
    return (
      <g>
        <rect x={-42} y={-130} width={84} height={130} rx={42} fill="#3d8b6b" stroke={INK} strokeWidth={10} />
      </g>
    );
  }

  // Marcos (default warm mustard-yellow shirt with horizontal orange-gold stripes; school = beige)
  if (outfit === 'school') {
    return (
      <g>
        <rect x={-44} y={-136} width={88} height={138} rx={44} fill="#d6c299" stroke={INK} strokeWidth={10} />
        <path d="M -18 -132 Q 0 -116 18 -132" fill="none" stroke="#8f7852" strokeWidth={6} />
      </g>
    );
  }
  return (
    <g>
      <clipPath id="marcosShirtClip">
        <rect x={-44} y={-136} width={88} height={138} rx={44} />
      </clipPath>
      <rect x={-44} y={-136} width={88} height={138} rx={44} fill="#f2bc38" />
      <g clipPath="url(#marcosShirtClip)">
        {[-112, -84, -56, -28].map((sy, i) => (
          <rect key={i} x={-50} y={sy} width={100} height={10} fill="#d9941e" />
        ))}
      </g>
      <rect x={-44} y={-136} width={88} height={138} rx={44} fill="none" stroke={INK} strokeWidth={10} />
    </g>
  );
};

const HairOrHat: React.FC<{ who: CharProps['who']; partyHat?: boolean }> = ({ who, partyHat }) => {
  if (who === 'tophat') {
    return (
      <g transform="translate(0, -248)">
        {/* Top hat brim */}
        <rect x={-90} y={-12} width={180} height={22} rx={11} fill="#252730" stroke={INK} strokeWidth={9} />
        {/* Tall glossy crown */}
        <path
          d="M -62 -10 L -54 -138 Q 0 -148 54 -138 L 62 -10 Z"
          fill="#252730"
          stroke={INK}
          strokeWidth={10}
          strokeLinejoin="round"
        />
        {/* Vertical silk highlight */}
        <path d="M -36 -128 L -40 -22" stroke="rgba(255,255,255,0.16)" strokeWidth={14} strokeLinecap="round" />
        {/* Crimson hatband */}
        <path d="M -60 -34 Q 0 -26 60 -34 L 62 -12 Q 0 -4 -62 -12 Z" fill="#c92a2a" stroke={INK} strokeWidth={6} />
      </g>
    );
  }

  return (
    <g>
      {who === 'marcos' && (
        <g>
          {/* Neat dark brown rounded hair cap */}
          <path
            d="M -86 -222 C -84 -296 84 -296 86 -222 C 56 -246 -56 -246 -86 -222 Z"
            fill="#573d29"
            stroke={INK}
            strokeWidth={10}
            strokeLinejoin="round"
          />
          {/* Subtle hair shine */}
          <path d="M -46 -266 Q -6 -280 34 -264" fill="none" stroke="#7d5a3d" strokeWidth={8} strokeLinecap="round" />
        </g>
      )}
      {who === 'pablo' && (
        <g>
          {/* Golden blonde swept hair */}
          <path
            d="M -86 -226 C -84 -298 84 -298 86 -226 C 64 -244 20 -250 -10 -244 C -42 -238 -66 -236 -86 -226 Z"
            fill="#f5ce47"
            stroke={INK}
            strokeWidth={10}
            strokeLinejoin="round"
          />
          <path d="M -52 -266 Q -6 -278 46 -260" fill="none" stroke="#fff099" strokeWidth={7} strokeLinecap="round" />
          <path d="M -36 -250 Q 10 -258 58 -244" fill="none" stroke="#d9a821" strokeWidth={5} strokeLinecap="round" />
        </g>
      )}
      {who === 'guestGreen' && (
        <path
          d="M -82 -224 C -78 -288 78 -288 82 -224 C 46 -244 -46 -244 -82 -224 Z"
          fill="#6e4b34"
          stroke={INK}
          strokeWidth={9}
        />
      )}
      {who === 'cafeReader' && (
        <path
          d="M -80 -224 C -74 -286 74 -286 80 -224 C 44 -240 -44 -240 -80 -224 Z"
          fill="#7a5438"
          stroke={INK}
          strokeWidth={9}
        />
      )}
      {partyHat && (
        <g transform="translate(0, -278)">
          <path d="M -38 8 L 0 -78 L 38 8 Z" fill="#2c9be6" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <line x1={-22} y1={-24} x2={22} y2={-24} stroke="#ffe047" strokeWidth={8} />
          <circle cx={0} cy={-82} r={12} fill="#ff5c77" stroke={INK} strokeWidth={6} />
        </g>
      )}
    </g>
  );
};

const FaceFeatures: React.FC<{
  who: CharProps['who'];
  expr: CharExpr;
  lookX: number;
  lookY: number;
  blink: boolean;
  sweat?: boolean;
}> = ({ who, expr, lookX, lookY, blink, sweat }) => {
  const px = lookX * 7;
  const py = lookY * 5;
  const isMarcos = who === 'marcos';

  // Marcos's iconic touching big round expressive eyes!
  const renderMarcosEyes = () => {
    if (expr === 'grit') {
      return (
        <g>
          {/* >< squeezed eyes */}
          <circle cx={-24} cy={-198} r={24} fill="#ffffff" stroke={INK} strokeWidth={8} />
          <circle cx={24} cy={-198} r={24} fill="#ffffff" stroke={INK} strokeWidth={8} />
          <path d="M -34 -206 L -14 -198 L -34 -190" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 34 -206 L 14 -198 L 34 -190" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    }
    if (blink) {
      return (
        <g>
          <circle cx={-24} cy={-198} r={24} fill="#ffffff" stroke={INK} strokeWidth={8} />
          <circle cx={24} cy={-198} r={24} fill="#ffffff" stroke={INK} strokeWidth={8} />
          <line x1={-38} y1={-198} x2={-10} y2={-198} stroke={INK} strokeWidth={7} strokeLinecap="round" />
          <line x1={10} y1={-198} x2={38} y2={-198} stroke={INK} strokeWidth={7} strokeLinecap="round" />
        </g>
      );
    }
    return (
      <g>
        <circle cx={-24} cy={-198} r={24} fill="#ffffff" stroke={INK} strokeWidth={8} />
        <circle cx={24} cy={-198} r={24} fill="#ffffff" stroke={INK} strokeWidth={8} />
        <circle cx={-24 + px} cy={-198 + py} r={expr === 'frozen' ? 10 : 7.5} fill={INK} />
        <circle cx={24 + px} cy={-198 + py} r={expr === 'frozen' ? 10 : 7.5} fill={INK} />
        <circle cx={-27 + px} cy={-201 + py} r={2.5} fill="#ffffff" />
        <circle cx={21 + px} cy={-201 + py} r={2.5} fill="#ffffff" />

        {/* Expressive eyelids / brows */}
        {(expr === 'frown' || expr === 'coldNo' || expr === 'neutral') && (
          <>
            <path d="M -44 -216 Q -24 -210 -4 -216" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
            <path d="M 4 -216 Q 24 -210 44 -216" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
          </>
        )}
        {(expr === 'jealous' || expr === 'angryGlare') && (
          <>
            <line x1={-46} y1={-222} x2={-4} y2={-208} stroke={INK} strokeWidth={8.5} strokeLinecap="round" />
            <line x1={46} y1={-222} x2={4} y2={-208} stroke={INK} strokeWidth={8.5} strokeLinecap="round" />
          </>
        )}
        {expr === 'frozen' && (
          <>
            <path d="M -46 -228 Q -24 -236 -8 -224" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
            <path d="M 8 -224 Q 24 -236 46 -228" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
          </>
        )}
      </g>
    );
  };

  const renderNormalEyes = () => {
    if (expr === 'happy' || expr === 'bigLaugh' || expr === 'gentleSmile') {
      return (
        <g>
          <path d="M -42 -198 Q -28 -214 -14 -198" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <path d="M 14 -198 Q 28 -214 42 -198" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        </g>
      );
    }
    if (expr === 'painClosed') {
      return (
        <g>
          <path d="M -42 -196 Q -28 -204 -14 -196" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <path d="M 14 -196 Q 28 -204 42 -196" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <line x1={-44} y1={-216} x2={-16} y2={-224} stroke={INK} strokeWidth={7} strokeLinecap="round" />
          <line x1={44} y1={-216} x2={16} y2={-224} stroke={INK} strokeWidth={7} strokeLinecap="round" />
        </g>
      );
    }
    if (blink) {
      return (
        <g>
          <line x1={-40} y1={-198} x2={-16} y2={-198} stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <line x1={16} y1={-198} x2={40} y2={-198} stroke={INK} strokeWidth={8} strokeLinecap="round" />
        </g>
      );
    }
    if (expr === 'nervous') {
      return (
        <g>
          <circle cx={-26} cy={-198} r={17} fill="#ffffff" stroke={INK} strokeWidth={7} />
          <circle cx={26} cy={-198} r={17} fill="#ffffff" stroke={INK} strokeWidth={7} />
          <circle cx={-26 + px * 0.7} cy={-198 + py * 0.7} r={6} fill={INK} />
          <circle cx={26 + px * 0.7} cy={-198 + py * 0.7} r={6} fill={INK} />
          <line x1={-44} y1={-218} x2={-14} y2={-226} stroke={INK} strokeWidth={7} strokeLinecap="round" />
          <line x1={44} y1={-218} x2={14} y2={-226} stroke={INK} strokeWidth={7} strokeLinecap="round" />
        </g>
      );
    }
    return (
      <g>
        <circle cx={-28 + px * 0.6} cy={-198 + py * 0.6} r={9.5} fill={INK} />
        <circle cx={28 + px * 0.6} cy={-198 + py * 0.6} r={9.5} fill={INK} />
        {(expr === 'smirk' || expr === 'serious') && (
          <>
            <line x1={-44} y1={-212} x2={-12} y2={-212} stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <line x1={12} y1={-212} x2={44} y2={-212} stroke={INK} strokeWidth={8} strokeLinecap="round" />
          </>
        )}
        {expr === 'angryGlare' && (
          <>
            <line x1={-46} y1={-220} x2={-10} y2={-208} stroke={INK} strokeWidth={8.5} strokeLinecap="round" />
            <line x1={46} y1={-220} x2={10} y2={-208} stroke={INK} strokeWidth={8.5} strokeLinecap="round" />
          </>
        )}
        {expr === 'sadDown' && (
          <>
            <line x1={-44} y1={-214} x2={-16} y2={-222} stroke={INK} strokeWidth={7} strokeLinecap="round" />
            <line x1={44} y1={-214} x2={16} y2={-222} stroke={INK} strokeWidth={7} strokeLinecap="round" />
          </>
        )}
      </g>
    );
  };

  const renderMouth = () => {
    switch (expr) {
      case 'amazed':
      case 'frozen':
        return <ellipse cx={0} cy={-158} rx={13} ry={16} fill={INK} />;
      case 'talking':
        return <ellipse cx={0} cy={-158} rx={12} ry={13} fill={INK} />;
      case 'happy':
      case 'gentleSmile':
        return <path d="M -22 -162 Q 0 -142 22 -162" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />;
      case 'bigLaugh':
        return (
          <path
            d="M -28 -166 Q 0 -164 28 -166 C 26 -136 -26 -136 -28 -166 Z"
            fill={INK}
            stroke={INK}
            strokeWidth={5}
            strokeLinejoin="round"
          />
        );
      case 'smirk':
        return <path d="M -16 -160 Q 4 -150 20 -164" fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />;
      case 'grit':
        return (
          <g>
            <rect x={-26} y={-170} width={52} height={24} rx={10} fill="#ffffff" stroke={INK} strokeWidth={7} />
            <line x1={-26} y1={-158} x2={26} y2={-158} stroke={INK} strokeWidth={5} />
            <line x1={-10} y1={-170} x2={-10} y2={-146} stroke={INK} strokeWidth={5} />
            <line x1={10} y1={-170} x2={10} y2={-146} stroke={INK} strokeWidth={5} />
          </g>
        );
      case 'nervous':
        return (
          <path
            d="M -22 -158 Q -14 -166 -6 -158 Q 2 -150 10 -158 Q 18 -166 24 -158"
            fill="none"
            stroke={INK}
            strokeWidth={7.5}
            strokeLinecap="round"
          />
        );
      case 'frown':
      case 'jealous':
      case 'coldNo':
      case 'sadDown':
      case 'angryGlare':
        return <path d="M -18 -154 Q 0 -168 18 -154" fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />;
      case 'painClosed':
        return <ellipse cx={0} cy={-158} rx={11} ry={13} fill={INK} />;
      default:
        return <line x1={-16} y1={-158} x2={16} y2={-158} stroke={INK} strokeWidth={7.5} strokeLinecap="round" />;
    }
  };

  return (
    <g>
      {isMarcos ? renderMarcosEyes() : renderNormalEyes()}
      {renderMouth()}
      {sweat && (
        <path
          d="M 56 -228 C 66 -212 66 -200 56 -200 C 46 -200 46 -212 56 -228 Z"
          fill="#6ec6ff"
          stroke={INK}
          strokeWidth={5}
        />
      )}
    </g>
  );
};

export const Character: React.FC<CharProps> = ({
  who,
  x,
  y,
  scale = 1,
  flip = false,
  expr = 'neutral',
  armPose = 'rest',
  outfit = 'default',
  seated = false,
  walkPhase = 0,
  lookX = 0,
  lookY = 0,
  sweat = false,
  partyHat = false,
  headTilt = 0,
  seed = 1,
}) => {
  const frame = useCurrentFrame();
  const breathe = Math.sin(frame * 0.09 + seed * 2.1) * 2.5;
  const blinkCycle = (frame + seed * 37) % 105;
  const blink = blinkCycle >= 100 && blinkCycle <= 103;

  const isTopHat = who === 'tophat';
  const legLen = isTopHat ? 150 : 122;
  const torsoY = seated ? -22 : -legLen;

  const walkSwing = walkPhase !== 0 ? Math.sin(walkPhase) * 26 : 0;
  const walkBob = walkPhase !== 0 ? Math.abs(Math.cos(walkPhase)) * -10 : 0;

  const headFill =
    expr === 'frozen'
      ? 'url(#frozenHeadGrad)'
      : 'url(#whiteHeadGrad)';

  const renderArms = () => {
    const sy = torsoY - 104;
    switch (armPose) {
      case 'pointUp':
        return (
          <g fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round">
            <path d={`M -44 ${sy} Q -84 ${sy - 46} -70 ${sy - 118}`} />
            <path d={`M 44 ${sy} Q 72 ${sy + 42} 58 ${sy + 86}`} />
          </g>
        );
      case 'wave': {
        const w = Math.sin(frame * 0.35 + seed) * 18;
        return (
          <g fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round">
            <path d={`M -44 ${sy} Q -82 ${sy - 48} ${-72 + w} ${sy - 108}`} />
            <path d={`M 44 ${sy} Q 74 ${sy + 36} 62 ${sy + 78}`} />
          </g>
        );
      }
      case 'present':
        return (
          <g fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round">
            <path d={`M -44 ${sy} Q -86 ${sy + 10} -112 ${sy + 34}`} />
            <path d={`M 44 ${sy} Q 74 ${sy + 40} 62 ${sy + 84}`} />
          </g>
        );
      case 'tipHat':
        return (
          <g fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round">
            <path d={`M -44 ${sy} Q -98 ${sy - 68} -58 ${sy - 142}`} />
            <path d={`M 44 ${sy} Q 76 ${sy + 44} 64 ${sy + 88}`} />
          </g>
        );
      case 'carryCases':
        return (
          <g fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round">
            <path d={`M -44 ${sy} Q -64 ${sy + 46} -58 ${sy + 96}`} />
            <path d={`M 44 ${sy} Q 64 ${sy + 46} 58 ${sy + 96}`} />
          </g>
        );
      case 'clap': {
        const c = Math.abs(Math.sin(frame * 0.45)) * 18;
        return (
          <g fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round">
            <path d={`M -42 ${sy} Q -54 ${sy + 34} ${-10 - c} ${sy + 26}`} />
            <path d={`M 42 ${sy} Q 54 ${sy + 34} ${10 + c} ${sy + 26}`} />
          </g>
        );
      }
      case 'onTable':
        return (
          <g fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round">
            <path d={`M -42 ${sy} Q -74 ${sy + 26} -48 ${sy + 68}`} />
            <path d={`M 42 ${sy} Q 74 ${sy + 26} 48 ${sy + 68}`} />
          </g>
        );
      case 'paddle': {
        const sw = Math.sin(frame * 0.3 + seed) * 20;
        return (
          <g fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round">
            <path d={`M -42 ${sy} Q -76 ${sy + 28} -56 ${sy + 68}`} />
            <path d={`M 42 ${sy} Q 76 ${sy + 10} ${88 + sw * 0.5} ${sy - 14 + sw}`} />
          </g>
        );
      }
      case 'holdPaper':
        return (
          <g fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round">
            <path d={`M -42 ${sy} Q -66 ${sy + 34} -42 ${sy + 62}`} />
            <path d={`M 42 ${sy} Q 76 ${sy - 20} 82 ${sy - 52}`} />
          </g>
        );
      case 'moto':
        return (
          <g fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round">
            <path d={`M -42 ${sy} Q -84 ${sy - 46} -72 ${sy - 102}`} />
            <path d={`M 42 ${sy} Q 78 ${sy + 10} 92 ${sy + 26}`} />
          </g>
        );
      case 'bike':
        return (
          <g fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round">
            <path d={`M -40 ${sy} Q 18 ${sy + 10} 72 ${sy + 24}`} />
            <path d={`M 40 ${sy} Q 68 ${sy + 14} 84 ${sy + 24}`} />
          </g>
        );
      default:
        return (
          <g fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round">
            <path d={`M -44 ${sy} Q -72 ${sy + 42} -56 ${sy + 86}`} />
            <path d={`M 44 ${sy} Q 72 ${sy + 42} 56 ${sy + 86}`} />
          </g>
        );
    }
  };

  return (
    <g transform={`translate(${x}, ${y + walkBob}) scale(${flip ? -scale : scale}, ${scale})`}>
      <defs>
        <radialGradient id="whiteHeadGrad" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="72%" stopColor="#faf7f2" />
          <stop offset="100%" stopColor="#e3ddd4" />
        </radialGradient>
        <radialGradient id="frozenHeadGrad" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#d9f3ff" />
          <stop offset="68%" stopColor="#a8dcf4" />
          <stop offset="100%" stopColor="#72b7dc" />
        </radialGradient>
      </defs>

      {/* Soft contact floor shadow when standing */}
      {!seated && <ellipse cx={0} cy={4} rx={52} ry={12} fill="rgba(26,20,14,0.22)" />}

      {/* Legs */}
      {!seated && (
        <g stroke={INK} strokeWidth={11} strokeLinecap="round" fill="none">
          <path d={`M -20 ${torsoY + 2} Q ${-22 - walkSwing * 0.4} ${torsoY / 2} ${-24 - walkSwing} -4`} />
          <path d={`M 20 ${torsoY + 2} Q ${22 + walkSwing * 0.4} ${torsoY / 2} ${24 + walkSwing} -4`} />
          {/* Little shoes */}
          <path d={`M ${-24 - walkSwing} -4 L ${-38 - walkSwing} -4`} stroke={who === 'tophat' ? INK : '#704436'} strokeWidth={12} />
          <path d={`M ${24 + walkSwing} -4 L ${38 + walkSwing} -4`} stroke={who === 'tophat' ? INK : '#704436'} strokeWidth={12} />
        </g>
      )}

      {/* Arms behind/around torso */}
      {renderArms()}

      {/* Torso */}
      <g transform={`translate(0, ${torsoY + breathe * 0.5})`}>
        <BodyOutfit who={who} outfit={outfit} />
      </g>

      {/* Head + Face + Hair/Hat */}
      <g transform={`translate(0, ${torsoY + breathe}) rotate(${headTilt}, 0, -196)`}>
        <circle cx={0} cy={-196} r={86} fill={headFill} stroke={INK} strokeWidth={11} />
        <FaceFeatures who={who} expr={expr} lookX={lookX} lookY={lookY} blink={blink} sweat={sweat} />
        <HairOrHat who={who} partyHat={partyHat} />
      </g>
    </g>
  );
};
