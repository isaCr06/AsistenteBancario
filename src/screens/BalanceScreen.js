import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  RefreshControl
} from 'react-native';

export default function BalanceScreen({ navigation }) {
  const [balances, setBalances] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Datos de ejemplo - estos vendrán de tu backend
  const mockBalances = {
    total: 25430.75,
    currencies: [
      {
        currency: 'USD',
        symbol: '$',
        amount: 15200.50,
        equivalent: 15200.50,
        trend: 'up', // 'up', 'down', 'stable'
        change: 250.75
      },
      {
        currency: 'EUR',
        symbol: '€',
        amount: 8250.25,
        equivalent: 8900.30,
        trend: 'up',
        change: 125.50
      },
      {
        currency: 'MXN',
        symbol: '$',
        amount: 20000.00,
        equivalent: 1150.20,
        trend: 'stable',
        change: 0
      }
    ],
    lastUpdated: '2024-01-15T10:30:00Z'
  };

  // Simular carga de datos desde backend
  const loadBalances = async () => {
    setLoading(true);
    // Simular delay de red
    setTimeout(() => {
      setBalances(mockBalances);
      setLoading(false);
      setRefreshing(false);
    }, 1500);
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadBalances();
  };

  useEffect(() => {
    loadBalances();
  }, []);

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return '📈';
      case 'down': return '📉';
      case 'stable': return '➡️';
      default: return '➡️';
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return '#4caf50';
      case 'down': return '#f44336';
      case 'stable': return '#ff9800';
      default: return '#666';
    }
  };

  const formatCurrency = (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const accessibilityProps = {
    accessible: true,
    accessibilityRole: 'button',
    accessibilityHint: 'Presiona dos veces para activar'
  };

  if (loading && !refreshing) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Consultar Saldo</Text>
          <Text style={styles.subtitle}>Cargando información...</Text>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1a237e" />
          <Text style={styles.loadingText}>Obteniendo tus saldos</Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={['#1a237e']}
          tintColor="#1a237e"
        />
      }
    >
      <View style={styles.header}>
        <Text style={styles.title}>Consultar Saldo</Text>
        <Text style={styles.subtitle}>Resumen de tus fondos disponibles</Text>
      </View>

      {/* Saldo Total */}
      <View style={styles.totalBalanceCard}>
        <Text style={styles.totalLabel}>Saldo Total</Text>
        <Text style={styles.totalAmount}>
          {formatCurrency(balances?.total || 0)}
        </Text>
        <Text style={styles.lastUpdated}>
          Actualizado: {balances ? formatDate(balances.lastUpdated) : 'N/A'}
        </Text>
      </View>

      {/* Saldos por Moneda */}
      <View style={styles.currenciesSection}>
        <Text style={styles.sectionTitle}>Saldos por Moneda</Text>
        
        {balances?.currencies.map((currency) => (
          <View key={currency.currency} style={styles.currencyCard}>
            <View style={styles.currencyHeader}>
              <View style={styles.currencyInfo}>
                <Text style={styles.currencyName}>{currency.currency}</Text>
                <Text style={styles.currencySymbol}>{currency.symbol}</Text>
              </View>
              <Text style={styles.trendIcon}>{getTrendIcon(currency.trend)}</Text>
            </View>

            <View style={styles.amountRow}>
              <Text style={styles.amountLabel}>Saldo:</Text>
              <Text style={styles.currencyAmount}>
                {formatCurrency(currency.amount, currency.currency)}
              </Text>
            </View>

            <View style={styles.amountRow}>
              <Text style={styles.amountLabel}>Equivalente USD:</Text>
              <Text style={styles.equivalentAmount}>
                {formatCurrency(currency.equivalent)}
              </Text>
            </View>

            {currency.change !== 0 && (
              <View style={styles.changeRow}>
                <Text style={styles.changeLabel}>Cambio:</Text>
                <Text style={[
                  styles.changeAmount,
                  { color: getTrendColor(currency.trend) }
                ]}>
                  {currency.trend === 'up' ? '+' : ''}{formatCurrency(currency.change)}
                </Text>
              </View>
            )}
          </View>
        ))}
      </View>

      {/* Botón de Regreso */}
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
        {...accessibilityProps}
        accessibilityLabel="Volver al menú principal"
      >
        <Text style={styles.backButtonText}>← Volver al Menú</Text>
      </TouchableOpacity>
    </ScrollView>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  totalBalanceCard: {
    backgroundColor: '#fff',
    margin: 16,
    marginTop: -40,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  totalLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  totalAmount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1a237e',
    marginBottom: 8,
  },
  lastUpdated: {
    fontSize: 12,
    color: '#999',
  },
  currenciesSection: {
    padding: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  currencyCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  currencyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  currencyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencyName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginRight: 8,
  },
  currencySymbol: {
    fontSize: 16,
    color: '#666',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  trendIcon: {
    fontSize: 20,
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  amountLabel: {
    fontSize: 14,
    color: '#666',
  },
  currencyAmount: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  equivalentAmount: {
    fontSize: 16,
    color: '#1a237e',
    fontWeight: '500',
  },
  changeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  changeLabel: {
    fontSize: 14,
    color: '#666',
  },
  changeAmount: {
    fontSize: 14,
    fontWeight: '600',
  },
  backButton: {
    margin: 16,
    marginTop: 10,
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