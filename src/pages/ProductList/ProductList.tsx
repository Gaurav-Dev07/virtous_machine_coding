import { Box, Grid, Typography } from "@mui/material";
import React from "react";
import ProductCard from "../../core/feature/products/components/ProductCard/ProductCard";
import { ProductItem } from "../../core/utils/interface";
import { useProducts } from "../../core/context/ProductsContext";

const styles = {
  mainContainer: {
    height: "auto",
    padding: "20px",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "16px",
  },
  gridContainer: {
    width: "100%",
  }
}
const ProductList = () => {
  const { products, reviews } = useProducts();

  const getProductStats = (productId: number) => {
    const productReviews = reviews.filter((review) => review.productId === productId);
    const totalReviews = productReviews.length;
    const averageRating = totalReviews
      ? productReviews.reduce((total, review) => total + review.rating, 0) / totalReviews
      : 0;

    return { averageRating, totalReviews };
  };

  return (
    <Box sx={styles.mainContainer}>
      <Typography variant="h3" sx={{ marginBottom: "16px" }}>
        Product List
      </Typography>
      <Grid container spacing={2} sx={styles.gridContainer}>
        {products.map((product: ProductItem) => {
          const { averageRating, totalReviews } = getProductStats(product.id);

          return (
            <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <ProductCard
                id={product.id}
                name={product.name}
                category={product.category}
                averageRating={averageRating}
                totalReviews={totalReviews}
              />
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default ProductList;
