import React, { Fragment } from 'react';
import { Box, Slider, Typography } from '@material-ui/core';
import '../Goals/OkrListing/style.scss';
import { getOkrProgressDetails } from '../../config/utils';
import _ from 'lodash';

export const ProgressBar: React.FC<any> = (props) => {
	const { score, t } = props;

	const { color } = getOkrProgressDetails({
		value: score,
		dueDate: null,
	});
	return (
		<Fragment>
			<Box className={`kr-progress orphan-kr-progress`}>
				<Box className='kr-progress-slider'>
					<Box className='progress-timestamp-info'>
						<Typography variant='h2'>
							{score}
							<sup>%</sup>
						</Typography>
					</Box>
					<Slider
						aria-label={''}
						style={{ color }}
						value={score}
						valueLabelDisplay='off'
						marks={false}
						step={10}
						disabled
					/>
				</Box>
			</Box>
		</Fragment>
	);
};
