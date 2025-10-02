export interface UserInterface {
    email: string;
    password: string;
}

export interface ProductInterface {
    date: Date;
    info: string;
    photo: string;
    price?: number;
    title?: string;
    type?: string;
    id?: string;
}

export interface FbResponse {
    name: string
}

export interface OrderInterface {
    name: string;
    phone: string;
    address: string;
    payment: string;
    price: number;
    date: Date;
    orders: (ProductInterface & { id: string })[];
}