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

  return (
    <Box display="flex" justifyContent="center" alignItems="center">
      {Object.entries(labels).map(([value, label]) => (
        <Box key={value} textAlign="center" marginRight={2} marginLeft={2}>
          <Rating
            name={label}
            value={rating && rating >= Number(value) ? 1 : 0}
            max={1}
            onChange={(event, newValue) => {
              setRating(Number(value));
            }}
            icon={<StarFilledIcon />}
            emptyIcon={<StarBorderIcon />}
          />
          <Typography variant="body2">{label}</Typography>
        </Box>
      ))}
    </Box>
  );
};
