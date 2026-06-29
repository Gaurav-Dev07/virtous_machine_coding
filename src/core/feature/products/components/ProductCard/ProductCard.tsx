import { Box, Button, Typography } from '@mui/material'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ProductCardProps } from './interface'

const ProductCard: React.FC<ProductCardProps> = ({id, name, category, averageRating, totalReviews }) => {
    const navigate = useNavigate();
    const hasLowRating = totalReviews > 0 && averageRating < 3;
    const styles = {
        mainContainer: {
            width: '100%',
            minHeight: '220px',
            boxSizing: 'border-box',
            padding: "12px",
            border: hasLowRating ? "1px solid #d32f2f" : "1px solid #ccc",
            display: "flex",
            justifyContent: "space-between",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "8px",
            cursor: "pointer",
            backgroundColor: hasLowRating ? "#fff5f5" : "transparent",
            borderRadius: "4px",
        }
    }
    
  return (
    <Box sx={styles.mainContainer}>
        <Typography variant='h6'>{name}</Typography>
        <Typography variant='body1'>Category: {category}</Typography>
        <Typography variant='body1'>Average Rating: {averageRating.toFixed(1)}</Typography>
        <Typography variant='body1'>Total Reviews: {totalReviews}</Typography>
        <Typography color="error" sx={{ minHeight: "24px", visibility: hasLowRating ? "visible" : "hidden" }}>
            Warning: Low Rating
        </Typography>
        <Button variant="text" onClick={() => navigate(`/reviews/${id}`)}>View Reviews</Button>
    </Box>
  )
}
    
export default ProductCard
