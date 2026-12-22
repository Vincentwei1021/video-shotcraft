export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const SHOTS = [
  {
    id: 'invite',
    from: 0,
    duration: 90,
    title: 'El mensaje',
    beat: 'Un mensaje cifrado convierte una noche cualquiera en una invitación.',
  },
  {
    id: 'meet',
    from: 90,
    duration: 90,
    title: 'La puerta 09',
    beat: 'Dos amigos se encuentran en la estación y siguen una señal roja.',
  },
  {
    id: 'alley',
    from: 180,
    duration: 90,
    title: 'El pasaje',
    beat: 'Las luces los guían por un callejón hasta una puerta escondida.',
  },
  {
    id: 'reveal',
    from: 270,
    duration: 90,
    title: 'La sorpresa',
    beat: 'La puerta se abre a una azotea llena de amigos y música.',
  },
  {
    id: 'finale',
    from: 360,
    duration: 90,
    title: 'La noche nos encuentra',
    beat: 'El grupo comparte el amanecer de la ciudad desde la azotea.',
  },
] as const;

export type Shot = (typeof SHOTS)[number];
export type ShotId = Shot['id'];

export const TOTAL_FRAMES = SHOTS.reduce((total, shot) => total + shot.duration, 0);
