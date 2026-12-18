import { DATE_TIME_OPTIONS, getDate, getTime } from '../lib/format';

const { noSeconds24hours } = DATE_TIME_OPTIONS.time;
const { weekdayOnly } = DATE_TIME_OPTIONS.date;

export default function DateSeparator({ unixTime, timezone }: { unixTime: number; timezone: string }) {
  if (getTime(unixTime, { ...noSeconds24hours, timeZone: timezone }) !== '00:00') return null;

  return (
    <div className="mr-2 bg-lime-400 pt-2.5 pr-px pb-2.5 pl-px text-[13.25px] leading-[normal] text-black uppercase [writing-mode:vertical-rl]">
      {getDate(unixTime, { ...weekdayOnly, timeZone: timezone })}
    </div>
  );
}
