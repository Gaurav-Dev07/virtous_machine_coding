export const ALL_PRODUCTS = [
    {
        id: 1,
        name: "Product 1",
        category: "Category 1"
    },
    {
        id: 2,
        name: "Product 2",
        category: "Category 2"
    },
    {
        id: 3,
        name: "Product 3",
        category: "Category 3"
    },
    {
        id: 4,
        name: "Product 4",
        category: "Category 4"
    },
    {
        id: 5,
        name: "Product 5",
        category: "Category 5"
    },
    {
        id: 6,
        name: "Product 6",
        category: "Category 6"
    }
]

export const PRODUCT_REVIEWS = [
    {id: 1, comment: "Great product!", rating: 5, productId: 1, userId: 1, helpfulUserIds: [2]},
    {id: 2, comment: "Good value for money.", rating: 4, productId: 1, userId: 2, helpfulUserIds: []},
    {id: 3, comment: "Average quality.", rating: 3, productId: 1, userId: 3, helpfulUserIds: []},
    {id: 4, comment: "Not satisfied.", rating: 2, productId: 1, userId: 4, helpfulUserIds: []},
    {id: 6, comment: "Decent product, but delivery was slow.", rating: 3, productId: 2, userId: 3, helpfulUserIds: []},
    {id: 7, comment: "Quality could be better.", rating: 2, productId: 3, userId: 2, helpfulUserIds: [1]},
    {id: 8, comment: "Stopped working after a few days.", rating: 1, productId: 3, userId: 4, helpfulUserIds: []},
    {id: 9, comment: "Reliable and easy to use.", rating: 5, productId: 4, userId: 2, helpfulUserIds: [1, 3]},
    {id: 10, comment: "Good features for the price.", rating: 4, productId: 4, userId: 5, helpfulUserIds: []},
    {id: 11, comment: "Nice design and solid performance.", rating: 4, productId: 5, userId: 1, helpfulUserIds: []},
    {id: 12, comment: "Meets expectations.", rating: 3, productId: 5, userId: 4, helpfulUserIds: [2]},
    {id: 13, comment: "Excellent purchase.", rating: 5, productId: 6, userId: 3, helpfulUserIds: [1]},
    {id: 14, comment: "Very satisfied with it.", rating: 4, productId: 6, userId: 5, helpfulUserIds: []},
]
