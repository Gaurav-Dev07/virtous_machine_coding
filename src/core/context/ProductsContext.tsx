import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { ALL_PRODUCTS, PRODUCT_REVIEWS } from "../../db";
import { ProductItem, ProductReviewItem } from "../utils/interface";

interface ProductsContextValue {
  products: ProductItem[];
  reviews: ProductReviewItem[];
  currentUserId: number;
  addReview: (productId: number, rating: number, comment: string) => void;
  editReview: (reviewId: number, rating: number, comment: string) => void;
  deleteReview: (reviewId: number) => void;
  toggleHelpful: (reviewId: number) => void;
}

const ProductsContext = createContext<ProductsContextValue | undefined>(undefined);
const CHANNEL_NAME = "products-app-reviews";

const getCurrentUserId = () => {
  const savedUserId = sessionStorage.getItem("productsAppUserId");
  if (savedUserId) {
    return Number(savedUserId);
  }

  const userId = Math.floor(Math.random() * 9000) + 1000;
  sessionStorage.setItem("productsAppUserId", String(userId));
  return userId;
};

export const ProductsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products] = useState<ProductItem[]>(ALL_PRODUCTS);
  const [reviews, setReviews] = useState<ProductReviewItem[]>(PRODUCT_REVIEWS);
  const [currentUserId] = useState(getCurrentUserId);
  const channelRef = useRef<BroadcastChannel | null>(null);
  const tabId = useRef(`${Date.now()}-${Math.random()}`);

  useEffect(() => {
    if (!("BroadcastChannel" in window)) {
      return;
    }

    const channel = new BroadcastChannel(CHANNEL_NAME);
    channelRef.current = channel;

    channel.onmessage = (event) => {
      const message = event.data;
      if (message?.tabId === tabId.current || message?.type !== "helpful") {
        return;
      }

      setReviews((currentReviews) =>
        currentReviews.map((review) =>
          review.id === message.reviewId
            ? { ...review, helpfulUserIds: message.helpfulUserIds }
            : review
        )
      );
    };

    return () => channel.close();
  }, []);

  const addReview = (productId: number, rating: number, comment: string) => {
    setReviews((currentReviews) => {
      const alreadyReviewed = currentReviews.some(
        (review) => review.productId === productId && review.userId === currentUserId
      );

      if (alreadyReviewed) {
        return currentReviews;
      }

      return [
        ...currentReviews,
        {
          id: Date.now(),
          productId,
          userId: currentUserId,
          rating,
          comment,
          helpfulUserIds: [],
        },
      ];
    });
  };

  const editReview = (reviewId: number, rating: number, comment: string) => {
    setReviews((currentReviews) =>
      currentReviews.map((review) =>
        review.id === reviewId && review.userId === currentUserId
          ? { ...review, rating, comment }
          : review
      )
    );
  };

  const deleteReview = (reviewId: number) => {
    setReviews((currentReviews) =>
      currentReviews.filter((review) => !(review.id === reviewId && review.userId === currentUserId))
    );
  };

  const toggleHelpful = (reviewId: number) => {
    setReviews((currentReviews) =>
      currentReviews.map((review) => {
        if (review.id !== reviewId || review.userId === currentUserId) {
          return review;
        }

        const hasVoted = review.helpfulUserIds.includes(currentUserId);
        const helpfulUserIds = hasVoted
          ? review.helpfulUserIds.filter((userId) => userId !== currentUserId)
          : [...review.helpfulUserIds, currentUserId];

        channelRef.current?.postMessage({
          type: "helpful",
          tabId: tabId.current,
          reviewId,
          helpfulUserIds,
        });

        return { ...review, helpfulUserIds };
      })
    );
  };

  const value = {
    products,
    reviews,
    currentUserId,
    addReview,
    editReview,
    deleteReview,
    toggleHelpful,
  };

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
};

export const useProducts = () => {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error("useProducts must be used inside ProductsProvider");
  }
  return context;
};
