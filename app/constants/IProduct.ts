export interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    stock: number;
    manufacturer: string;
    expiryDate: string;
    unit: {
        primary: string;
        secondary: string;
        conversion: number;
        additionalUnits: { unitName: string; conversion: number }[];
    };
    description: string;
}