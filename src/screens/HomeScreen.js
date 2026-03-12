import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";

const HomeScreen = ({ navigation }) => {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.emoji}>🚀</Text>
                <Text style={styles.title}>Hardware del Dispositivo</Text>
                <Text style={styles.subtitle}>
                    Explora las capacidades del sensor de movimiento y la cámara de tu dispositivo
                </Text>
            </View>

            <View style={styles.cardsContainer}>
                {/* Tarjeta de Cámara */}
                <TouchableOpacity
                    style={[styles.card, styles.cameraCard]}
                    onPress={() => navigation.navigate('Camera')}
                    activeOpacity={0.8}
                >
                    <View style={styles.cardIconContainer}>
                        <Text style={styles.cardIcon}>📷</Text>
                    </View>
                    <Text style={styles.cardTitle}>Cámara</Text>
                    <Text style={styles.cardDescription}>
                        Captura fotos, guárdalas en tu galería y visualiza información de la imagen
                    </Text>
                    <View style={styles.cardFooter}>
                        <Text style={styles.cardButton}>Abrir →</Text>
                    </View>
                </TouchableOpacity>

                {/* Tarjeta de Sensor */}
                <TouchableOpacity
                    style={[styles.card, styles.sensorCard]}
                    onPress={() => navigation.navigate('Sensor')}
                    activeOpacity={0.8}
                >
                    <View style={styles.cardIconContainer}>
                        <Text style={styles.cardIcon}>📱</Text>
                    </View>
                    <Text style={styles.cardTitle}>Sensor de Movimiento</Text>
                    <Text style={styles.cardDescription}>
                        Lee datos del acelerómetro en tiempo real y detecta movimiento
                    </Text>
                    <View style={styles.cardFooter}>
                        <Text style={styles.cardButton}>Abrir →</Text>
                    </View>
                </TouchableOpacity>
            </View>

            {/* Información adicional */}
            <View style={styles.infoSection}>
                <Text style={styles.infoTitle}>✨ Características</Text>
                <View style={styles.featureRow}>
                    <Text style={styles.featureItem}>✔️ Permisos de hardware</Text>
                    <Text style={styles.featureItem}>✔️ Lectura en tiempo real</Text>
                </View>
                <View style={styles.featureRow}>
                    <Text style={styles.featureItem}>✔️ Interfaz optimizada</Text>
                    <Text style={styles.featureItem}>✔️ Guardado de datos</Text>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f0e17',
    },
    header: {
        padding: 30,
        alignItems: 'center',
        backgroundColor: '#1a1a2e',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },
    emoji: {
        fontSize: 60,
        marginBottom: 10,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#a0a0a0',
        textAlign: 'center',
        lineHeight: 22,
        paddingHorizontal: 20,
    },
    cardsContainer: {
        padding: 20,
        gap: 20,
    },
    card: {
        borderRadius: 20,
        padding: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    cameraCard: {
        backgroundColor: '#e63946',
    },
    sensorCard: {
        backgroundColor: '#06d6a0',
    },
    cardIconContainer: {
        marginBottom: 15,
    },
    cardIcon: {
        fontSize: 50,
    },
    cardTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 10,
    },
    cardDescription: {
        fontSize: 15,
        color: '#fff',
        opacity: 0.9,
        lineHeight: 22,
        marginBottom: 15,
    },
    cardFooter: {
        alignItems: 'flex-end',
    },
    cardButton: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff',
        paddingVertical: 8,
        paddingHorizontal: 15,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 10,
    },
    infoSection: {
        margin: 20,
        padding: 20,
        backgroundColor: '#16213e',
        borderRadius: 15,
        borderWidth: 1,
        borderColor: '#457b9d',
    },
    infoTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 15,
    },
    featureRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    featureItem: {
        fontSize: 14,
        color: '#a0a0a0',
        flex: 1,
    },
});

export default HomeScreen;