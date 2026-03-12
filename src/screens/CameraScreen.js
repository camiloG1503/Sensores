import React, { useState, useRef } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as MediaLibrary from "expo-media-library";

const CameraScreen = () => {
    const [facing, setFacing] = useState('back');
    const [permission, requestPermission] = useCameraPermissions();
    const [mediaPermission, requestMediaPermission] = MediaLibrary.usePermissions();
    const [photo, setPhoto] = useState(null);
    const [photoInfo, setPhotoInfo] = useState(null);
    const cameraRef = useRef(null);

    // Solicitar permisos de cámara
    if (!permission) {
        return <View style={styles.container}><Text>Cargando...</Text></View>;
    }

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                <Text style={styles.message}>Necesitamos tu permiso para usar la cámara</Text>
                <TouchableOpacity style={styles.button} onPress={requestPermission}>
                    <Text style={styles.buttonText}>Otorgar Permiso</Text>
                </TouchableOpacity>
            </View>
        );
    }

    // Función para tomar foto
    const takePicture = async () => {
        if (cameraRef.current) {
            try {
                const photo = await cameraRef.current.takePictureAsync({
                    quality: 1,
                    exif: true,
                });
                setPhoto(photo.uri);

                // 🎯 RETO 1: Mostrar información de la imagen
                setPhotoInfo({
                    width: photo.width,
                    height: photo.height,
                });
            } catch (error) {
                console.error("Error al tomar foto:", error);
                Alert.alert("Error", "No se pudo tomar la foto");
            }
        }
    };

    // Función para guardar en galería
    const saveToGallery = async () => {
        if (!photo) return;

        // Solicitar permiso de media library si no lo tiene
        if (!mediaPermission?.granted) {
            const { status } = await requestMediaPermission();
            if (status !== 'granted') {
                Alert.alert("Permiso denegado", "No se puede guardar sin permiso de galería");
                return;
            }
        }

        try {
            const asset = await MediaLibrary.createAssetAsync(photo);
            await MediaLibrary.createAlbumAsync("ClaseSensores", asset, false);
            Alert.alert("¡Éxito!", "Foto guardada en galería");
        } catch (error) {
            console.error("Error al guardar:", error);
            Alert.alert("Error", "No se pudo guardar la foto");
        }
    };

    // Función para cambiar cámara
    const toggleCameraFacing = () => {
        setFacing(current => (current === 'back' ? 'front' : 'back'));
    };

    // Si hay una foto tomada, mostrar preview
    if (photo) {
        return (
            <View style={styles.container}>
                <Text style={styles.title}>Vista Previa</Text>
                <Image source={{ uri: photo }} style={styles.preview} />

                {/* 🎯 RETO 1: Mostrar información de la imagen */}
                {photoInfo && (
                    <View style={styles.infoContainer}>
                        <Text style={styles.infoText}>📏 Ancho: {photoInfo.width}px</Text>
                        <Text style={styles.infoText}>📐 Alto: {photoInfo.height}px</Text>
                    </View>
                )}

                <View style={styles.buttonRow}>
                    <TouchableOpacity style={styles.buttonSecondary} onPress={() => setPhoto(null)}>
                        <Text style={styles.buttonText}>🔄 Tomar otra</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.button} onPress={saveToGallery}>
                        <Text style={styles.buttonText}>💾 Guardar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    // Mostrar cámara
    return (
        <View style={styles.container}>
            <Text style={styles.title}>📷 Cámara</Text>
            <CameraView style={styles.camera} facing={facing} ref={cameraRef}>
                <View style={styles.cameraControls}>
                    <TouchableOpacity style={styles.flipButton} onPress={toggleCameraFacing}>
                        <Text style={styles.flipText}>🔄 Voltear</Text>
                    </TouchableOpacity>
                </View>
            </CameraView>
            <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
                <Text style={styles.captureText}>📸 Capturar</Text>
            </TouchableOpacity>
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
        marginVertical: 20,
    },
    message: {
        fontSize: 18,
        color: '#fff',
        textAlign: 'center',
        marginBottom: 20,
    },
    camera: {
        flex: 1,
        borderRadius: 20,
        overflow: 'hidden',
    },
    cameraControls: {
        flex: 1,
        backgroundColor: 'transparent',
        justifyContent: 'flex-start',
        padding: 20,
    },
    flipButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        padding: 15,
        borderRadius: 10,
        alignSelf: 'flex-end',
    },
    flipText: {
        fontSize: 16,
        color: '#fff',
        fontWeight: 'bold',
    },
    captureButton: {
        backgroundColor: '#e63946',
        padding: 20,
        borderRadius: 15,
        marginTop: 20,
        alignItems: 'center',
    },
    captureText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
    button: {
        backgroundColor: '#06d6a0',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        flex: 1,
        marginHorizontal: 5,
    },
    buttonSecondary: {
        backgroundColor: '#457b9d',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        flex: 1,
        marginHorizontal: 5,
    },
    buttonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff',
    },
    buttonRow: {
        flexDirection: 'row',
        marginTop: 20,
    },
    preview: {
        flex: 1,
        borderRadius: 20,
        marginVertical: 10,
    },
    infoContainer: {
        backgroundColor: 'rgba(6, 214, 160, 0.2)',
        padding: 15,
        borderRadius: 10,
        marginVertical: 10,
    },
    infoText: {
        fontSize: 16,
        color: '#06d6a0',
        fontWeight: 'bold',
        marginVertical: 3,
    },
});

export default CameraScreen;