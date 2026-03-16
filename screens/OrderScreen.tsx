import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { CYLINDER_SIZES, CylinderSize } from '../data/suppliers';

type Props = NativeStackScreenProps<RootStackParamList, 'Order'>;

// ─── Brand Tokens ───────────────────────────────────────────
const COLORS = {
    bg: '#0D0D1A',
    surface: '#161625',
    card: '#1C1C32',
    cardBorder: '#2A2A44',
    brand: '#FF6B00',
    brandDim: 'rgba(255,107,0,0.15)',
    white: '#FFFFFF',
    textPrimary: '#F0F0F5',
    textSecondary: '#9090AA',
    textMuted: '#60607A',
    star: '#FFB800',
    inputBg: '#12121F',
};

const PAYMENT_METHODS = ['Card', 'Ozow EFT', 'SnapScan'] as const;
type PaymentMethod = typeof PAYMENT_METHODS[number];

const OrderScreen: React.FC<Props> = ({ route, navigation }) => {
    const { supplier, selectedSize: initialSize } = route.params;

    const [selectedSize, setSelectedSize] = useState<CylinderSize>(initialSize);
    const [quantity, setQuantity] = useState(1);
    const [address, setAddress] = useState('');
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Card');

    const DELIVERY_FEE = 25;
    const unitPrice = supplier.prices[selectedSize];
    const subtotal = unitPrice * quantity;
    const total = subtotal + DELIVERY_FEE;

    const handleConfirmOrder = () => {
        // Basic validation
        if (!address.trim()) {
            alert('Please enter a delivery address');
            return;
        }

        // Generate random order number
        const orderNumber = `#GAS-${Math.floor(1000 + Math.random() * 9000)}`;
        navigation.navigate('Tracking', { orderNumber, supplier });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Order Summary</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Supplier Info */}
                <View style={styles.supplierCard}>
                    <Text style={styles.supplierName}>{supplier.name}</Text>
                    <View style={styles.supplierSubRow}>
                        <Text style={styles.starText}>⭐ {supplier.rating.toFixed(1)}</Text>
                        <Text style={styles.dotSeparator}>•</Text>
                        <Text style={styles.areaText}>{supplier.area}</Text>
                    </View>
                </View>

                <View style={styles.divider} />

                {/* Cylinder Size Selector */}
                <Text style={styles.sectionTitle}>Select Cylinder Size</Text>
                <View style={styles.sizeTabs}>
                    {CYLINDER_SIZES.map((size) => (
                        <TouchableOpacity
                            key={size}
                            activeOpacity={0.8}
                            onPress={() => setSelectedSize(size)}
                            style={[
                                styles.sizeTab,
                                selectedSize === size && styles.sizeTabActive,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.sizeTabText,
                                    selectedSize === size && styles.sizeTabTextActive,
                                ]}
                            >
                                {size}
                            </Text>
                            <Text
                                style={[
                                    styles.sizePriceText,
                                    selectedSize === size && styles.sizeTabTextActive,
                                ]}
                            >
                                R{supplier.prices[size]}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Quantity Picker */}
                <Text style={styles.sectionTitle}>Quantity</Text>
                <View style={styles.quantityRow}>
                    <TouchableOpacity
                        style={styles.qtyButton}
                        onPress={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                        <Text style={styles.qtyButtonText}>−</Text>
                    </TouchableOpacity>
                    <Text style={styles.qtyValue}>{quantity}</Text>
                    <TouchableOpacity
                        style={styles.qtyButton}
                        onPress={() => setQuantity(quantity + 1)}
                    >
                        <Text style={styles.qtyButtonText}>+</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.divider} />

                {/* Delivery Address */}
                <Text style={styles.sectionTitle}>Delivery Address</Text>
                <TextInput
                    style={styles.input}
                    placeholder="e.g. 123 Main St, Apartment 4B"
                    placeholderTextColor={COLORS.textMuted}
                    value={address}
                    onChangeText={setAddress}
                />

                {/* Payment Method */}
                <Text style={styles.sectionTitle}>Payment Method</Text>
                <View style={styles.paymentMethods}>
                    {PAYMENT_METHODS.map((method) => (
                        <TouchableOpacity
                            key={method}
                            activeOpacity={0.8}
                            onPress={() => setPaymentMethod(method)}
                            style={[
                                styles.paymentTab,
                                paymentMethod === method && styles.paymentTabActive,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.paymentTabText,
                                    paymentMethod === method && styles.paymentTabTextActive,
                                ]}
                            >
                                {method}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Order Totals */}
                <View style={styles.totalsContainer}>
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Subtotal</Text>
                        <Text style={styles.totalValue}>R{subtotal}</Text>
                    </View>
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Delivery Fee</Text>
                        <Text style={styles.totalValue}>R{DELIVERY_FEE}</Text>
                    </View>
                    <View style={[styles.totalRow, styles.grandTotalRow]}>
                        <Text style={styles.grandTotalLabel}>Total</Text>
                        <Text style={styles.grandTotalValue}>R{total}</Text>
                    </View>
                </View>
            </ScrollView>

            {/* Confirm Button */}
            <View style={styles.footer}>
                <TouchableOpacity
                    activeOpacity={0.8}
                    style={styles.confirmButton}
                    onPress={handleConfirmOrder}
                >
                    <Text style={styles.confirmButtonText}>Confirm Order (R{total})</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.bg,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: COLORS.surface,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.cardBorder,
    },
    backButton: {
        padding: 8,
        marginLeft: -8,
    },
    backIcon: {
        color: COLORS.white,
        fontSize: 24,
        fontWeight: '600',
    },
    headerTitle: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: '700',
    },
    placeholder: {
        width: 40,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    supplierCard: {
        marginBottom: 20,
    },
    supplierName: {
        fontSize: 24,
        fontWeight: '800',
        color: COLORS.white,
        marginBottom: 6,
    },
    supplierSubRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    starText: {
        fontSize: 14,
        color: COLORS.star,
        fontWeight: '600',
    },
    dotSeparator: {
        color: COLORS.textMuted,
        marginHorizontal: 8,
    },
    areaText: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.cardBorder,
        marginVertical: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.white,
        marginBottom: 12,
    },
    sizeTabs: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginBottom: 24,
    },
    sizeTab: {
        flex: 1,
        minWidth: '40%',
        paddingVertical: 14,
        paddingHorizontal: 12,
        borderRadius: 12,
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.cardBorder,
        alignItems: 'center',
    },
    sizeTabActive: {
        backgroundColor: COLORS.brand,
        borderColor: COLORS.brand,
    },
    sizeTabText: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textSecondary,
        marginBottom: 4,
    },
    sizePriceText: {
        fontSize: 14,
        color: COLORS.textMuted,
    },
    sizeTabTextActive: {
        color: COLORS.white,
    },
    quantityRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.card,
        borderRadius: 12,
        alignSelf: 'flex-start',
        borderWidth: 1,
        borderColor: COLORS.cardBorder,
    },
    qtyButton: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    qtyButtonText: {
        fontSize: 20,
        color: COLORS.brand,
        fontWeight: '600',
    },
    qtyValue: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.white,
        minWidth: 40,
        textAlign: 'center',
    },
    input: {
        backgroundColor: COLORS.inputBg,
        borderWidth: 1,
        borderColor: COLORS.cardBorder,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
        color: COLORS.white,
        marginBottom: 24,
    },
    paymentMethods: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 24,
    },
    paymentTab: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 10,
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.cardBorder,
        alignItems: 'center',
    },
    paymentTabActive: {
        backgroundColor: COLORS.brandDim,
        borderColor: COLORS.brand,
    },
    paymentTabText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    paymentTabTextActive: {
        color: COLORS.brand,
    },
    totalsContainer: {
        backgroundColor: COLORS.card,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.cardBorder,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    totalLabel: {
        fontSize: 15,
        color: COLORS.textSecondary,
    },
    totalValue: {
        fontSize: 15,
        color: COLORS.white,
        fontWeight: '600',
    },
    grandTotalRow: {
        marginBottom: 0,
        marginTop: 8,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: COLORS.cardBorder,
    },
    grandTotalLabel: {
        fontSize: 18,
        fontWeight: '800',
        color: COLORS.white,
    },
    grandTotalValue: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.brand,
    },
    footer: {
        padding: 20,
        backgroundColor: COLORS.surface,
        borderTopWidth: 1,
        borderTopColor: COLORS.cardBorder,
    },
    confirmButton: {
        backgroundColor: COLORS.brand,
        borderRadius: 14,
        paddingVertical: 16,
        alignItems: 'center',
        shadowColor: COLORS.brand,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 10,
        elevation: 5,
    },
    confirmButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.white,
        letterSpacing: 0.5,
    },
});

export default OrderScreen;
