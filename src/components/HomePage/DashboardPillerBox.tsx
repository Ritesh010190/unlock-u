import React from 'react';
import { Box,  Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';

export const DashboardPillerBox: React.FC<any> = (props: any) => {
	const { icon, mainHead, subHead, description, bgColor, tileImg } = props;
	const { t } = useTranslation();

	return (
		<Box className={`box-rectangle-info ${bgColor ? bgColor : ''}`}>
			{tileImg ? (
				<img src={tileImg} alt='tile-img' />
			) : (
				<Box className='box-head'>
					{icon || ''}
					<Typography variant='h2'>
						14
						{/* Days Left */}
						<sub className='final-rating-text'>Outstanding</sub>
					</Typography>
				</Box>
			)}
			<Box className='box-content'>
				{mainHead && (
					<Typography variant='h5' className='font-weight-normal'>
						{mainHead}
					</Typography>
				)}
				{subHead && (
					<Typography variant='h5' className='font-weight-normal'>
						{subHead}
					</Typography>
				)}
				<Typography variant='h6' className='font-weight-normal'>
					{description || ''}
				</Typography>
			</Box>
		</Box>
	);
};
