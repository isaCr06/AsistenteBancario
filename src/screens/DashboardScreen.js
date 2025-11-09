import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated
} from 'react-native';

export default function DashboardScreen({ navigation }) {
  const [visibleButtons, setVisibleButtons] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);

  const buttons = [
    { id: 1, title: 'Consultar Saldo', icon: '💰', screen: 'Balance' },
    { id: 2, title: 'Realizar Transferencia', icon: '📤', screen: 'Transfer' },
    { id: 3, title: 'Historial de Movimientos', icon: '📊', screen: 'History' }
  ];

  // Efecto para mostrar botones automáticamente
  useEffect(() => {
    if (currentStep < buttons.length) {
      const timer = setTimeout(() => {
        const nextButtonId = buttons[currentStep].id;
        setVisibleButtons(prev => [...prev, nextButtonId]);
        setCurrentStep(prev => prev + 1);
      }, 1500); // 1.5 segundos entre cada botón

      return () => clearTimeout(timer);
    }
  }, [currentStep, buttons.length]);

  const handleButtonPress = (screen) => {
    // Para otros botones podemos agregar la navegación después
    if (screen === 'History') {
    navigation.navigate('History'); // ← Agrega esta línea
    }
    if (screen === 'Balance') {
      navigation.navigate('Balance');
    }
    if (screen === 'Transfer') {
    navigation.navigate('Transfer'); // ← Esta línea debe estar activa
  }
  };

  const resetButtons = () => {
    setVisibleButtons([]);
    setCurrentStep(0);
  };

  // Características de accesibilidad para TalkBack
  const accessibilityProps = {
    accessible: true,
    accessibilityRole: 'button',
    accessibilityHint: 'Presiona dos veces para activar'
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.welcome}>¡Hola! Soy tu asistente bancario</Text>
        <Text style={styles.instruction}>
          Escucha atentamente las opciones que se presentan automáticamente
        </Text>
      </View>

      <View style={styles.assistantSection}>
        <Text style={styles.assistantText}>
          {visibleButtons.length === 0 
            ? "Iniciando presentación de opciones..."
            : `Se han presentado ${visibleButtons.length} de ${buttons.length} opciones`
          }
        </Text>
        
        {currentStep >= buttons.length && (
          <TouchableOpacity 
            style={styles.controlButton}
            onPress={resetButtons}
            {...accessibilityProps}
            accessibilityLabel="Volver a escuchar todas las opciones"
          >
            <Text style={styles.controlButtonText}>Volver a Escuchar</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.buttonsContainer}>
        {buttons.map(button => (
          visibleButtons.includes(button.id) && (
            <Animated.View
              key={button.id}
              style={[
                styles.buttonWrapper,
                {
                  opacity: 1,
                  transform: [{ translateY: 0 }]
                }
              ]}
            >
              <TouchableOpacity
                style={styles.button}
                onPress={() => handleButtonPress(button.screen)}
                {...accessibilityProps}
                accessibilityLabel={button.title}
              >
                <Text style={styles.buttonIcon}>{button.icon}</Text>
                <Text style={styles.buttonText}>{button.title}</Text>
              </TouchableOpacity>
            </Animated.View>
          )
        ))}
      </View>

      {visibleButtons.length > 0 && (
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>
            {currentStep >= buttons.length 
              ? "Todas las opciones presentadas" 
              : `Presentando opciones... ${visibleButtons.length} de ${buttons.length}`
            }
          </Text>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill,
                { width: `${(visibleButtons.length / buttons.length) * 100}%` }
              ]} 
            />
          </View>
        </View>
      )}

      <TouchableOpacity 
        style={styles.logoutButton}
        onPress={() => navigation.navigate('Login')}
        {...accessibilityProps}
        accessibilityLabel="Cerrar sesión"
      >
        <Text style={styles.logoutText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  contentContainer: {
    paddingBottom: 40,
  },
  header: {
    padding: 24,
    paddingTop: 60,
    backgroundColor: '#1a237e',
  },
  welcome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  instruction: {
    fontSize: 14,
    color: '#e8eaf6',
    textAlign: 'center',
    lineHeight: 20,
  },
  assistantSection: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    alignItems: 'center',
  },
  assistantText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  controlButton: {
    backgroundColor: '#ff9800',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonsContainer: {
    padding: 16,
    gap: 12,
  },
  buttonWrapper: {
    opacity: 0,
    transform: [{ translateY: -20 }],
  },
  button: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  buttonIcon: {
    fontSize: 24,
    marginRight: 16,
    width: 30,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  progressContainer: {
    padding: 16,
    marginTop: 20,
  },
  progressText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4caf50',
    borderRadius: 3,
  },
  logoutButton: {
    margin: 16,
    marginTop: 30,
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    alignItems: 'center',
  },
  logoutText: {
    color: '#d32f2f',
    fontSize: 16,
    fontWeight: '600',
  },
});