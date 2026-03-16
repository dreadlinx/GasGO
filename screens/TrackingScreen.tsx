import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    Linking,
    Animated,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Tracking'>;

const COLORS = {
    bg: '#0D0D1A',
    surface: '#161625',
    card: '#1C1C32',
    cardBorder: '#2A2A44',
    brand: '#FF6B00',
    white: '#FFFFFF',
    textSecondary: '#9090AA',
    textMuted: '#60607A',
    star: '#FFB800',
    success: '#00D97E',
};

const TRACKING_STEPS = [
    'Order Confirmed',
    'Preparing',
    'Driver Assigned',
    'Out for Delivery',
    'Delivered',
];

const TrackingScreen: React.FC<Props> = ({ route, navigation }) => {
    const { orderNumber, supplier } = route.params;

    const [currentStep, setCurrentStep] = useState(0);
    const [eta, setEta] = useState(25);

    // Animated pulse for map icon
    const pulseAnim = new Animated.Value(1);

    useEffect(() => {
        // Pulse animation
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.2,
                    duration: 1000,
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 1000,
                    useNativeDriver: true,
                }),
            ])
        ).start();

        // Auto-advance logic (every 4 seconds)
        const interval = setInterval(() => {
            setCurrentStep((prev) => {
                if (prev < TRACKING_STEPS.length - 1) {
                    setEta((e) => Math.max(0, e - 6)); // Reduce ETA by 6 mins each step roughly
                    return prev + 1;
                }
                clearInterval(interval);
                return prev;
            });
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    const isDelivered = currentStep === TRACKING_STEPS.length - 1;

    const handleCallDriver = () => {
        Linking.openURL('tel:+27821234567');
    };

    const handleFinish = () => {
        // Go home and reset the stack history
        navigation.popToTop();
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Order {orderNumber}</Text>
                <Text style={styles.headerSubtitle}>{supplier.name}</Text>
            </View>

            {/* Map Placeholder */}
            <View style={styles.mapContainer}>
                <Animated.Text
                    style={[styles.mapIcon, { transform: [{ scale: pulseAnim }] }]}
                >
                    {isDelivered ? '🎉' : '🚚'}
                </Animated.Text>
                <Text style={styles.mapText}>
                    {isDelivered
                        ? 'Delivery Complete!'
                        : `Driver is on the way • ${eta} mins away`}
                </Text>
            </View>

            {/* Progress Tracker */}
            <View style={styles.trackerCard}>
                {TRACKING_STEPS.map((step, index) => {
                    const isCompleted = index <= currentStep;
                    const isActive = index === currentStep;

                    return (
                        <View key={step} style={styles.stepRow}>
                            {/* Timeline visuals */}
                            <View style={styles.timelineColumn}>
                                <View
                                    style={[
                                        styles.stepDot,
                                        isCompleted && styles.stepDotCompleted,
                                        isActive && styles.stepDotActive,
                                    ]}
                                />
                                {index < TRACKING_STEPS.length - 1 && (
                                    <View
                                        style={[
                                            styles.stepLine,
                                            isCompleted && index < currentStep && styles.stepLineCompleted,
                                        ]}
                                    />
                                )}
                            </View>

                            {/* Step Text */}
                            <Text
                                style={[
                                    styles.stepText,
                                    isCompleted && styles.stepTextCompleted,
                                    isActive && styles.stepTextActive,
                                ]}
                            >
                                {step}
                            </Text>
                        </View>
                    );
                })}
            </View>

            {/* Driver Info OR Completion Screen */}
            <View style={styles.bottomSection}>
                {isDelivered ? (
                    <View style={styles.completionCard}>
                        <Text style={styles.completionTitle}>Rate Your Delivery</Text>
                        <View style={styles.starsRow}>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Text key={star} style={styles.bigStar}>
                                    ★
                                </Text>
                            ))}
                        </View>
                        <TouchableOpacity style={styles.actionButton} onPress={handleFinish}>
                            <Text style={styles.actionButtonText}>Back to Home</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.driverCard}>
                        <View style={styles.driverDetails}>
                            <View style={styles.driverAvatar}>
                                <Text style={styles.avatarText}>S</Text>
                            </View>
                            <View>
                                <Text style={styles.driverName}>Sipho M.</Text>
                                <Text style={styles.driverVehicle}>Toyota Hilux • ND 123 456</Text>
                                <Text style={styles.driverRating}>⭐ 4.9 (120 deliveries)</Text>
                            </View>
                        </View>
                        <TouchableOpacity style={styles.callButton} onPress={handleCallDriver}>
                            <Text style={styles.callIcon}>📞</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.bg,
    },
    header: {
        backgroundColor: COLORS.surface,
        paddingVertical: 20,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: COLORS.cardBorder,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.white,
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },

    // Map Placeholder
    mapContainer: {
        height: 180,
        backgroundColor: '#11111C',
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: COLORS.cardBorder,
    },
    mapIcon: {
        fontSize: 48,
        marginBottom: 12,
    },
    mapText: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.white,
    },

    // Tracker
    trackerCard: {
        padding: 24,
        flex: 1,
    },
    stepRow: {
        flexDirection: 'row',
        marginBottom: 0,
    },
    timelineColumn: {
        alignItems: 'center',
        marginRight: 16,
        width: 24,
    },
    stepDot: {
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: COLORS.cardBorder,
        borderWidth: 2,
        borderColor: COLORS.bg,
        zIndex: 2,
    },
    stepDotCompleted: {
        backgroundColor: COLORS.success,
    },
    stepDotActive: {
        backgroundColor: COLORS.brand,
        transform: [{ scale: 1.3 }],
    },
    stepLine: {
        width: 2,
        height: 48, // Control spacing between steps
        backgroundColor: COLORS.cardBorder,
        marginTop: -4,
        marginBottom: -4,
        zIndex: 1,
    },
    stepLineCompleted: {
        backgroundColor: COLORS.success,
    },
    stepText: {
        fontSize: 16,
        fontWeight: '500',
        color: COLORS.textMuted,
        marginTop: -2,
        flex: 1,
    },
    stepTextCompleted: {
        color: COLORS.white,
    },
    stepTextActive: {
        color: COLORS.brand,
        fontWeight: '700',
    },

    // Bottom Section (Driver or Rating)
    bottomSection: {
        padding: 24,
        backgroundColor: COLORS.surface,
        borderTopWidth: 1,
        borderTopColor: COLORS.cardBorder,
    },
    driverCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    driverDetails: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    driverAvatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: COLORS.brand,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    avatarText: {
        fontSize: 22,
        fontWeight: '800',
        color: COLORS.white,
    },
    driverName: {
        fontSize: 17,
        fontWeight: '700',
        color: COLORS.white,
        marginBottom: 4,
    },
    driverVehicle: {
        fontSize: 13,
        color: COLORS.textSecondary,
        marginBottom: 2,
    },
    driverRating: {
        fontSize: 12,
        color: COLORS.star,
    },
    callButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#3B82F6',
        justifyContent: 'center',
        alignItems: 'center',
    },
    callIcon: {
        fontSize: 20,
        color: COLORS.white,
    },

    // Completion specific
    completionCard: {
        alignItems: 'center',
    },
    completionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.white,
        marginBottom: 16,
    },
    starsRow: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 24,
    },
    bigStar: {
        fontSize: 36,
        color: COLORS.star,
    },
    actionButton: {
        backgroundColor: COLORS.brand,
        paddingVertical: 14,
        paddingHorizontal: 32,
        borderRadius: 12,
        width: '100%',
        alignItems: 'center',
    },
    actionButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.white,
    },
});

export default TrackingScreen;
