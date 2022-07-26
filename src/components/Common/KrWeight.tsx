import React from 'react';
import { Box, FormControlLabel, FormLabel, Radio, RadioGroup, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';

export const KrWeight: React.FC<any> = (props) => {
	const { viewOnly } = props;
	const { t } = useTranslation();
	return (
		<Box className='weight-selection'>
			<FormLabel id='weight-label' className='label-des'>{`${viewOnly ? t('weightLabel') : t('selectWeight')}`}</FormLabel>
			<Typography className='short-des-text'>{t('weightDes')}</Typography>
			<RadioGroup
				row
				className='weight-group'
				defaultValue='1x'
				aria-labelledby='weight-selection'
				name='weight-selection'
			>
				<FormControlLabel id='weight-one' value='1x' control={<Radio />} label='1x' />
				<FormControlLabel id='weight-two' value='2x' control={<Radio />} label='2x' />
				<FormControlLabel id='weight-three' value='3x' control={<Radio />} label='3x' />
				<FormControlLabel id='weight-four' value='4x' control={<Radio />} label='4x' />
				<FormControlLabel disabled id='weight-five' value='5x' control={<Radio />} label='5x' />
			</RadioGroup>
		</Box>
	);
};
