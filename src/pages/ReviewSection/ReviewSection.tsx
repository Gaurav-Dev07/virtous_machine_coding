import { Box, Button, MenuItem, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductReview from "../../core/feature/products/components/ProductReview/ProductReview";
import { useProducts } from "../../core/context/ProductsContext";

const styles = {
  mainContainer: {
    height: "auto",
    padding: "12px",
    display: "flex",
    flexDirection: "column",
    gap: "24px"
  },
};
const ReviewSection = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const productId = Number(id);
  const {
    products,
    reviews,
    currentUserId,
    addReview,
    editReview,
    deleteReview,
    toggleHelpful,
  } = useProducts();
  const product = products.find((item) => item.id === productId);
  const productReviews = reviews.filter((review) => review.productId === productId);
  const ownReview = productReviews.find((review) => review.userId === currentUserId);
  const [rating, setRating] = useState(ownReview?.rating || 5);
  const [comment, setComment] = useState(ownReview?.comment || "");
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (ownReview && !isEditing) {
      setRating(ownReview.rating);
      setComment(ownReview.comment);
    }
  }, [ownReview, isEditing]);

  const handleSubmit = () => {
    const trimmedComment = comment.trim();
    if (!trimmedComment) {
      return;
    }

    if (ownReview) {
      editReview(ownReview.id, rating, trimmedComment);
      setIsEditing(false);
      return;
    }

    addReview(productId, rating, trimmedComment);
    setComment("");
    setRating(5);
  };

  return (
    <Box sx={styles.mainContainer}>
      <Typography variant="h6">{product?.name || "Product"} Reviews</Typography>
      <Typography variant="body2">Current User: {currentUserId}</Typography>

      {productReviews.map((review) => (
        <ProductReview
          key={review.id}
          review={review}
          currentUserId={currentUserId}
          onToggleHelpful={toggleHelpful}
        />
      ))}

      {!ownReview || isEditing ? (
        <Box sx={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "420px" }}>
          <TextField
            select
            label="Rating"
            value={rating}
            onChange={(event) => setRating(Number(event.target.value))}
          >
            {[1, 2, 3, 4, 5].map((value) => (
              <MenuItem key={value} value={value}>
                {value}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Feedback"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            multiline
            minRows={3}
          />
          <Box sx={{ display: "flex", gap: "12px" }}>
            <Button variant="contained" onClick={handleSubmit}>
              {ownReview ? "Save Review" : "Add Review"}
            </Button>
            {ownReview && (
              <Button variant="text" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
            )}
          </Box>
        </Box>
      ) : (
        <Box sx={{ display: "flex", gap: "12px" }}>
          <Button variant="contained" onClick={() => setIsEditing(true)}>
            Edit Review
          </Button>
          <Button variant="outlined" color="error" onClick={() => deleteReview(ownReview.id)}>
            Delete Review
          </Button>
        </Box>
      )}

      <Button variant="text" color="primary" onClick={() => navigate("/")}>
        Back to Products
      </Button>
    </Box>
  );
};

export default ReviewSection;
