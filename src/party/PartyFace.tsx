import { usePartyPhase } from './usePartyPhase';

/** Turns the clock into a guest, whose eyes tell how the evening is going. */
export const PartyFace = () => {
  const { kind, level } = usePartyPhase();
  if (kind === 'sober') return null;

  return (
    <span aria-hidden data-testid="party-face" className="party-face">
      {level >= 2 && (
        <svg viewBox="0 0 80 90" className="party-hat">
          <path d="M40 12 72 86H8Z" fill="#dc4b8b" />
          <path d="M31 33 54 45 59 56 25 47Z" fill="#f5c451" />
          <path d="M19 60 65 70 72 86 14 73Z" fill="#5aa9e6" />
          <circle cx="40" cy="12" r="10" fill="#fff" />
        </svg>
      )}
      <span className="party-eye" />
      <span className="party-eye" />
    </span>
  );
};
