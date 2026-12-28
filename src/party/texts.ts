import { PartyPhase } from './schedule';

/** What the clock says instead of the time. Add inside jokes here, but keep them short. */
const CLOCK_SLIPS = [
  'tijd zat',
  'kwart over wijn',
  'nog eentje dan',
  'half bubbels',
  'is dit aan?',
  'oliebol uur',
  'glas leeg?',
  'polonaise!',
  'bijna. denk ik',
];

const SLIP_INTERVAL_S = 20;
const SLIP_DURATION_S = 6;

/** Now and then the drunk clock says something else than the time. */
export const getClockSlip = (now: Date, { level }: PartyPhase) => {
  if (level < 2) return undefined;

  const seconds =
    now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
  if (seconds % SLIP_INTERVAL_S >= SLIP_DURATION_S) return undefined;

  return CLOCK_SLIPS[
    Math.floor(seconds / SLIP_INTERVAL_S) % CLOCK_SLIPS.length
  ];
};

export const getDateText = (date: string, { kind, level }: PartyPhase) => {
  if (kind === 'fireworks' || kind === 'afterparty') {
    return 'volgend jaar, eindelijk';
  }
  if (level >= 5) return 'iets met december';
  if (level >= 4) return 'dondersdag 31 decembier';
  if (level >= 2) return date.replace('december', 'decembier');
  return date;
};

export const getWeatherRemark = ({ kind, level }: PartyPhase) => {
  if (kind === 'hangover') return 'gordijnen dicht, zachtjes praten';
  if (level >= 5) return 'buiten? welke buiten?';
  if (level >= 4) return 'plaatselijk kans op polonaise';
  if (level >= 3) return 'verwachting: confetti, later katerig';
  if (level >= 2) return 'buiten koud, binnen gezellig';
  if (level >= 1) return 'kans op bubbels: 100%';
  return undefined;
};

export const getLightLabels = ({ level }: PartyPhase) => {
  if (level >= 5) {
    return {
      kitchen: 'Kuiken',
      livingRoom: 'Dansvloer',
      christmasTree: 'Kerstbom?',
      garden: 'Vuurwerkveld',
    };
  }
  if (level >= 3) {
    return {
      kitchen: 'De kroeg',
      livingRoom: 'Woonkramer',
      christmasTree: 'Kestboom',
      garden: 'Frisse neus',
    };
  }
  return {};
};
