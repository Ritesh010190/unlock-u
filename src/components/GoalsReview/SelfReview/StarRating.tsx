import React, { useState } from 'react';
import { Box, Typography, Collapse } from '@material-ui/core';
import { Rating } from '@material-ui/lab';

import { StarBorderIcon, StarFilledIcon } from '../../../config/svg/RatingSvg';
import { CommentIcon, SelfReviewIcon } from '../../../config/svg/CommonSvg';
import { OKRButton } from '../../Common/OKRButton';
import CkEditor from '../../Common/CkEditor/CkEditor';

const labels: { [index: number]: string } = {
	1: 'Not Meeting Expectations',
	2: 'Successful',
	3: 'Often Exceeding Expectations',
	4: 'Consistently Exceeding Expectations',
  };

export const StarRating = (props: any) => {
	const [rating, setRating] = useState<number | null>(null);
  const [hover, setHover] = useState<number>(-1);
  return (
    <Box className='goal-review-rating-box' display="flex" justifyContent="center" alignItems="center">
      {Object.entries(labels).map(([value, label]) => (
        <Box key={value} textAlign="center" marginRight={2} marginLeft={2}>
          <Rating
            name={label}
            value={(rating !== null ? rating : hover) >= Number(value) ? 1 : 0}
            max={1}
            onChange={(event, newValue) => {
              setRating(Number(value));
            }}
            onMouseEnter={() => setHover(Number(value))}
            onMouseLeave={() => setHover(-1)}
            icon={<StarFilledIcon />}
            emptyIcon={<StarBorderIcon />}
          />
          <Typography variant="body2">{label}</Typography>
        </Box>
      ))}
    </Box>
  );
};
