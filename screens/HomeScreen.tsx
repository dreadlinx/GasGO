import React, { useState, useMemo } from 'react';
import {
    View,
    Text,
    TextInput,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    Dimensions,
    ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import {
    suppliers,
    CYLINDER_SIZES,
    CylinderSize,
    Supplier,
    StockLevel,
} from '../data/suppliers';

// ─── Brand Tokens ───────────────────────────────────────────
const COLORS = {
    bg: '#0D0D1A',
    surface: '#161625',
    card: '#1C1C32',
    cardBorder: '#2A2A44',
    brand: '#FF6B00',
    brandDim: 'rgba(255,107,0,0.15)',
    brandGlow: 'rgba(255,107,0,0.35)',
    white: '#FFFFFF',
    textPrimary: '#F0F0F5',
    textSecondary: '#9090AA',
    textMuted: '#60607A',
    star: '#FFB800',
    success: '#00D97E',
    successBg: 'rgba(0,217,126,0.12)',
    warning: '#FFB800',
    warningBg: 'rgba(255,184,0,0.12)',
    danger: '#FF4D6A',
    dangerBg: 'rgba(255,77,106,0.12)',
    verified: '#3B82F6',
};

const { width } = Dimensions.get('window');

// ─── Sort Types ─────────────────────────────────────────────
type SortOption = 'price' | 'distance' | 'rating';

// ─── Stock Badge Component ──────────────────────────────────
const StockBadge: React.FC<{ level: StockLevel }> = ({ level }) => {
    const config = {
        'In Stock': { bg: COLORS.successBg, color: COLORS.success, icon: '●' },
        'Low Stock': { bg: COLORS.warningBg, color: COLORS.warning, icon: '●' },
        'Out of Stock': { bg: COLORS.dangerBg, color: COLORS.danger, icon: '●' },
    };
    const { bg, color, icon } = config[level];
    return (
        <View style={[styles.stockBadge, { backgroundColor: bg }]}>
            <Text style={[styles.stockDot, { color }]}>{icon}</Text>
            <Text style={[styles.stockText, { color }]}>{level}</Text>
        </View>
    );
};

// ─── Star Rating Component ──────────────────────────────────
const StarRating: React.FC<{ rating: number; count: number }> = ({
    rating,
    count,
}) => (
    <View style={styles.ratingRow}>
        <Text style={styles.starIcon}>★</Text>
        <Text style={styles.ratingValue}>{rating.toFixed(1)}</Text>
        <Text style={styles.reviewCount}>({count})</Text>
    </View>
);

// ─── Supplier Card ───────────────────────────────────────────
const SupplierCard: React.FC<{
    supplier: Supplier;
    selectedSize: CylinderSize;
    onOrderPress: () => void;
}> = ({ supplier, selectedSize, onOrderPress }) => {
    const price = supplier.prices[selectedSize];

    return (
        <TouchableOpacity activeOpacity={0.85} style={styles.card}>
            {/* Card Header */}
            <View style={styles.cardHeader}>
                <View style={styles.cardHeaderLeft}>
                    <View style={styles.supplierAvatar}>
                        <Text style={styles.avatarText}>
                            {supplier.name.charAt(0).toUpperCase()}
                        </Text>
                    </View>
                    <View style={styles.supplierInfo}>
                        <View style={styles.nameRow}>
                            <Text style={styles.supplierName} numberOfLines={1}>
                                {supplier.name}
                            </Text>
                            {supplier.verified && (
                                <View style={styles.verifiedBadge}>
                                    <Text style={styles.verifiedIcon}>✓</Text>
                                </View>
                            )}
                        </View>
                        <Text style={styles.supplierArea} numberOfLines={1}>
                            {supplier.area}
                        </Text>
                    </View>
                </View>
                <StockBadge level={supplier.stockLevel} />
            </View>

            {/* Divider */}
            <View style={styles.divider} />

            {/* Card Body — Key Info Grid */}
            <View style={styles.cardBody}>
                {/* Price */}
                <View style={styles.infoBlock}>
                    <Text style={styles.infoLabel}>Price ({selectedSize})</Text>
                    <Text style={styles.priceValue}>R{price}</Text>
                </View>

                {/* Distance */}
                <View style={styles.infoBlock}>
                    <Text style={styles.infoLabel}>Distance</Text>
                    <Text style={styles.infoValue}>{supplier.distance} km</Text>
                </View>

                {/* Rating */}
                <View style={styles.infoBlock}>
                    <Text style={styles.infoLabel}>Rating</Text>
                    <StarRating rating={supplier.rating} count={supplier.reviewCount} />
                </View>

                {/* Delivery */}
                <View style={styles.infoBlock}>
                    <Text style={styles.infoLabel}>Delivery</Text>
                    <Text style={styles.infoValue}>{supplier.deliveryTime}</Text>
                </View>
            </View>

            {/* Order Button */}
            <TouchableOpacity
                activeOpacity={0.8}
                style={[
                    styles.orderButton,
                    supplier.stockLevel === 'Out of Stock' && styles.orderButtonDisabled,
                ]}
                disabled={supplier.stockLevel === 'Out of Stock'}
                onPress={onOrderPress}
            >
                <Text
                    style={[
                        styles.orderButtonText,
                        supplier.stockLevel === 'Out of Stock' &&
                        styles.orderButtonTextDisabled,
                    ]}
                >
                    {supplier.stockLevel === 'Out of Stock'
                        ? 'Unavailable'
                        : 'Order Now'}
                </Text>
            </TouchableOpacity>
        </TouchableOpacity>
    );
};

// ─── Main Home Screen ───────────────────────────────────────
const HomeScreen: React.FC = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedSize, setSelectedSize] = useState<CylinderSize>('9kg');
    const [sortBy, setSortBy] = useState<SortOption>('distance');

    const filteredAndSorted = useMemo(() => {
        let result = [...suppliers];

        // Filter by search
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            result = result.filter(
                (s) =>
                    s.name.toLowerCase().includes(q) ||
                    s.area.toLowerCase().includes(q)
            );
        }

        // Sort
        switch (sortBy) {
            case 'price':
                result.sort((a, b) => a.prices[selectedSize] - b.prices[selectedSize]);
                break;
            case 'distance':
                result.sort((a, b) => a.distance - b.distance);
                break;
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
        }

        return result;
    }, [searchQuery, selectedSize, sortBy]);

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

            {/* ─── Header ───────────────────────────────────── */}
            <View style={styles.header}>
                <View style={styles.headerTop}>
                    <View>
                        <Text style={styles.appTitle}>
                            Gas<Text style={styles.appTitleAccent}>Go</Text>
                        </Text>
                        <Text style={styles.appSubtitle}>LP Gas Marketplace</Text>
                    </View>
                    <View style={styles.locationPill}>
                        <Text style={styles.locationIcon}>📍</Text>
                        <Text style={styles.locationText}>Johannesburg</Text>
                    </View>
                </View>

                {/* ─── Search Bar ─────────────────────────────── */}
                <View style={styles.searchContainer}>
                    <Text style={styles.searchIcon}>🔍</Text>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search suppliers or areas..."
                        placeholderTextColor={COLORS.textMuted}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery('')}>
                            <Text style={styles.clearIcon}>✕</Text>
                        </TouchableOpacity>
                    )}
                </View>

                {/* ─── Cylinder Size Tabs ─────────────────────── */}
                <View style={styles.sizeTabsWrapper}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.sizeTabs}
                    >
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
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* ─── Sort Options ───────────────────────────── */}
                <View style={styles.sortRow}>
                    <Text style={styles.sortLabel}>Sort by</Text>
                    <View style={styles.sortButtons}>
                        {(['price', 'distance', 'rating'] as SortOption[]).map(
                            (option) => (
                                <TouchableOpacity
                                    key={option}
                                    activeOpacity={0.8}
                                    onPress={() => setSortBy(option)}
                                    style={[
                                        styles.sortButton,
                                        sortBy === option && styles.sortButtonActive,
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.sortButtonText,
                                            sortBy === option && styles.sortButtonTextActive,
                                        ]}
                                    >
                                        {option === 'price'
                                            ? '💰 Price'
                                            : option === 'distance'
                                                ? '📍 Distance'
                                                : '⭐ Rating'}
                                    </Text>
                                </TouchableOpacity>
                            )
                        )}
                    </View>
                </View>
            </View>

            {/* ─── Supplier Count ───────────────────────────── */}
            <View style={styles.resultBar}>
                <Text style={styles.resultCount}>
                    {filteredAndSorted.length} supplier
                    {filteredAndSorted.length !== 1 ? 's' : ''} nearby
                </Text>
            </View>

            {/* ─── Supplier List ────────────────────────────── */}
            <FlatList
                data={filteredAndSorted}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <SupplierCard
                        supplier={item}
                        selectedSize={selectedSize}
                        onOrderPress={() => navigation.navigate('Order', { supplier: item, selectedSize })}
                    />
                )}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyIcon}>🔍</Text>
                        <Text style={styles.emptyTitle}>No suppliers found</Text>
                        <Text style={styles.emptySubtitle}>
                            Try adjusting your search or filters
                        </Text>
                    </View>
                }
            />
        </View>
    );
};

// ─── Styles ─────────────────────────────────────────────────
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.bg,
    },

    // Header
    header: {
        backgroundColor: COLORS.surface,
        paddingTop: 54,
        paddingHorizontal: 20,
        paddingBottom: 16,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.cardBorder,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 18,
    },
    appTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: COLORS.white,
        letterSpacing: -0.5,
    },
    appTitleAccent: {
        color: COLORS.brand,
    },
    appSubtitle: {
        fontSize: 13,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    locationPill: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.brandDim,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    locationIcon: {
        fontSize: 14,
        marginRight: 4,
    },
    locationText: {
        fontSize: 13,
        color: COLORS.brand,
        fontWeight: '600',
    },

    // Search
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.card,
        borderRadius: 14,
        paddingHorizontal: 14,
        height: 48,
        borderWidth: 1,
        borderColor: COLORS.cardBorder,
        marginBottom: 14,
    },
    searchIcon: {
        fontSize: 16,
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        fontSize: 15,
        color: COLORS.textPrimary,
        height: 48,
    },
    clearIcon: {
        fontSize: 16,
        color: COLORS.textMuted,
        padding: 4,
    },

    // Size Tabs
    sizeTabsWrapper: {
        marginBottom: 14,
    },
    sizeTabs: {
        flexDirection: 'row',
        gap: 10,
    },
    sizeTab: {
        paddingHorizontal: 22,
        paddingVertical: 10,
        borderRadius: 12,
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.cardBorder,
    },
    sizeTabActive: {
        backgroundColor: COLORS.brand,
        borderColor: COLORS.brand,
        shadowColor: COLORS.brand,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 6,
    },
    sizeTabText: {
        fontSize: 15,
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    sizeTabTextActive: {
        color: COLORS.white,
    },

    // Sort
    sortRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    sortLabel: {
        fontSize: 13,
        color: COLORS.textMuted,
        fontWeight: '500',
    },
    sortButtons: {
        flexDirection: 'row',
        gap: 8,
        flex: 1,
    },
    sortButton: {
        paddingHorizontal: 12,
        paddingVertical: 7,
        borderRadius: 10,
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.cardBorder,
    },
    sortButtonActive: {
        backgroundColor: COLORS.brandDim,
        borderColor: COLORS.brand,
    },
    sortButtonText: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    sortButtonTextActive: {
        color: COLORS.brand,
    },

    // Result bar
    resultBar: {
        paddingHorizontal: 20,
        paddingVertical: 12,
    },
    resultCount: {
        fontSize: 14,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },

    // List
    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 32,
    },

    // Card
    card: {
        backgroundColor: COLORS.card,
        borderRadius: 18,
        padding: 18,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: COLORS.cardBorder,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
        elevation: 4,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    cardHeaderLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginRight: 10,
    },
    supplierAvatar: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: COLORS.brandDim,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    avatarText: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.brand,
    },
    supplierInfo: {
        flex: 1,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    supplierName: {
        fontSize: 17,
        fontWeight: '700',
        color: COLORS.textPrimary,
        flexShrink: 1,
    },
    verifiedBadge: {
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: COLORS.verified,
        justifyContent: 'center',
        alignItems: 'center',
    },
    verifiedIcon: {
        fontSize: 10,
        color: COLORS.white,
        fontWeight: '800',
    },
    supplierArea: {
        fontSize: 13,
        color: COLORS.textSecondary,
        marginTop: 2,
    },

    // Stock badge
    stockBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        gap: 4,
    },
    stockDot: {
        fontSize: 8,
    },
    stockText: {
        fontSize: 11,
        fontWeight: '700',
    },

    // Divider
    divider: {
        height: 1,
        backgroundColor: COLORS.cardBorder,
        marginVertical: 14,
    },

    // Card body info grid
    cardBody: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
        marginBottom: 14,
    },
    infoBlock: {
        width: (width - 32 - 36 - 18) / 2,
        backgroundColor: COLORS.surface,
        borderRadius: 12,
        padding: 12,
    },
    infoLabel: {
        fontSize: 11,
        color: COLORS.textMuted,
        fontWeight: '500',
        marginBottom: 4,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    priceValue: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.brand,
    },
    infoValue: {
        fontSize: 15,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },

    // Rating
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    starIcon: {
        fontSize: 16,
        color: COLORS.star,
    },
    ratingValue: {
        fontSize: 15,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    reviewCount: {
        fontSize: 12,
        color: COLORS.textMuted,
    },

    // Order button
    orderButton: {
        backgroundColor: COLORS.brand,
        borderRadius: 14,
        paddingVertical: 14,
        alignItems: 'center',
        shadowColor: COLORS.brand,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 10,
        elevation: 5,
    },
    orderButtonDisabled: {
        backgroundColor: COLORS.cardBorder,
        shadowOpacity: 0,
        elevation: 0,
    },
    orderButtonText: {
        fontSize: 15,
        fontWeight: '700',
        color: COLORS.white,
        letterSpacing: 0.3,
    },
    orderButtonTextDisabled: {
        color: COLORS.textMuted,
    },

    // Empty state
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyIcon: {
        fontSize: 48,
        marginBottom: 16,
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 6,
    },
    emptySubtitle: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
});

export default HomeScreen;
