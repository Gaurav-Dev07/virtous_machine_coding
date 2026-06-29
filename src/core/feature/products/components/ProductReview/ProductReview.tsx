import { Box, Button, Typography } from '@mui/material';
import React from 'react'
import { ProductReviewItem } from '../../../../utils/interface';

interface ProductReviewProps {
  review: ProductReviewItem;
  currentUserId: number;
  onToggleHelpful: (reviewId: number) => void;
}
const styles = {
    reviewContainer: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        padding: '12px',
        borderBottom: '1px solid #ccc',
    }
}
const ProductReview = (props: ProductReviewProps) => {
  const isOwnReview = props.review.userId === props.currentUserId;
  const hasVoted = props.review.helpfulUserIds.includes(props.currentUserId);

  return (
    <Box sx={styles.reviewContainer}>
        <Typography variant='body2'>Rating: {props.review.rating}/5</Typography>
        <Typography variant='body1'>{props.review.comment}</Typography>
        <Typography variant='body2'>Helpful: {props.review.helpfulUserIds.length}</Typography>
        {!isOwnReview && (
          <Button
            variant={hasVoted ? 'contained' : 'outlined'}
            color='primary'
            sx={{maxWidth: "160px"}}
            onClick={() => props.onToggleHelpful(props.review.id)}
          >
              {hasVoted ? 'Helpful' : 'Mark Helpful'}
          </Button>
        )}
    </Box>
  )
}

export default ProductReview
