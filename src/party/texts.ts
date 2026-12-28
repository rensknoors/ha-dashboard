import { PartyPhase } from './schedule';

/** Verdicts of the guest scan. Add inside jokes here. */
export const SCAN_VERDICTS = [
  '87% bubbels, 13% oliebol. Toegang tot de snacktafel verleend.',
  'Goede voornemens gevonden: 4. Verwachte levensduur: 9 dagen.',
  'Danspasjes gedetecteerd. Beoordeling: dapper.',
  'Glas is leeg. Dit is een kritieke fout.',
  'Persoon herkend als: iemand die "nog eentje dan" zegt.',
  'Poedersuiker op kleding. Ontkennen heeft geen zin.',
  'Nuchterheid: 404 niet gevonden.',
  'Ziet er beter uit dan vorig jaar. Of de camera is beslagen.',
  'Verdacht dicht bij de borrelplank. Beveiliging is ingelicht.',
  'Zangkwaliteit na 23:00: niet aanbevolen.',
];

const CLOCK_SLIPS = [
  'tijd zat',
  'kwart over wijn',
  'half bubbels',
  'bijna. denk ik',
  'oliebol uur',
];

const SLIP_INTERVAL_S = 30;
const SLIP_DURATION_S = 4;

/** Now and then the drunk clock says something else than the time. */
export const getClockSlip = (now: Date, { level }: PartyPhase) => {
  if (level < 3) return undefined;

  const seconds =
    now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
  if (seconds % SLIP_INTERVAL_S >= SLIP_DURATION_S) return undefined;

  return CLOCK_SLIPS[
    Math.floor(seconds / SLIP_INTERVAL_S) % CLOCK_SLIPS.length
  ];
};

export const getDateText = (date: string, { kind, level }: PartyPhase) => {
  if (kind === 'afterparty') return 'volgend jaar, eindelijk';
  if (level >= 5) return 'iets met december';
  if (level >= 4) return 'dondersdag 31 decembier';
  if (level >= 2) return date.replace('december', 'decembier');
  return date;
};

export const getWeatherRemark = ({ kind, level }: PartyPhase) => {
  if (kind === 'hangover') return 'gordijnen dicht, zachtjes praten';
  if (level >= 5) return 'buiten? welke buiten?';
  if (level >= 4) return 'plaatselijk kans op polonaise';
  if (level >= 2) return 'buiten koud, binnen gezellig';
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
