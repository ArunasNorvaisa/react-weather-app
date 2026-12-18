import type { ReactNode } from 'react';
import { DATE_TIME_OPTIONS, assetUrl, getTime } from '../lib/format';

interface Props {
  sunrise?: number | undefined;
  sunset?: number | undefined;
  timeNow: number;
  timezone: string;
  children?: ReactNode;
}

const BORDER_PX = 4;
const SUN_PX = 28;

/**
 * Position of the sun on the arc as unit-circle coordinates:
 * `cos` -1 (sunrise, left) .. 1 (sunset, right), `sin` 0 (horizon) .. 1 (zenith).
 */
function sunPosition(now: number, sunrise?: number, sunset?: number): { cos: number; sin: number } {
  if (sunrise === undefined || sunset === undefined) return { cos: 0, sin: 1 }; // white night
  if (now <= sunrise) return { cos: -1, sin: 0 }; // parked at the left foot
  if (now >= sunset) return { cos: 1, sin: 0 };
  const angle = ((sunset - now) / (sunset - sunrise)) * Math.PI;
  return { cos: Math.cos(angle), sin: Math.sin(angle) };
}

export default function SunCycle({ sunrise, sunset, timeNow, timezone, children }: Props) {
  const timeOptions = { ...DATE_TIME_OPTIONS.time.noSeconds12hours, timeZone: timezone };
  const { cos, sin } = sunPosition(timeNow, sunrise, sunset);
  // The arc's line is centred BORDER_PX / 2 inside its box, and the sun rides on that line.
  const inset = BORDER_PX / 2;

  return (
    // From `sm` up: a 2:1 box holding a semicircle - 600px on wide screens, 50vw below that.
    // `@container` lets the text inside scale with the arc (cqw units). Below `sm` it is plain flow.
    <div className="@container relative w-full sm:mb-24 sm:aspect-[2/1] sm:w-[clamp(18rem,50vw,37.5rem)]">
      <div
        className="absolute inset-0 hidden rounded-t-full border-yellow-300 sm:block"
        style={{ borderWidth: BORDER_PX, borderBottomWidth: 0 }}
      />
      <img
        src={assetUrl('images/icons/sun.svg')}
        alt="Sun"
        className="absolute hidden sm:block"
        style={{
          width: SUN_PX,
          height: SUN_PX,
          left: `calc(50% + ${cos} * (50% - ${inset}px) - ${SUN_PX / 2}px)`,
          bottom: `calc(${sin} * (100% - ${inset}px) - ${SUN_PX / 2}px)`
        }}
      />
      {/* Icon row (hidden together with the arc below sm): sm:-inset-x-3 centres each 28px icon under an arc foot; sm:mt-5 keeps it clear of the parked sun. */}
      <div className="hidden justify-between text-base sm:absolute sm:-inset-x-3 sm:top-full sm:mt-5 sm:flex">
        <span className="flex items-center gap-1.5">
          <img src={assetUrl('images/icons/sunrise.svg')} alt="Sunrise" className="w-7" />
          {sunrise ? getTime(sunrise, timeOptions) : 'White night'}
        </span>
        <span className="flex items-center gap-1.5">
          {sunset ? getTime(sunset, timeOptions) : 'White night'}
          <img src={assetUrl('images/icons/sunset.svg')} alt="Sunset" className="w-7" />
        </span>
      </div>
      <div className="flex flex-col items-center gap-0.5 py-3 sm:absolute sm:inset-x-0 sm:-bottom-6 sm:py-0">
        {children}
      </div>
    </div>
  );
}
