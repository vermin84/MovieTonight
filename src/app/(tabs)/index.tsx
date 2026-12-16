import Button from '@/components/buttons/button';
import SelectionCard from '@/components/cards/SelectionCard';
import { COLORS } from "@/constants/colors";
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const [mode, setMode] = useState<'solo' | 'couple'>('solo');
  return (
    <View style={styles.container}>
      <Text style={styles.title}>MovieTonight</Text>
      <Text style={styles.subtitle}>
        Поможем подобрать фильм на вечер
      </Text>
      <View style={styles.teamContainer}>

        <SelectionCard title="Один" subtitle="Подбор под твой вкус" icon="person-outline" selected={mode === 'solo'} onPress={() => setMode('solo')} />
        <SelectionCard title="Вместе" subtitle="Общий подбор для пары" icon="people-outline" selected={mode === 'couple'} onPress={() => setMode('couple')} />
      </View>
      <View style={styles.searchContainer}>
        <Text style={styles.searchTitle}>Что будем смотреть?</Text>
        <Text style={styles.searchSubtitle}>Подберём кино под твоё настроение</Text>
        <View style={styles.buttonContainer}>
          <Button title="Подобрать фильм с ИИ" onPress={() => {}}  buttonType='primary'/>
          <Button title="Случайный фильм" onPress={() => {}} buttonType='secondary' />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 16,
    marginTop: 12,
    textAlign: 'center',
    marginHorizontal: 24,
  },
  searchContainer: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 8,
    marginTop: 24,
    width: '80%'
  },
  searchTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8
  },
  searchSubtitle:{
    color: COLORS.textSecondary,
    textAlign: 'center',
    fontSize: 16
  },
  buttonContainer: {
    marginTop: 16,
    gap: 12,
  },
  teamContainer: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    marginTop: 24,
    gap: 12,
  }

});