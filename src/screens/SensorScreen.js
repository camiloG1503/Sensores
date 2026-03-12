import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Accelerometer } from "expo-sensors";

const SensorScreen = () => {
    const [{ x, y, z }, setData] = useState({
        x: 0,
        y: 0,
        z: 0,
    });
    const [subscription, setSubscription] = useState(null);
    const [isActive, setIsActive] = useState(false);
    const [isMoving, setIsMoving] = useState(false);

    // Configurar velocidad de actualización
    useEffect(() => {
        Accelerometer.setUpdateInterval(100); // Actualizar cada 100ms
    }, []);

    // Iniciar sensor
    const _subscribe = () => {
        setIsActive(true);
        setSubscription(
            Accelerometer.addListener(accelerometerData => {
                setData(accelerometerData);

                // 🎯 RETO 2: Detector de movimiento
                // Calcular magnitud del movimiento
                const magnitude = Math.sqrt(
                    accelerometerData.x ** 2 +
                    accelerometerData.y ** 2 +
                    accelerometerData.z ** 2
                );

                // Umbral de movimiento (ajustable)
                const threshold = 1.2;
                setIsMoving(magnitude > threshold);
            })
        );
    };

    // Detener sensor
    const _unsubscribe = () => {
        subscription && subscription.remove();
        setSubscription(null);
        setIsActive(false);
        setIsMoving(false);
    };

    // Limpiar al desmontar componente
    useEffect(() => {
        return () => _unsubscribe();
    }, []);

    // Redondear valores para mejor visualización
    const round = (n) => {
        if (!n) return 0;
        return Math.floor(n * 100) / 100;
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>📱 Sensor de Movimiento</Text>
            <Text style={styles.subtitle}>Acelerómetro</Text>

            <View style={styles.sensorContainer}>
                <View style={[styles.sensorCard, { borderLeftColor: '#e63946' }]}>
                    <Text style={styles.label}>Eje X</Text>
                    <Text style={styles.value}>{round(x)}</Text>
                    <View style={[styles.bar, { width: `${Math.min(Math.abs(x) * 50, 100)}%`, backgroundColor: '#e63946' }]} />
                </View>

                <View style={[styles.sensorCard, { borderLeftColor: '#06d6a0' }]}>
                    <Text style={styles.label}>Eje Y</Text>
                    <Text style={styles.value}>{round(y)}</Text>
                    <View style={[styles.bar, { width: `${Math.min(Math.abs(y) * 50, 100)}%`, backgroundColor: '#06d6a0' }]} />
                </View>

                <View style={[styles.sensorCard, { borderLeftColor: '#457b9d' }]}>
                    <Text style={styles.label}>Eje Z</Text>
                    <Text style={styles.value}>{round(z)}</Text>
                    <View style={[styles.bar, { width: `${Math.min(Math.abs(z) * 50, 100)}%`, backgroundColor: '#457b9d' }]} />
                </View>
            </View>

            {/* 🎯 RETO 2: Detector de Movimiento */}
            {isActive && (
                <View style={[styles.statusCard, isMoving ? styles.moving : styles.stable]}>
                    <Text style={styles.statusIcon}>{isMoving ? '🏃' : '🧘'}</Text>
                    <Text style={styles.statusText}>
                        {isMoving ? 'Dispositivo en movimiento' : 'Dispositivo estable'}
                    </Text>
                </View>
            )}

            <View style={styles.controlsContainer}>
                {!isActive ? (
                    <TouchableOpacity style={styles.buttonStart} onPress={_subscribe}>
                        <Text style={styles.buttonText}>▶️ Iniciar Sensor</Text>
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity style={styles.buttonStop} onPress={_unsubscribe}>
                        <Text style={styles.buttonText}>⏸️ Detener Sensor</Text>
                    </TouchableOpacity>
                )}
            </View>

            <View style={styles.infoCard}>
                <Text style={styles.infoTitle}>ℹ️ Información</Text>
                <Text style={styles.infoText}>• X: Movimiento horizontal</Text>
                <Text style={styles.infoText}>• Y: Movimiento vertical</Text>
                <Text style={styles.infoText}>• Z: Movimiento de profundidad</Text>
                <Text style={styles.infoText}>• Actualización: cada 100ms</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1a1a2e',
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center',
        marginTop: 20,
    },
    subtitle: {
        fontSize: 16,
        color: '#a0a0a0',
        textAlign: 'center',
        marginBottom: 30,
    },
    sensorContainer: {
        marginBottom: 20,
    },
    sensorCard: {
        backgroundColor: '#16213e',
        padding: 20,
        borderRadius: 15,
        marginBottom: 15,
        borderLeftWidth: 5,
    },
    label: {
        fontSize: 16,
        color: '#a0a0a0',
        marginBottom: 5,
        fontWeight: '600',
    },
    value: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 10,
    },
    bar: {
        height: 8,
        borderRadius: 4,
    },
    statusCard: {
        padding: 20,
        borderRadius: 15,
        marginBottom: 20,
        alignItems: 'center',
    },
    moving: {
        backgroundColor: 'rgba(230, 57, 70, 0.2)',
        borderWidth: 2,
        borderColor: '#e63946',
    },
    stable: {
        backgroundColor: 'rgba(6, 214, 160, 0.2)',
        borderWidth: 2,
        borderColor: '#06d6a0',
    },
    statusIcon: {
        fontSize: 40,
        marginBottom: 10,
    },
    statusText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
    },
    controlsContainer: {
        marginBottom: 20,
    },
    buttonStart: {
        backgroundColor: '#06d6a0',
        padding: 18,
        borderRadius: 12,
        alignItems: 'center',
    },
    buttonStop: {
        backgroundColor: '#e63946',
        padding: 18,
        borderRadius: 12,
        alignItems: 'center',
    },
    buttonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
    },
    infoCard: {
        backgroundColor: '#16213e',
        padding: 20,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: '#457b9d',
    },
    infoTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 10,
    },
    infoText: {
        fontSize: 14,
        color: '#a0a0a0',
        marginVertical: 3,
    },
});

export default SensorScreen;