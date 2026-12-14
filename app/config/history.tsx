import AsyncStorage from "@react-native-async-storage/async-storage";
import { setStorage } from "./storageAPI";
import SK from "./data/storageKeys";

type Slot = { id: number; pomoType: any };
type DaySnapshot = Slot[];
type History = { [day: string]: DaySnapshot };

const dayKey = (d: Date = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;

const slotHour = (id: number) =>
  id >= 48 ? "24h" : `${Math.floor(id / 2)}h${id % 2 ? "30" : ""}`;

const normalize = (h: any): History =>
  Object.fromEntries(
    Object.entries(h).map(([k, day]: [string, any]) => [
      k,
      day
        .map((s: any, i: number) => ({ id: s.id ?? i, pomoType: s.pomoType }))
        .filter((s: Slot) => s.pomoType?.id != 0),
    ])
  );

async function loadHistory(): Promise<History> {
  const raw = await AsyncStorage.getItem(SK.history);
  return raw ? normalize(JSON.parse(raw)) : {};
}

const readHistory = () => loadHistory().catch(() => ({} as History));

const snapshot = (dailyData): DaySnapshot =>
  dailyData
    .filter((item) => item.pomoTypeId != 0)
    .map(({ id, pomoType }) => ({
      id,
      pomoType: {
        id: pomoType.id,
        title: pomoType.title,
        iconName: pomoType.iconName,
        backgroundColor: pomoType.backgroundColor,
        tasks: pomoType.tasks ?? [],
        doneTaskNumber: pomoType.doneTaskNumber ?? 0,
      },
    }));

async function saveDayToHistory(dailyData, today = dayKey()) {
  if (!dailyData?.length) return;
  const snap = snapshot(dailyData);
  if (!snap.length) return;
  let history: History;
  try {
    history = await loadHistory();
  } catch {
    return;
  }
  const same = (day?: DaySnapshot) => JSON.stringify(day) == JSON.stringify(snap);
  const previous = Object.keys(history).filter((k) => k < today).sort().pop();
  if (same(history[today]) || (!history[today] && previous && same(history[previous])))
    return;
  history[today] = snap;
  await setStorage(SK.history, history);
}

function mainPomo(day: DaySnapshot) {
  const counts: { [id: number]: number } = {};
  day.forEach((s) => (counts[s.pomoType.id] = (counts[s.pomoType.id] ?? 0) + 1));
  const best = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
  return best ? day.find((s) => s.pomoType.id == Number(best))!.pomoType : null;
}

function daySummary(day: DaySnapshot) {
  const blocks: { from: string; to: string; endId: number; pomoType: any }[] = [];
  [...day].sort((a, b) => a.id - b.id).forEach((s) => {
    const last = blocks[blocks.length - 1];
    if (last && last.pomoType.id == s.pomoType.id && last.endId == s.id) {
      last.endId = s.id + 1;
      last.to = slotHour(s.id + 1);
    } else
      blocks.push({ from: slotHour(s.id), to: slotHour(s.id + 1), endId: s.id + 1, pomoType: s.pomoType });
  });
  return blocks;
}

export { dayKey, readHistory, saveDayToHistory, mainPomo, daySummary, snapshot };
export type { DaySnapshot, History };
