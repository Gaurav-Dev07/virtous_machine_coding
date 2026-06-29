export interface ProductItem{
    id: number;
    name: string;
    category: string;
}

export interface ProductReviewItem {
    id: number;
    comment: string;
    rating: number;
    productId: number;
    userId: number;
    helpfulUserIds: number[];
}
