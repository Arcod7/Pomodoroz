import { readStorage, setStorage } from "./storageAPI";
import SK from "./data/storageKeys";

type DaySnapshot = { hour: string; pomoTypeId: number; pomoType: any }[];
type History = { [day: string]: DaySnapshot };

const dayKey = (d: Date = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;

const readHistory = async (): Promise<History> => {
  const h = await readStorage(SK.history);
  return h && !Array.isArray(h) ? h : {};
};

const snapshot = (dailyData): DaySnapshot =>
  dailyData.map(({ hour, pomoTypeId, pomoType }) => ({
    hour,
    pomoTypeId,
    pomoType: {
      id: pomoType.id,
      title: pomoType.title,
      iconName: pomoType.iconName,
      backgroundColor: pomoType.backgroundColor,
      tasks: pomoType.tasks ?? [],
      doneTaskNumber: pomoType.doneTaskNumber ?? 0,
    },
  }));

async function saveDayToHistory(dailyData) {
  if (!dailyData?.length) return;
  const snap = snapshot(dailyData);
  if (snap.every((s) => s.pomoTypeId == 0)) return;
  const history = await readHistory();
  const today = dayKey();
  const previous = Object.keys(history)
    .filter((k) => k < today)
    .sort()
    .pop();
  if (
    !history[today] &&
    previous &&
    JSON.stringify(history[previous]) == JSON.stringify(snap)
  )
    return;
  if (JSON.stringify(history[today]) == JSON.stringify(snap)) return;
  history[today] = snap;
  await setStorage(SK.history, history);
}

function mainPomo(day: DaySnapshot) {
  const counts: { [id: number]: number } = {};
  day.forEach((s) => s.pomoTypeId != 0 && (counts[s.pomoTypeId] = (counts[s.pomoTypeId] ?? 0) + 1));
  const best = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
  return best ? day.find((s) => s.pomoTypeId == Number(best))!.pomoType : null;
}

function daySummary(day: DaySnapshot) {
  const blocks: { from: string; to: string; pomoType: any }[] = [];
  day.forEach((s, i) => {
    if (s.pomoTypeId == 0) return;
    const end = day[i + 1]?.hour ?? "24h";
    const last = blocks[blocks.length - 1];
    if (last && last.pomoType.id == s.pomoTypeId && last.to == s.hour) last.to = end;
    else blocks.push({ from: s.hour, to: end, pomoType: s.pomoType });
  });
  return blocks;
}

export { dayKey, readHistory, saveDayToHistory, mainPomo, daySummary };
export type { DaySnapshot, History };
