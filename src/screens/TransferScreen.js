import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

export default function TransferScreen({ navigation }) {
  const [step, setStep] = useState(1); // 1: usuario, 2: monto, 3: confirmación
  const [username, setUsername] = useState('');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [loading, setLoading] = useState(false);

  const handleUsernameConfirm = () => {
    if (!username.trim()) {
      Alert.alert('Error', 'Por favor ingresa el nombre de usuario');
      return;
    }
    setStep(2);
  };

  const handleAmountConfirm = () => {
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Por favor ingresa un monto válido');
      return;
    }
    setStep(3);
  };

  const handleTransferConfirm = async () => {
    setLoading(true);
    
    // Simular proceso de transferencia
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        '✅ Transferencia Exitosa',
        `Has transferido ${formatCurrency(parseFloat(amount))} a ${username}`,
        [
          {
            text: 'Aceptar',
            onPress: () => navigation.goBack()
          }
        ]
      );
    }, 2000);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  const resetFlow = () => {
    setStep(1);
    setUsername('');
    setAmount('');
  };

  const accessibilityProps = {
    accessible: true,
    accessibilityRole: 'button',
    accessibilityHint: 'Presiona dos veces para activar'
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Realizar Transferencia</Text>
          <Text style={styles.subtitle}>
            {step === 1 && 'Ingresa el usuario destino'}
            {step === 2 && 'Especifica el monto a transferir'}
            {step === 3 && 'Confirma la transferencia'}
          </Text>
        </View>

        {/* Indicador de progreso */}
        <View style={styles.progressContainer}>
          <View style={styles.progressSteps}>
            <View style={[styles.progressStep, step >= 1 && styles.progressStepActive]}>
              <Text style={styles.progressStepText}>1</Text>
            </View>
            <View style={[styles.progressLine, step >= 2 && styles.progressLineActive]} />
            <View style={[styles.progressStep, step >= 2 && styles.progressStepActive]}>
              <Text style={styles.progressStepText}>2</Text>
            </View>
            <View style={[styles.progressLine, step >= 3 && styles.progressLineActive]} />
            <View style={[styles.progressStep, step >= 3 && styles.progressStepActive]}>
              <Text style={styles.progressStepText}>3</Text>
            </View>
          </View>
          <Text style={styles.progressText}>
            Paso {step} de 3
          </Text>
        </View>

        {/* Paso 1: Ingresar Usuario */}
        {step === 1 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>¿A quién quieres transferir?</Text>
            <Text style={styles.stepDescription}>
              Ingresa el nombre de usuario de la persona que recibirá el dinero
            </Text>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Usuario destino</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Ej: juan_perez"
                placeholderTextColor="#999"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoCorrect={false}
                accessibilityLabel="Campo para ingresar el nombre de usuario destino"
              />
            </View>

            <TouchableOpacity 
              style={[styles.primaryButton, !username && styles.buttonDisabled]}
              onPress={handleUsernameConfirm}
              disabled={!username}
              {...accessibilityProps}
              accessibilityLabel="Confirmar usuario destino"
            >
              <Text style={styles.primaryButtonText}>Confirmar Usuario</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Paso 2: Ingresar Monto */}
        {step === 2 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>¿Cuánto quieres transferir?</Text>
            <Text style={styles.stepDescription}>
              Transferirás dinero a: <Text style={styles.highlight}>{username}</Text>
            </Text>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Monto a transferir</Text>
              <View style={styles.amountInputContainer}>
                <TextInput
                  style={styles.amountInput}
                  placeholder="0.00"
                  placeholderTextColor="#999"
                  keyboardType="numeric"
                  value={amount}
                  onChangeText={setAmount}
                  accessibilityLabel="Campo para ingresar el monto a transferir"
                />
                <View style={styles.currencySelector}>
                  <Text style={styles.currencyText}>{currency}</Text>
                </View>
              </View>
            </View>

            <View style={styles.quickAmounts}>
              <Text style={styles.quickAmountsLabel}>Montos rápidos:</Text>
              <View style={styles.quickAmountButtons}>
                {[50, 100, 200, 500].map((quickAmount) => (
                  <TouchableOpacity
                    key={quickAmount}
                    style={styles.quickAmountButton}
                    onPress={() => setAmount(quickAmount.toString())}
                    {...accessibilityProps}
                    accessibilityLabel={`Establecer monto de ${quickAmount}`}
                  >
                    <Text style={styles.quickAmountText}>{formatCurrency(quickAmount)}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity 
                style={styles.secondaryButton}
                onPress={() => setStep(1)}
                {...accessibilityProps}
                accessibilityLabel="Volver a editar el usuario"
              >
                <Text style={styles.secondaryButtonText}>← Atrás</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.primaryButton, !amount && styles.buttonDisabled]}
                onPress={handleAmountConfirm}
                disabled={!amount}
                {...accessibilityProps}
                accessibilityLabel="Confirmar monto de transferencia"
              >
                <Text style={styles.primaryButtonText}>Confirmar Monto</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Paso 3: Confirmar Transferencia */}
        {step === 3 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Confirma tu transferencia</Text>
            
            <View style={styles.confirmationCard}>
              <View style={styles.confirmationRow}>
                <Text style={styles.confirmationLabel}>Destinatario:</Text>
                <Text style={styles.confirmationValue}>{username}</Text>
              </View>
              
              <View style={styles.confirmationRow}>
                <Text style={styles.confirmationLabel}>Monto:</Text>
                <Text style={styles.confirmationAmount}>
                  {formatCurrency(parseFloat(amount))}
                </Text>
              </View>
              
              <View style={styles.confirmationRow}>
                <Text style={styles.confirmationLabel}>Moneda:</Text>
                <Text style={styles.confirmationValue}>{currency}</Text>
              </View>
              
              <View style={styles.confirmationRow}>
                <Text style={styles.confirmationLabel}>Fecha:</Text>
                <Text style={styles.confirmationValue}>
                  {new Date().toLocaleDateString('es-ES')}
                </Text>
              </View>
            </View>

            <Text style={styles.warningText}>
              ⚠️ Una vez confirmada, esta transferencia no se puede cancelar
            </Text>

            <View style={styles.buttonRow}>
              <TouchableOpacity 
                style={styles.secondaryButton}
                onPress={() => setStep(2)}
                {...accessibilityProps}
                accessibilityLabel="Volver a editar el monto"
              >
                <Text style={styles.secondaryButtonText}>← Atrás</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.primaryButton, loading && styles.buttonDisabled]}
                onPress={handleTransferConfirm}
                disabled={loading}
                {...accessibilityProps}
                accessibilityLabel="Confirmar y realizar la transferencia"
              >
                <Text style={styles.primaryButtonText}>
                  {loading ? 'Procesando...' : '✅ Confirmar Transferencia'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Botón de cancelar */}
        <TouchableOpacity 
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
          {...accessibilityProps}
          accessibilityLabel="Cancelar y volver al menú principal"
        >
          <Text style={styles.cancelButtonText}>Cancelar</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  header: {
    padding: 24,
    paddingTop: 60,
    backgroundColor: '#1a237e',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#e8eaf6',
  },
  progressContainer: {
    padding: 16,
    alignItems: 'center',
  },
  progressSteps: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressStep: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressStepActive: {
    backgroundColor: '#4caf50',
  },
  progressStepText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  progressLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 8,
  },
  progressLineActive: {
    backgroundColor: '#4caf50',
  },
  progressText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  stepContainer: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a237e',
    marginBottom: 8,
    textAlign: 'center',
  },
  stepDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  highlight: {
    fontWeight: '600',
    color: '#1a237e',
  },
  inputContainer: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  amountInput: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 18,
    fontWeight: '600',
    marginRight: 12,
  },
  currencySelector: {
    backgroundColor: '#1a237e',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    minWidth: 60,
    alignItems: 'center',
  },
  currencyText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  quickAmounts: {
    marginBottom: 24,
  },
  quickAmountsLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  quickAmountButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  quickAmountButton: {
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#bbdefb',
  },
  quickAmountText: {
    fontSize: 12,
    color: '#1976d2',
    fontWeight: '500',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#4caf50',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#c8e6c9',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  confirmationCard: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  confirmationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  confirmationLabel: {
    fontSize: 14,
    color: '#666',
  },
  confirmationValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  confirmationAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a237e',
  },
  warningText: {
    fontSize: 12,
    color: '#f44336',
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 16,
  },
  cancelButton: {
    margin: 16,
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
});