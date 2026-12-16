import Button from '@/components/buttons/button';
import { COLORS } from "@/constants/colors";
import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>MovieTonight</Text>
      <Text style={styles.subtitle}>
        Что будем смотреть сегодня?
      </Text>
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
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 16,
    marginTop: 12,
  },
  searchContainer: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 8,
    marginTop: 24,
    width: '80%',
    
  },
  searchTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8
  },
  searchSubtitle:{
    color: COLORS.textSecondary,
    fontSize: 16
  },
  buttonContainer: {
    marginTop: 16,
    gap: 12,
  }

});