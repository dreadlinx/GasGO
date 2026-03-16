import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Success'>;

const COLORS = {
    bg: '#0D0D1A',
    brand: '#FF6B00',
    success: '#00D97E',
    successBg: 'rgba(0,217,126,0.15)',
    white: '#FFFFFF',
    textSecondary: '#9090AA',
};

const SuccessScreen: React.FC<Props> = ({ route, navigation }) => {
    const { orderNumber } = route.params;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.iconCircle}>
                    <Text style={styles.iconText}>✓</Text>
                </View>
                <Text style={styles.title}>Order Confirmed!</Text>
                <Text style={styles.subtitle}>
                    Your gas delivery is on its way. Track your driver or view order details anytime.
                </Text>

                <View style={styles.orderBox}>
                    <Text style={styles.orderLabel}>Order Number</Text>
                    <Text style={styles.orderNumber}>{orderNumber}</Text>
                </View>
            </View>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.homeButton}
                    onPress={() => navigation.popToTop()}
                >
                    <Text style={styles.homeButtonText}>Back to Home</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.bg,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 30,
    },
    iconCircle: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: COLORS.successBg,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    iconText: {
        fontSize: 40,
        color: COLORS.success,
        fontWeight: '800',
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: COLORS.white,
        marginBottom: 12,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 15,
        color: COLORS.textSecondary,
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 40,
    },
    orderBox: {
        backgroundColor: '#1C1C32',
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#2A2A44',
    },
    orderLabel: {
        fontSize: 13,
        color: COLORS.textSecondary,
        marginBottom: 4,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    orderNumber: {
        fontSize: 24,
        fontWeight: '800',
        color: COLORS.brand,
    },
    footer: {
        padding: 24,
    },
    homeButton: {
        backgroundColor: COLORS.brand,
        borderRadius: 14,
        paddingVertical: 16,
        alignItems: 'center',
    },
    homeButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.white,
    },
});

export default SuccessScreen;
