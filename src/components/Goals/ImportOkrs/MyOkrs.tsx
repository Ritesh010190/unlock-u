import React from 'react';
import { Box, Slider, Typography } from '@material-ui/core';
import { SearchField } from '../../Common/SearchField';
import { CycleDropdownQuickLinks } from '../../Common/CycleDropdownQuickLinks';

export const MyOkrs: React.FC<any> = (props) => {
	const { t } = props;
	return (
		<Box className='drawer-form-fields'>
			<Box className='drawer-input-field'>
				<Box className='src-okr-head'>
					<SearchField />
					<CycleDropdownQuickLinks />
				</Box>
			</Box>
			<Box className='drawer-input-field'>
				<Box className='kr-progress-static'>
					<Box className='kr-settings-value'>
						<Typography variant='h6'>{'0'}%</Typography>
						<Typography variant='h6'>{'69'}%</Typography>
					</Box>
					<Box className='kr-progress-slider'>
						<Box className='progress-timestamp-info'>
							<Typography variant='h2'>
								0<sup>%</sup>
							</Typography>
						</Box>
						<Slider aria-label={t('MyGoalProgressSlider')} value={60} valueLabelDisplay='off' marks={false} disabled />
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
