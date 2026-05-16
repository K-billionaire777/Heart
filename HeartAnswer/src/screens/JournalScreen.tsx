import React, { useCallback, useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Colors, Typography, useTheme } from '../theme';
import { getReadings, getDayEntries } from '../services/storage';
import { getCardImage } from '../data/tarotCards';
import type { TarotReading, DayEntry } from '../types';

const WEEKDAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const MONTHS = [
  'Thang 1', 'Thang 2', 'Thang 3', 'Thang 4', 'Thang 5', 'Thang 6',
  'Thang 7', 'Thang 8', 'Thang 9', 'Thang 10', 'Thang 11', 'Thang 12',
];

export default function JournalScreen() {
  const { mode } = useTheme();
  const [readings, setReadings] = useState<TarotReading[]>([]);
  const [entries, setEntries] = useState<DayEntry[]>([]);
  const [tab, setTab] = useState<'tarot' | 'calendar'>('tarot');
  const [loading, setLoading] = useState(true);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [expandedReading, setExpandedReading] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    setLoading(true);
    const [r, e] = await Promise.all([getReadings(), getDayEntries()]);
    setReadings(r);
    setEntries(e.filter((entry) => entry.completed));
    setLoading(false);
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const completedDates = useMemo(() => {
    const s = new Set<string>();
    entries.forEach((e) => {
      const d = new Date(e.date);
      const localDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      s.add(localDate);
    });
    return s;
  }, [entries]);

  const entriesByDate = useMemo(() => {
    const map: Record<string, DayEntry[]> = {};
    entries.forEach((e) => {
      const d = new Date(e.date);
      const localDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      if (!map[localDate]) map[localDate] = [];
      map[localDate].push(e);
    });
    return map;
  }, [entries]);

  const calendarDays = useMemo(() => {
    const days: {
      day: number;
      date: string;
      isCurrentMonth: boolean;
      isToday: boolean;
      isCompleted: boolean;
    }[] = [];

    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const startDayOfWeek = firstDay.getDay();
    const adjustedStart = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;

    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    const fmt = (y: number, m: number, d: number) =>
      `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

    const prevMonthLastDay = new Date(currentYear, currentMonth, 0).getDate();
    for (let i = adjustedStart - 1; i >= 0; i--) {
      const d = prevMonthLastDay - i;
      const date = fmt(currentYear, currentMonth - 1, d);
      days.push({ day: d, date, isCurrentMonth: false, isToday: date === today, isCompleted: completedDates.has(date) });
    }

    for (let d = 1; d <= lastDay.getDate(); d++) {
      const date = fmt(currentYear, currentMonth, d);
      days.push({ day: d, date, isCurrentMonth: true, isToday: date === today, isCompleted: completedDates.has(date) });
    }

    const remaining = 42 - days.length;
    for (let d = 1; d <= remaining; d++) {
      const date = fmt(currentYear, currentMonth + 1, d);
      days.push({ day: d, date, isCurrentMonth: false, isToday: date === today, isCompleted: completedDates.has(date) });
    }

    return days;
  }, [currentMonth, currentYear, completedDates]);

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
    setSelectedDate(null);
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
    setSelectedDate(null);
  };

  const selectedEntries = selectedDate ? entriesByDate[selectedDate] ?? [] : [];

  const styles = useMemo(() => createStyles(mode), [mode]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.accent} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, tab === 'tarot' && styles.tabActive]}
          onPress={() => { setTab('tarot'); setSelectedDate(null); }}
        >
          <Text style={[styles.tabText, tab === 'tarot' && styles.tabTextActive]}>
            Tarot
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, tab === 'calendar' && styles.tabActive]}
          onPress={() => { setTab('calendar'); setExpandedReading(null); }}
        >
          <Text style={[styles.tabText, tab === 'calendar' && styles.tabTextActive]}>
            Nhat Ky
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {tab === 'tarot' && (
          <>
            {readings.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>Chua co lan trai bai nao</Text>
              </View>
            ) : (
              readings.map((reading) => {
                const isExpanded = expandedReading === reading.id;
                return (
                  <TouchableOpacity
                    key={reading.id}
                    style={[styles.card, isExpanded && styles.cardExpanded]}
                    onPress={() => setExpandedReading(isExpanded ? null : reading.id)}
                    activeOpacity={0.8}
                  >
                    <View style={styles.cardHeader}>
                      <Text style={styles.cardDate}>
                        {formatDate(new Date(reading.timestamp).toISOString())}
                      </Text>
                      <Text style={styles.expandHint}>
                        {isExpanded ? 'Thu gon' : 'Xem chi tiet'}
                      </Text>
                    </View>
                    <Text style={styles.cardQuestion} numberOfLines={isExpanded ? undefined : 2}>
                      "{reading.question}"
                    </Text>
                    <View style={styles.cardCards}>
                      {reading.cards.map((card) => {
                        const imgSrc = getCardImage(card.id);
                        return (
                          <View key={card.id} style={styles.miniCard}>
                            {imgSrc ? (
                              <Image source={imgSrc} style={styles.miniCardImg} />
                            ) : (
                              <Text style={styles.miniCardName}>{card.name}</Text>
                            )}
                            <Text style={styles.miniCardName} numberOfLines={1}>
                              {card.name}
                            </Text>
                          </View>
                        );
                      })}
                    </View>
                    {isExpanded && (
                      <View style={styles.interpretationBox}>
                        <Text style={styles.interpretationLabel}>Giai dap:</Text>
                        <Text style={styles.interpretationText}>{reading.interpretation}</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })
            )}
          </>
        )}

        {tab === 'calendar' && (
          <>
            <View style={styles.monthNav}>
              <TouchableOpacity onPress={prevMonth} style={styles.monthNavBtn}>
                <Text style={styles.monthNavText}>&lt;</Text>
              </TouchableOpacity>
              <Text style={styles.monthTitle}>
                {MONTHS[currentMonth]} {currentYear}
              </Text>
              <TouchableOpacity onPress={nextMonth} style={styles.monthNavBtn}>
                <Text style={styles.monthNavText}>&gt;</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.weekdayRow}>
              {WEEKDAYS.map((wd) => (
                <View key={wd} style={styles.weekdayCell}>
                  <Text style={styles.weekdayText}>{wd}</Text>
                </View>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              {Array.from({ length: 6 }).map((_, rowIdx) => (
                <View key={rowIdx} style={styles.calendarRow}>
                  {calendarDays.slice(rowIdx * 7, rowIdx * 7 + 7).map((day, i) => (
                    <TouchableOpacity
                      key={i}
                      style={[
                        styles.calendarDay,
                        !day.isCurrentMonth && styles.calendarDayMuted,
                        day.isToday && styles.calendarDayToday,
                        day.isCompleted && styles.calendarDayCompleted,
                        selectedDate === day.date && styles.calendarDaySelected,
                      ]}
                      onPress={() => setSelectedDate(day.date)}
                    >
                      <Text
                        style={[
                          styles.calendarDayText,
                          !day.isCurrentMonth && styles.calendarDayTextMuted,
                          day.isToday && styles.calendarDayTextToday,
                          day.isCompleted && styles.calendarDayTextCompleted,
                        ]}
                      >
                        {day.day}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              ))}
            </View>

            {selectedDate && (
              <View style={styles.dayDetail}>
                <Text style={styles.dayDetailTitle}>{selectedDate}</Text>
                {selectedEntries.length === 0 ? (
                  <Text style={styles.dayDetailEmpty}>
                    Khong co nhat ky nao trong ngay nay
                  </Text>
                ) : (
                  selectedEntries.map((entry) => (
                    <View key={entry.id} style={styles.entryCard}>
                      <View style={styles.entryHeader}>
                        <View style={styles.dayBadge}>
                          <Text style={styles.dayBadgeText}>Ngay {entry.dayNumber}</Text>
                        </View>
                      </View>
                      <Text style={styles.entryTask}>{entry.taskDescription}</Text>
                      {entry.reflection && (
                        <Text style={styles.entryReflection}>{entry.reflection}</Text>
                      )}
                      {entry.photoUri && (
                        <View style={styles.entryPhotoContainer}>
                          <Image source={{ uri: entry.photoUri }} style={styles.entryPhoto} />
                        </View>
                      )}
                    </View>
                  ))
                )}
              </View>
            )}

            <View style={styles.legend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, styles.legendCompleted]} />
                <Text style={styles.legendText}>Da hoan thanh</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, styles.legendToday]} />
                <Text style={styles.legendText}>Hom nay</Text>
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

function createStyles(_mode: 'dark' | 'light') {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.bg,
    },
    centered: {
      flex: 1,
      backgroundColor: Colors.bg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    tabBar: {
      flexDirection: 'row',
      marginHorizontal: 16,
      marginTop: 60,
      backgroundColor: Colors.bgHeader,
      borderRadius: 12,
      padding: 4,
    },
    tab: {
      flex: 1,
      paddingVertical: 10,
      alignItems: 'center',
      borderRadius: 10,
    },
    tabActive: {
      backgroundColor: Colors.accent,
    },
    tabText: {
      ...Typography.button,
      color: Colors.textSecondary,
    },
    tabTextActive: {
      color: Colors.textOnAccent,
    },
    scroll: {
      flex: 1,
    },
    scrollContent: {
      padding: 16,
      gap: 12,
      paddingBottom: 40,
    },
    emptyState: {
      alignItems: 'center',
      paddingVertical: 80,
    },
    emptyText: {
      ...Typography.body,
      color: Colors.textSecondary,
    },
    card: {
      backgroundColor: Colors.bgCard,
      borderRadius: 16,
      padding: 16,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    cardExpanded: {
      borderColor: Colors.accent,
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    cardDate: {
      ...Typography.tiny,
      color: Colors.textSecondary,
    },
    expandHint: {
      ...Typography.tiny,
      color: Colors.accent,
      fontWeight: '600',
    },
    cardQuestion: {
      ...Typography.body,
      color: Colors.textPrimary,
      fontStyle: 'italic',
      marginBottom: 10,
    },
    cardCards: {
      flexDirection: 'row',
      gap: 8,
    },
    miniCard: {
      flex: 1,
      backgroundColor: Colors.bgInput,
      borderRadius: 10,
      padding: 6,
      alignItems: 'center',
      gap: 4,
    },
    miniCardImg: {
      width: 40,
      height: 60,
      borderRadius: 4,
    },
    miniCardName: {
      ...Typography.tiny,
      color: Colors.textSecondary,
      textAlign: 'center',
      fontSize: 8,
    },
    interpretationBox: {
      marginTop: 12,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: Colors.border,
    },
    interpretationLabel: {
      ...Typography.caption,
      color: Colors.accent,
      fontWeight: '700',
      marginBottom: 6,
    },
    interpretationText: {
      ...Typography.body,
      color: Colors.textMuted,
      lineHeight: 20,
    },
    monthNav: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
    },
    monthNavBtn: {
      padding: 8,
      backgroundColor: Colors.bgCard,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: Colors.border,
      width: 36,
      alignItems: 'center',
    },
    monthNavText: {
      ...Typography.body,
      color: Colors.textPrimary,
      fontWeight: '700',
    },
    monthTitle: {
      ...Typography.h3,
      color: Colors.textPrimary,
    },
    weekdayRow: {
      flexDirection: 'row',
      marginBottom: 4,
    },
    weekdayCell: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: 4,
    },
    weekdayText: {
      ...Typography.tiny,
      color: Colors.textSecondary,
      fontWeight: '600',
    },
    calendarGrid: {
      backgroundColor: Colors.bgCard,
      borderRadius: 12,
      padding: 4,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    calendarRow: {
      flexDirection: 'row',
    },
    calendarDay: {
      flex: 1,
      aspectRatio: 1,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 8,
    },
    calendarDayMuted: {
      opacity: 0.3,
    },
    calendarDayToday: {
      borderWidth: 2,
      borderColor: Colors.accent,
    },
    calendarDayCompleted: {
      backgroundColor: Colors.accent,
    },
    calendarDaySelected: {
      borderWidth: 2,
      borderColor: Colors.accentGold,
    },
    calendarDayText: {
      ...Typography.caption,
      color: Colors.textPrimary,
    },
    calendarDayTextMuted: {
      color: Colors.textSecondary,
    },
    calendarDayTextToday: {
      color: Colors.accent,
      fontWeight: '700',
    },
    calendarDayTextCompleted: {
      color: Colors.textOnAccent,
      fontWeight: '700',
    },
    dayDetail: {
      backgroundColor: Colors.bgCard,
      borderRadius: 16,
      padding: 16,
      borderWidth: 1,
      borderColor: Colors.accent,
      marginTop: 12,
    },
    dayDetailTitle: {
      ...Typography.h3,
      color: Colors.textPrimary,
      marginBottom: 10,
    },
    dayDetailEmpty: {
      ...Typography.caption,
      color: Colors.textSecondary,
    },
    entryCard: {
      backgroundColor: Colors.bgInput,
      borderRadius: 12,
      padding: 12,
      marginBottom: 8,
    },
    entryHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 6,
    },
    dayBadge: {
      backgroundColor: Colors.accent + '33',
      borderRadius: 8,
      paddingHorizontal: 8,
      paddingVertical: 2,
    },
    dayBadgeText: {
      ...Typography.tiny,
      color: Colors.accent,
      fontWeight: '700',
    },
    entryTask: {
      ...Typography.caption,
      color: Colors.textPrimary,
      marginBottom: 6,
    },
    entryReflection: {
      ...Typography.caption,
      color: Colors.textMuted,
      lineHeight: 18,
      backgroundColor: Colors.bg,
      borderRadius: 8,
      padding: 8,
    },
    entryPhotoContainer: {
      marginTop: 8,
      borderRadius: 8,
      overflow: 'hidden',
    },
    entryPhoto: {
      width: '100%',
      height: 150,
      borderRadius: 8,
    },
    legend: {
      flexDirection: 'row',
      gap: 16,
      marginTop: 16,
      justifyContent: 'center',
    },
    legendItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    legendDot: {
      width: 12,
      height: 12,
      borderRadius: 6,
    },
    legendCompleted: {
      backgroundColor: Colors.accent,
    },
    legendToday: {
      borderWidth: 2,
      borderColor: Colors.accent,
      backgroundColor: 'transparent',
    },
    legendText: {
      ...Typography.tiny,
      color: Colors.textSecondary,
    },
  });
}
