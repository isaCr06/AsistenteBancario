import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList
} from 'react-native';

export default function HistoryScreen({ navigation }) {
  const [selectedOption, setSelectedOption] = useState('received'); // 'received' o 'sent'

  // Datos de ejemplo - estos vendrán de tu backend
  const [paymentHistory, setPaymentHistory] = useState({
    received: [
      {
        id: '1',
        userName: 'Juan Pérez',
        amount: 150.00,
        currency: 'USD',
        date: '2024-01-15',
        type: 'received'
      },
      {
        id: '2',
        userName: 'María García',
        amount: 75.50,
        currency: 'EUR',
        date: '2024-01-14',
        type: 'received'
      },
      {
        id: '3',
        userName: 'Carlos López',
        amount: 200.00,
        currency: 'USD',
        date: '2024-01-13',
        type: 'received'
      },
      {
        id: '4',
        userName: 'Ana Martínez',
        amount: 50.00,
        currency: 'MXN',
        date: '2024-01-12',
        type: 'received'
      }
    ],
    sent: [
      {
        id: '5',
        userName: 'Roberto Sánchez',
        amount: 100.00,
        currency: 'USD',
        date: '2024-01-15',
        type: 'sent'
      },
      {
        id: '6',
        userName: 'Laura Fernández',
        amount: 25.75,
        currency: 'EUR',
        date: '2024-01-14',
        type: 'sent'
      },
      {
        id: '7',
        userName: 'Diego Ramírez',
        amount: 150.00,
        currency: 'MXN',
        date: '2024-01-13',
        type: 'sent'
      },
      {
        id: '8',
        userName: 'Sofía Castro',
        amount: 300.00,
        currency: 'USD',
        date: '2024-01-12',
        type: 'sent'
      }
    ]
  });

  const getCurrencySymbol = (currency) => {
    switch (currency) {
      case 'USD': return '$';
      case 'EUR': return '€';
      case 'MXN': return '$';
      default: return '$';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const renderPaymentItem = ({ item }) => (
    <View style={styles.paymentItem}>
      <View style={styles.paymentHeader}>
        <Text style={styles.userName}>{item.userName}</Text>
        <Text style={[
          styles.amount,
          item.type === 'received' ? styles.amountReceived : styles.amountSent
        ]}>
          {getCurrencySymbol(item.currency)}{item.amount.toFixed(2)}
        </Text>
      </View>
      <View style={styles.paymentDetails}>
        <Text style={styles.currency}>{item.currency}</Text>
        <Text style={styles.date}>{formatDate(item.date)}</Text>
      </View>
      <View style={[
        styles.typeIndicator,
        item.type === 'received' ? styles.typeReceived : styles.typeSent
      ]}>
        <Text style={styles.typeText}>
          {item.type === 'received' ? 'Recibido' : 'Enviado'}
        </Text>
      </View>
    </View>
  );

  const currentData = selectedOption === 'received' 
    ? paymentHistory.received 
    : paymentHistory.sent;

  const accessibilityProps = {
    accessible: true,
    accessibilityRole: 'button',
    accessibilityHint: 'Presiona dos veces para activar'
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Historial de Movimientos</Text>
        <Text style={styles.subtitle}>
          Revisa todos tus pagos {selectedOption === 'received' ? 'recibidos' : 'enviados'}
        </Text>
      </View>

      {/* Selector de tipo de historial */}
      <View style={styles.selectorContainer}>
        <TouchableOpacity
          style={[
            styles.selectorButton,
            selectedOption === 'received' && styles.selectorButtonActive
          ]}
          onPress={() => setSelectedOption('received')}
          {...accessibilityProps}
          accessibilityLabel="Ver historial de pagos recibidos"
        >
          <Text style={[
            styles.selectorText,
            selectedOption === 'received' && styles.selectorTextActive
          ]}>
            📥 Recibidos
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.selectorButton,
            selectedOption === 'sent' && styles.selectorButtonActive
          ]}
          onPress={() => setSelectedOption('sent')}
          {...accessibilityProps}
          accessibilityLabel="Ver historial de pagos enviados"
        >
          <Text style={[
            styles.selectorText,
            selectedOption === 'sent' && styles.selectorTextActive
          ]}>
            📤 Enviados
          </Text>
        </TouchableOpacity>
      </View>

      {/* Resumen estadístico */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Total {selectedOption === 'received' ? 'Recibido' : 'Enviado'}</Text>
          <Text style={styles.statValue}>
            {getCurrencySymbol('USD')}
            {currentData.reduce((sum, item) => sum + item.amount, 0).toFixed(2)}
          </Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Número de Transacciones</Text>
          <Text style={styles.statValue}>{currentData.length}</Text>
        </View>
      </View>

      {/* Lista de movimientos */}
      <View style={styles.listContainer}>
        <Text style={styles.listTitle}>
          {selectedOption === 'received' ? 'Pagos Recibidos' : 'Pagos Enviados'} ({currentData.length})
        </Text>
        
        {currentData.length > 0 ? (
          <FlatList
            data={currentData}
            renderItem={renderPaymentItem}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateIcon}>📝</Text>
            <Text style={styles.emptyStateText}>
              No hay {selectedOption === 'received' ? 'pagos recibidos' : 'pagos enviados'} 
              en tu historial
            </Text>
          </View>
        )}
      </View>

      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
        {...accessibilityProps}
        accessibilityLabel="Volver al menú principal"
      >
        <Text style={styles.backButtonText}>← Volver al Menú</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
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
  selectorContainer: {
    flexDirection: 'row',
    margin: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  selectorButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  selectorButtonActive: {
    backgroundColor: '#1a237e',
  },
  selectorText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  selectorTextActive: {
    color: '#fff',
  },
  statsContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 16,
    gap: 12,
  },
  statItem: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a237e',
  },
  listContainer: {
    flex: 1,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  listContent: {
    paddingBottom: 20,
  },
  paymentItem: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    position: 'relative',
  },
  paymentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  amount: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  amountReceived: {
    color: '#4caf50',
  },
  amountSent: {
    color: '#f44336',
  },
  paymentDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  currency: {
    fontSize: 14,
    color: '#666',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  date: {
    fontSize: 12,
    color: '#999',
  },
  typeIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  typeReceived: {
    backgroundColor: '#e8f5e8',
  },
  typeSent: {
    backgroundColor: '#ffebee',
  },
  typeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
  backButton: {
    margin: 16,
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
});