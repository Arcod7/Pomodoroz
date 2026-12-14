import React, { useContext, useEffect, useMemo, useState } from "react";
import { Alert, ScrollView, TouchableOpacity, View } from "react-native";
import Modal from "react-native-modal";
import { Button } from "react-native-paper";
import pSBC from "shade-blend-color";
import ModalContainer from "../components/ModalContainer";
import AppText from "../components/AppText";
import AppButton from "../components/AppButton";
import Icon from "../components/Icon";
import colors from "../config/colors";
import { screenWidth } from "../config/utils";
import { ThemeContext } from "../../context-store/context";
import {
  DaySnapshot,
  History,
  dayKey,
  daySummary,
  mainPomo,
  readHistory,
} from "../config/history";

const MONTHS = {
  french: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
  english: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};
const WEEKDAYS = { french: ["L", "M", "M", "J", "V", "S", "D"], english: ["M", "T", "W", "T", "F", "S", "S"] };
const GAP = 6;
const CELL = Math.floor((screenWidth - 24 - GAP * 6) / 7);

export default function CalendarModal({
  isVisible,
  onClose,
  onReuseDay,
}: {
  isVisible: boolean;
  onClose: () => void;
  onReuseDay: (day: DaySnapshot) => void;
}) {
  const { theme, language } = useContext(ThemeContext);
  const lang = language == "french" ? "french" : "english";
  const c = colors(theme);
  const [history, setHistory] = useState<History>({});
  const [month, setMonth] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (!isVisible) return;
    readHistory().then((h) => {
      setHistory(h);
      const today = dayKey();
      setSelected(h[today] ? today : Object.keys(h).sort().pop() ?? null);
    });
  }, [isVisible]);

  const cells = useMemo(() => {
    const first = (month.getDay() + 6) % 7;
    const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    return [
      ...Array(first).fill(null),
      ...Array.from({ length: days }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)),
    ];
  }, [month]);

  const today = dayKey();
  const selectedDay = selected ? history[selected] : null;
  const recordedThisMonth = cells.filter((d) => d && history[dayKey(d)]).length;

  const tint = (color: string) =>
    theme == "light" ? pSBC(0.4, color)! : c.surface(4)!;

  const shiftMonth = (n: number) =>
    setMonth((m) => new Date(m.getFullYear(), m.getMonth() + n, 1));

  const formatSelected = (key: string) => {
    const [y, m, d] = key.split("-").map(Number);
    const date = new Date(y, m - 1, d);
    return date.toLocaleDateString(lang == "french" ? "fr-FR" : "en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  };

  const reuse = () =>
    Alert.alert(
      lang == "french" ? "Réutiliser cette journée ?" : "Reuse this day?",
      lang == "french"
        ? "Ta journée d'aujourd'hui sera remplacée par celle-ci."
        : "Today's plan will be replaced by this one.",
      [
        { text: lang == "french" ? "Annuler" : "Cancel" },
        {
          text: lang == "french" ? "Réutiliser" : "Reuse",
          onPress: () => {
            onReuseDay(selectedDay!);
            onClose();
          },
        },
      ],
      { cancelable: true }
    );

  return (
    <Modal
      isVisible={isVisible}
      backdropOpacity={0.6}
      style={{ margin: 0 }}
      useNativeDriverForBackdrop
      onBackButtonPress={onClose}
    >
      <ModalContainer
        title={lang == "french" ? "Calendrier" : "Calendar"}
        onClosePress={onClose}
      >
        <ScrollView contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 30 }}>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
            <AppButton iconName="chevron-left" iconSize={40} iconColor={c.onSurface} onPress={() => shiftMonth(-1)} />
            <View style={{ alignItems: "center" }}>
              <AppText style={{ color: c.onSurface, fontSize: 20, fontWeight: "bold" }}>
                {MONTHS[lang][month.getMonth()]} {month.getFullYear()}
              </AppText>
              <AppText style={{ color: c.onSurfaceMediumEmphasis, fontSize: 13 }}>
                {recordedThisMonth}{" "}
                {lang == "french"
                  ? recordedThisMonth > 1 ? "jours enregistrés" : "jour enregistré"
                  : recordedThisMonth > 1 ? "days recorded" : "day recorded"}
              </AppText>
            </View>
            <AppButton iconName="chevron-right" iconSize={40} iconColor={c.onSurface} onPress={() => shiftMonth(1)} />
          </View>

          <View style={{ flexDirection: "row", marginTop: 12, marginBottom: 4 }}>
            {WEEKDAYS[lang].map((w, i) => (
              <AppText
                key={i}
                style={{ width: CELL, marginRight: i < 6 ? GAP : 0, textAlign: "center", color: c.onSurfaceDisabled, fontSize: 13 }}
              >
                {w}
              </AppText>
            ))}
          </View>

          <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
            {cells.map((d, i) => {
              const style = { width: CELL, height: CELL, marginRight: i % 7 < 6 ? GAP : 0, marginBottom: GAP };
              if (!d) return <View key={i} style={style} />;
              const key = dayKey(d);
              const day = history[key];
              const pomo = day && mainPomo(day);
              const isSelected = key == selected;
              return (
                <TouchableOpacity
                  key={i}
                  disabled={!day}
                  activeOpacity={0.7}
                  onPress={() => setSelected(key)}
                  style={[
                    style,
                    {
                      borderRadius: 12,
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: pomo ? tint(pomo.backgroundColor) : "transparent",
                    },
                    pomo && theme == "dark" && { borderWidth: 2, borderColor: pomo.backgroundColor },
                    key == today && { borderWidth: 2, borderColor: c.primary },
                    isSelected && { borderWidth: 3, borderColor: c.secondary },
                  ]}
                >
                  {pomo ? (
                    <>
                      <Icon name={pomo.iconName} size={CELL * 0.7} color={theme == "light" ? c.black : c.white} />
                      <AppText
                        style={{ position: "absolute", top: 2, left: 5, fontSize: 10, fontWeight: "bold", color: theme == "light" ? c.black : c.white }}
                      >
                        {d.getDate()}
                      </AppText>
                    </>
                  ) : (
                    <AppText style={{ color: key > today ? c.onSurfaceLight : c.onSurfaceDisabled, fontSize: 15 }}>
                      {d.getDate()}
                    </AppText>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          {selectedDay ? (
            <View style={{ marginTop: 14, padding: 14, borderRadius: 20, backgroundColor: c.surface(16)! }}>
              <AppText style={{ color: c.onSurface, fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
                {formatSelected(selected!)}
              </AppText>
              {daySummary(selectedDay).map((b, i) => (
                <View key={i} style={{ flexDirection: "row", alignItems: "center", marginBottom: 8 }}>
                  <Icon
                    name={b.pomoType.iconName}
                    size={40}
                    backgroundColor={tint(b.pomoType.backgroundColor)}
                    borderWidth={theme == "dark" ? 2 : 0}
                    borderColor={b.pomoType.backgroundColor}
                    color={theme == "light" ? c.black : c.white}
                  />
                  <AppText style={{ color: c.onSurfaceMediumEmphasis, width: 105, marginLeft: 10 }}>
                    {b.from} – {b.to}
                  </AppText>
                  <AppText style={{ color: c.onSurface, flex: 1 }} numberOfLines={1}>
                    {b.pomoType.title}
                    {b.pomoType.tasks?.length
                      ? `  ·  ${b.pomoType.tasks.filter((t) => t.done).length}/${b.pomoType.tasks.length}`
                      : ""}
                  </AppText>
                </View>
              ))}
              {selected != today && (
                <Button
                  mode="contained"
                  icon="content-copy"
                  buttonColor={c.primary}
                  textColor={c.onPrimary}
                  style={{ marginTop: 8 }}
                  onPress={reuse}
                >
                  {lang == "french" ? "Réutiliser aujourd'hui" : "Reuse today"}
                </Button>
              )}
            </View>
          ) : (
            <AppText numberOfLines={3} style={{ color: c.onSurfaceMediumEmphasis, textAlign: "center", marginTop: 24, paddingHorizontal: 20 }}>
              {lang == "french"
                ? "Tes journées apparaîtront ici dès que tu modifies tes pomos."
                : "Your days will show up here as soon as you edit your pomos."}
            </AppText>
          )}
        </ScrollView>
      </ModalContainer>
    </Modal>
  );
}
