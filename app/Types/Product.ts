export interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    short_description: string;
    category: string;
    image: string;
    rating: {
        rate: number;
        count: number;
    };
}