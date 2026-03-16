import { NavigatorScreenParams } from '@react-navigation/native';
import { Supplier, CylinderSize } from '../data/suppliers';

export type RootStackParamList = {
    Home: undefined;
    Order: {
        supplier: Supplier;
        selectedSize: CylinderSize;
    };
    Success: {
        orderNumber: string;
    };
    Tracking: {
        orderNumber: string;
        supplier: Supplier;
    };
};

declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList { }
    }
}
