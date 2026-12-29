import type { FC } from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { SHOTS, type Shot, type ShotId } from './timeline';

const INK = '#070911';
const CYAN = '#8cecff';
const RED = '#ff4166';
const IVORY = '#f6f1e8';

const easeOut = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

const CITY = [
  { x: 0, w: 190, h: 410 },
  { x: 170, w: 230, h: 560 },
  { x: 375, w: 170, h: 360 },
  { x: 525, w: 270, h: 650 },
  { x: 780, w: 185, h: 455 },
  { x: 945, w: 235, h: 590 },
  { x: 1160, w: 185, h: 390 },
  { x: 1320, w: 280, h: 615 },
  { x: 1575, w: 185, h: 460 },
  { x: 1740, w: 220, h: 535 },
];

const CityBackdrop: FC<{ frame: number; prefix: string; glow?: string }> = ({
  frame,
  prefix,
  glow = RED,
}) => (
  <>
    <defs>
      <linearGradient id={`${prefix}-sky`} x2="0" y2="1">
        <stop offset="0" stopColor="#080b17" />
        <stop offset=".58" stopColor="#121222" />
        <stop offset="1" stopColor="#291421" />
      </linearGradient>
      <radialGradient id={`${prefix}-haze`} cx=".54" cy=".58" r=".65">
        <stop offset="0" stopColor={glow} stopOpacity=".25" />
        <stop offset="1" stopColor={glow} stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${prefix}-street`} x2="0" y2="1">
        <stop offset="0" stopColor="#201a28" />
        <stop offset="1" stopColor="#05070c" />
      </linearGradient>
    </defs>
    <rect width="1920" height="1080" fill={`url(#${prefix}-sky)`} />
    <rect width="1920" height="900" fill={`url(#${prefix}-haze)`} />
    {[125, 245, 380, 520, 670, 825, 1010, 1195, 1390, 1570, 1765].map((x, i) => (
      <circle key={`star-${i}`} cx={x} cy={95 + ((i * 43) % 310)} r={i % 3 === 0 ? 2 : 1.3} fill="#d9e8ff" opacity=".34" />
    ))}
    {CITY.map((building, index) => {
      const top = 820 - building.h;
      const columns = Math.floor(building.w / 42);
      const rows = Math.floor(building.h / 54);
      return (
        <g key={`building-${index}`}>
          <rect x={building.x} y={top} width={building.w} height={building.h} fill={index % 2 ? '#0c101c' : '#101321'} />
          <path d={`M${building.x} ${top}h${building.w}`} stroke="#34334a" strokeOpacity=".58" strokeWidth="3" />
          {Array.from({ length: columns * rows }, (_, lightIndex) => {
            const column = lightIndex % columns;
            const row = Math.floor(lightIndex / columns);
            if ((column * 7 + row * 3 + index) % 5 > 1) return null;
            return (
              <rect
                key={`window-${lightIndex}`}
                x={building.x + 14 + column * 42}
                y={top + 22 + row * 54}
                width="7"
                height="17"
                fill={(lightIndex + index) % 4 === 0 ? RED : CYAN}
                opacity={(lightIndex + index) % 4 === 0 ? '.42' : '.28'}
              />
            );
          })}
        </g>
      );
    })}
    <path d="M0 820H1920V1080H0Z" fill={`url(#${prefix}-street)`} />
    <path d="M0 831H1920" stroke="#f36380" strokeOpacity=".18" strokeWidth="3" />
    <path d={`M0 ${955 + (frame % 36)}h1920`} stroke="#82e6ff" strokeOpacity=".07" strokeWidth="2" />
  </>
);

const Rain: FC<{ frame: number; opacity?: number }> = ({ frame, opacity = 0.28 }) => (
  <g stroke="#c5eaff" strokeWidth="2" opacity={opacity}>
    {Array.from({ length: 44 }, (_, index) => {
      const x = (index * 173 + 37) % 1940;
      const y = ((index * 127 + frame * 15) % 1260) - 100;
      return <line key={`rain-${index}`} x1={x} y1={y} x2={x - 24} y2={y + 84} />;
    })}
  </g>
);

const Figure: FC<{
  x: number;
  y: number;
  scale?: number;
  accent?: string;
  frame: number;
  dancing?: boolean;
}> = ({ x, y, scale = 1, accent = CYAN, frame, dancing = false }) => {
  const sway = Math.sin(frame / 12 + x / 500) * (dancing ? 8 : 2);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="-5" rx="86" ry="15" fill="#020308" opacity=".62" />
      <g transform={`rotate(${sway} 0 -190)`}>
        <path d="M-26-398Q0-421 26-398L41-342L74-97L47-57L31-208L18-32H-25L-20-204L-49-58L-78-89L-43-346Z" fill="#090b13" />
        <path d="M-38-352L-75-288L-93-186L-72-175L-31-279" fill="#101321" />
        <path d="M38-352L74-295L92-214L69-200L28-281" fill="#101321" />
        <path d="M-31-388Q0-408 31-388" fill="none" stroke={accent} strokeOpacity=".76" strokeWidth="4" />
        <circle cx="0" cy="-449" r="52" fill="#090b13" />
        <path d="M-46-466Q0-510 47-463" fill="none" stroke={accent} strokeOpacity=".82" strokeWidth="4" />
        <path d="M-24-31L-30-8H6L10-30M18-32L20-8H56L48-33" fill="#05060b" />
      </g>
      {dancing && (
        <path
          d="M-70-350L-126-464L-142-548M70-350L130-460L150-537"
          fill="none"
          stroke={accent}
          strokeWidth="18"
          strokeLinecap="round"
          opacity=".78"
          transform={`rotate(${sway * 1.7} 0 -350)`}
        />
      )}
    </g>
  );
};

const Phone = ({ frame }: { frame: number }) => {
  const lift = (1 - easeOut(frame, 5, 24)) * 70;
  const pulse = 0.55 + Math.sin(frame / 5) * 0.18;
  return (
    <g transform={`translate(0 ${lift})`}>
      <rect x="1120" y="185" width="510" height="770" rx="62" fill="#020308" stroke="#8f9cae" strokeOpacity=".5" strokeWidth="4" />
      <rect x="1142" y="208" width="466" height="724" rx="44" fill="#121622" />
      <rect x="1308" y="222" width="138" height="17" rx="9" fill="#03050a" />
      <text x="1180" y="281" fill="#d9e1eb" fontSize="22" fontWeight="600">23:17</text>
      <circle cx="1537" cy="270" r="5" fill="#d9e1eb" />
      <circle cx="1554" cy="270" r="5" fill="#d9e1eb" />
      <path d="M1573 264h20v13h-20z" fill="none" stroke="#d9e1eb" strokeWidth="2" />
      <path d="M1593 268h4v5h-4" fill="#d9e1eb" />
      <path d="M1162 315h425" stroke="#38404f" strokeWidth="2" />
      <circle cx="1193" cy="366" r="30" fill="#452033" />
      <path d="M1178 367h30M1193 352v30" stroke={RED} strokeWidth="4" />
      <text x="1240" y="364" fill="#f3f0e9" fontSize="28" fontWeight="700">Mara</text>
      <text x="1240" y="394" fill="#8f99a9" fontSize="19">en línea ahora</text>
      <rect x="1172" y="445" width="350" height="95" rx="25" fill="#252c39" />
      <text x="1200" y="485" fill="#f3f0e9" fontSize="24">¿Sigues despierto?</text>
      <text x="1200" y="516" fill="#f3f0e9" fontSize="24">Mira hacia arriba.</text>
      <rect x="1257" y="563" width="329" height="110" rx="25" fill="#4a2538" />
      <text x="1284" y="605" fill="#fff2ed" fontSize="24">¿Puerta 09?</text>
      <text x="1284" y="638" fill="#fff2ed" fontSize="24">Sigue el reflejo rojo.</text>
      <rect x="1172" y="704" width="414" height="159" rx="28" fill="#0b1019" stroke="#333d4e" strokeWidth="2" />
      <path d="M1202 824L1278 780L1360 810L1450 745L1550 778" fill="none" stroke={RED} strokeWidth="5" strokeDasharray="9 10" />
      <circle cx="1202" cy="824" r="10" fill={CYAN} />
      <circle cx="1550" cy="778" r="17" fill={RED} opacity={pulse} />
      <circle cx="1550" cy="778" r="31" fill="none" stroke={RED} strokeOpacity={pulse} strokeWidth="3" />
      <text x="1192" y="760" fill="#aab4c2" fontSize="18" letterSpacing="3">A 3 CALLES</text>
      <rect x="1249" y="893" width="252" height="8" rx="4" fill="#858d9a" opacity=".65" />
    </g>
  );
};

const InviteScene: FC<{ frame: number }> = ({ frame }) => (
  <svg viewBox="0 0 1920 1080" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" fontFamily="Arial, Helvetica, sans-serif">
    <CityBackdrop frame={frame} prefix="invite" glow="#f23359" />
    <rect width="1920" height="1080" fill="#050711" opacity=".3" />
    <Rain frame={frame} />
    <text x="142" y="170" fill={RED} fontSize="25" fontWeight="700" letterSpacing="8">23:17  /  ÚLTIMO TREN</text>
    <text x="142" y="365" fill={IVORY} fontSize="72" fontWeight="700" letterSpacing="-2">UNA INVITACIÓN</text>
    <text x="142" y="458" fill={IVORY} fontSize="72" fontWeight="700" letterSpacing="-2">SIN DESTINO.</text>
    <path d="M144 510H523" stroke={RED} strokeWidth="4" />
    <text x="144" y="568" fill="#b5bdcc" fontSize="25" letterSpacing="4">EL PLAN APARECE EN LA PANTALLA.</text>
    <g opacity={easeOut(frame, 14, 33)}>
      <circle cx="880" cy="754" r="110" fill="#f52c57" opacity=".12" />
      <path d="M800 830L864 768L920 785L1015 675" stroke={RED} strokeOpacity=".7" strokeWidth="6" fill="none" strokeDasharray="7 14" />
      <circle cx="1015" cy="675" r="15" fill={RED} />
    </g>
    <Phone frame={frame} />
    <rect x="0" y="0" width="1920" height="1080" fill="#08101c" opacity=".08" />
  </svg>
);

const MeetScene: FC<{ frame: number }> = ({ frame }) => {
  const leftX = interpolate(frame, [0, 26], [500, 720], { extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const rightX = interpolate(frame, [0, 30], [1410, 1095], { extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const link = easeOut(frame, 40, 62);
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" fontFamily="Arial, Helvetica, sans-serif">
      <CityBackdrop frame={frame} prefix="meet" glow="#3f7ea9" />
      <rect width="1920" height="1080" fill="#060911" opacity=".4" />
      <path d="M0 828H1920V1080H0Z" fill="#080b12" />
      <path d="M0 846H1920" stroke="#8beaff" strokeOpacity=".22" strokeWidth="3" />
      <path d="M180 930L710 860M1730 930L1210 860" stroke="#eaf3ff" strokeOpacity=".14" strokeWidth="5" />
      <path d="M300 1000L765 872M1620 1000L1155 872" stroke="#eaf3ff" strokeOpacity=".12" strokeWidth="4" />
      <rect x="1120" y="408" width="470" height="390" fill="#080b12" stroke="#414357" strokeWidth="4" />
      <path d="M1120 460H1590M1150 492V798M1560 492V798" stroke="#242b3a" strokeWidth="12" />
      <path d="M1210 800L1265 622H1440L1502 800Z" fill="#02040a" />
      <path d="M1250 632H1450" stroke="#55dcf4" strokeOpacity=".72" strokeWidth="5" />
      <rect x="1268" y="330" width="270" height="92" rx="12" fill="#111521" stroke={RED} strokeWidth="4" />
      <text x="1403" y="390" fill={IVORY} textAnchor="middle" fontSize="37" fontWeight="700" letterSpacing="7">PUERTA 09</text>
      <path d="M1402 423V507" stroke={RED} strokeWidth="4" strokeDasharray="7 11" opacity=".8" />
      <circle cx="1402" cy="520" r="15" fill={RED} opacity={0.45 + Math.sin(frame / 5) * 0.2} />
      <text x="142" y="164" fill={CYAN} fontSize="24" fontWeight="700" letterSpacing="8">COORDENADAS: PUERTA 09</text>
      <text x="142" y="262" fill={IVORY} fontSize="58" fontWeight="700">LLEGAR A CIEGAS.</text>
      <text x="142" y="326" fill="#b5bdcc" fontSize="25" letterSpacing="4">RECONOCERSE AL INSTANTE.</text>
      <Figure x={leftX} y={990} scale={0.92} accent={CYAN} frame={frame} />
      <Figure x={rightX} y={990} scale={0.94} accent={RED} frame={frame + 8} />
      <g opacity={link}>
        <path d="M774 618Q910 554 1030 617" fill="none" stroke={CYAN} strokeWidth="5" strokeDasharray="8 12" />
        <circle cx="902" cy="589" r="54" fill="none" stroke={IVORY} strokeOpacity=".66" strokeWidth="2" />
        <path d="M882 590l15 15 31-36" fill="none" stroke={IVORY} strokeWidth="5" strokeLinecap="round" />
      </g>
      <Rain frame={frame} opacity={0.17} />
    </svg>
  );
};

const AlleyScene: FC<{ frame: number }> = ({ frame }) => {
  const approach = easeOut(frame, 5, 78);
  const doorPulse = 0.58 + Math.sin(frame / 7) * 0.14;
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" fontFamily="Arial, Helvetica, sans-serif">
      <CityBackdrop frame={frame} prefix="alley" glow="#542240" />
      <rect width="1920" height="1080" fill="#040610" opacity=".54" />
      <path d="M0 180L790 475V805L0 1080ZM1920 160L1125 475V805L1920 1080Z" fill="#090b14" />
      <path d="M0 180L790 475M1920 160L1125 475" stroke="#252437" strokeWidth="12" />
      <path d="M0 315L790 530M1920 300L1125 530" stroke="#242337" strokeWidth="5" />
      <path d="M0 1080L815 795M1920 1080L1105 795" stroke="#252333" strokeWidth="6" />
      <path d="M0 1000L835 810M1920 1000L1085 810" stroke="#ff4166" strokeOpacity=".18" strokeWidth="4" />
      <path d="M0 0H1920V166L1125 470H790L0 170Z" fill="#050710" opacity=".68" />
      <path d="M1420 495V842H1616V495Z" fill="#190d19" stroke={RED} strokeOpacity=".85" strokeWidth="5" />
      <path d="M1442 518V818H1594V518Z" fill="#080911" />
      <circle cx="1574" cy="678" r="8" fill={IVORY} />
      <path d="M1400 472H1635" stroke={RED} strokeWidth="8" opacity={doorPulse} />
      <path d="M1454 474L1508 434H1576L1613 474" fill="none" stroke={RED} strokeWidth="4" opacity=".7" />
      <path d="M945 941Q1120 852 1444 742" fill="none" stroke={RED} strokeWidth="5" strokeDasharray="3 15" opacity=".8" />
      <path d="M1008 946L1060 895L1110 930L1170 872" fill="none" stroke={CYAN} strokeWidth="3" strokeOpacity=".55" />
      <Figure x={720 + approach * 140} y={985} scale={0.77} accent={CYAN} frame={frame} />
      <Figure x={1010 + approach * 115} y={985} scale={0.79} accent={RED} frame={frame + 11} />
      <text x="142" y="162" fill={RED} fontSize="24" fontWeight="700" letterSpacing="8">SIGUE EL REFLEJO ROJO</text>
      <text x="142" y="252" fill={IVORY} fontSize="58" fontWeight="700">TRES CALLES.</text>
      <text x="142" y="318" fill="#b5bdcc" fontSize="25" letterSpacing="5">CERO PISTAS.</text>
      <text x="1520" y="884" fill={RED} fontSize="18" fontWeight="700" letterSpacing="5" textAnchor="middle">ARRIBA</text>
      <Rain frame={frame} opacity={0.22} />
    </svg>
  );
};

const RevealScene: FC<{ frame: number }> = ({ frame }) => {
  const bloom = easeOut(frame, 5, 28);
  const lights = [
    { x: 220, y: 120, color: RED },
    { x: 535, y: 185, color: CYAN },
    { x: 860, y: 128, color: '#ffc16d' },
    { x: 1180, y: 170, color: RED },
    { x: 1510, y: 122, color: CYAN },
    { x: 1770, y: 194, color: '#ffc16d' },
  ];
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" fontFamily="Arial, Helvetica, sans-serif">
      <CityBackdrop frame={frame} prefix="reveal" glow="#d24185" />
      <rect width="1920" height="1080" fill="#10091a" opacity=".15" />
      <path d="M0 812H1920V1080H0Z" fill="#080910" />
      <path d="M0 825H1920" stroke="#f04b7a" strokeOpacity=".4" strokeWidth="4" />
      <path d="M0 898H1920" stroke="#293143" strokeWidth="4" />
      <path d="M80 164Q960 360 1840 164" fill="none" stroke="#aab4c2" strokeOpacity=".4" strokeWidth="3" />
      {lights.map((light, index) => (
        <g key={`lamp-${index}`}>
          <path d={`M${light.x} ${light.y - 15}v55`} stroke="#75758a" strokeWidth="3" />
          <circle cx={light.x} cy={light.y + 44} r={13 + (index % 2) * 3} fill={light.color} opacity={bloom * (0.65 + Math.sin(frame / 5 + index) * 0.15)} />
          <circle cx={light.x} cy={light.y + 44} r="54" fill={light.color} opacity={bloom * 0.12} />
        </g>
      ))}
      <path d="M0 110H1920" stroke="#d9d4db" strokeOpacity=".25" strokeWidth="3" />
      <path d="M430 870L650 530L900 870M1050 870L1290 510L1535 870" fill="none" stroke="#f2bc77" strokeOpacity={bloom * 0.4} strokeWidth="5" />
      <rect x="600" y="390" width="720" height="260" rx="22" fill="#0b0d17" stroke="#ff4374" strokeWidth="5" opacity={bloom} />
      <rect x="630" y="420" width="660" height="200" rx="14" fill="#14101d" opacity={bloom} />
      <path d="M635 617L1285 423" stroke="#f4a1b3" strokeOpacity={bloom * 0.17} strokeWidth="75" />
      <text x="960" y="508" fill={IVORY} textAnchor="middle" fontSize="30" fontWeight="700" letterSpacing="10" opacity={bloom}>NO ERA UN LUGAR.</text>
      <text x="960" y="568" fill="#ffb5c5" textAnchor="middle" fontSize="25" letterSpacing="8" opacity={bloom}>ERA SU GENTE.</text>
      <Figure x={560} y={1010} scale={0.78} accent={CYAN} frame={frame + 7} dancing />
      <Figure x={805} y={1005} scale={0.7} accent={RED} frame={frame + 14} dancing />
      <Figure x={1110} y={1010} scale={0.75} accent="#ffc16d" frame={frame + 19} dancing />
      <Figure x={1375} y={1015} scale={0.8} accent={CYAN} frame={frame + 4} dancing />
      <g opacity={bloom}>
        <circle cx="1550" cy="680" r="165" fill="#fc3d76" opacity=".18" />
        <circle cx="1550" cy="680" r="86" fill="none" stroke="#ff7290" strokeWidth="4" />
        <path d="M1510 680h80M1550 640v80" stroke="#ffc2ce" strokeWidth="5" />
      </g>
    </svg>
  );
};

const FinaleScene: FC<{ frame: number }> = ({ frame }) => {
  const reveal = easeOut(frame, 8, 28);
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" fontFamily="Arial, Helvetica, sans-serif">
      <CityBackdrop frame={frame} prefix="finale" glow="#415e92" />
      <rect width="1920" height="1080" fill="#030610" opacity=".28" />
      <path d="M0 795H1920" stroke="#bce9ff" strokeOpacity=".19" strokeWidth="3" />
      <path d="M0 870H1920V1080H0Z" fill="#060810" />
      <path d="M0 875H1920" stroke="#e94a70" strokeOpacity=".5" strokeWidth="5" />
      <path d="M250 875V1030M1670 875V1030" stroke="#323749" strokeWidth="12" />
      <path d="M250 945H1670" stroke="#303545" strokeWidth="9" />
      <Figure x={555} y={1045} scale={0.58} accent={CYAN} frame={frame} />
      <Figure x={780} y={1045} scale={0.63} accent={RED} frame={frame + 4} />
      <Figure x={1010} y={1045} scale={0.57} accent="#ffc16d" frame={frame + 9} />
      <Figure x={1237} y={1045} scale={0.63} accent={CYAN} frame={frame + 14} />
      <Figure x={1455} y={1045} scale={0.58} accent={RED} frame={frame + 18} />
      <g opacity={reveal}>
        <text x="960" y="370" fill={CYAN} textAnchor="middle" fontSize="23" fontWeight="700" letterSpacing="10">AVENTURA SOCIAL · 23:17</text>
        <text x="960" y="490" fill={IVORY} textAnchor="middle" fontSize="76" fontWeight="700" letterSpacing="-1">LA NOCHE NOS</text>
        <text x="960" y="590" fill={IVORY} textAnchor="middle" fontSize="91" fontWeight="700" letterSpacing="-2">ENCUENTRA</text>
        <path d="M670 638H1250" stroke={RED} strokeWidth="4" />
        <text x="960" y="704" fill="#bcc5d4" textAnchor="middle" fontSize="23" letterSpacing="7">UNA PEQUEÑA AVENTURA SOCIAL</text>
      </g>
    </svg>
  );
};

const SCENES: Record<ShotId, FC<{ frame: number }>> = {
  invite: InviteScene,
  meet: MeetScene,
  alley: AlleyScene,
  reveal: RevealScene,
  finale: FinaleScene,
};

const ShotLayer: FC<{ shot: Shot }> = ({ shot }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 7, shot.duration - 8, shot.duration - 1], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });
  const Scene = SCENES[shot.id];

  return (
    <AbsoluteFill style={{ opacity }}>
      <Scene frame={frame} />
    </AbsoluteFill>
  );
};

export const Nocturna: FC = () => (
  <AbsoluteFill style={{ backgroundColor: INK }}>
    {SHOTS.map((shot) => (
      <Sequence key={shot.id} from={shot.from} durationInFrames={shot.duration}>
        <ShotLayer shot={shot} />
      </Sequence>
    ))}
    <Audio
      src={staticFile('audio/tonight-hiphop.mp3')}
      volume={(frame) =>
        interpolate(frame, [0, 18, 430, 447], [0, 0.28, 0.28, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.inOut(Easing.quad),
        })
      }
    />
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        backgroundImage:
          'radial-gradient(ellipse at center, transparent 42%, rgba(0,0,0,.62) 100%), repeating-linear-gradient(0deg, transparent 0 3px, rgba(255,255,255,.018) 4px)',
      }}
    />
  </AbsoluteFill>
);
