import { Box, createMuiTheme, ThemeProvider, Typography } from '@material-ui/core';
import React from 'react';
import { TourBandArrow } from '../../config/svg/CommonSvg';
import author from '../../images/avatar.svg';
import { OKRButton } from './OKRButton';
import ReactDOM from 'react-dom';
import { getLocalStorageItem } from '../../services/StorageService';

const getTourBand = (props: any) => {
	const theme = createMuiTheme({
		typography: {
			fontFamily: ['DM Sans', 'sans-serif'].join(','),
		},
	});
	const currentCycleId = getLocalStorageItem('currentCycleId') || 0;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	return (
		<ThemeProvider theme={theme}>
			<Box
				className={`tour-band ${props.openTourBand ? 'active-band' : props.openTourBandText ? 'openTourBandText' : ''}`}
				id={currentCycleId === cycleId || !props.listOkrResult.isLocked ? 'guide-tour-nolocked' : ''}
			>
				<Box className='guide-me-tour-action'>
					<Box className='guided-intro'>
						<img src={author} alt='author' />
						<Box className='action-area'>
							<Typography variant='body1'>Let’s explore together!</Typography>
							<Typography>I am here to guide you to make the most out of OKRs.</Typography>
							<OKRButton className='button-white-bg' text={'Guide me!'} handleClick={props.handleClose} />
						</Box>
					</Box>
				</Box>
				<Box className={`tour-band-txt`}>
					<TourBandArrow />
					<Typography variant='body2'>You can always start your tour from here!</Typography>
				</Box>
			</Box>
		</ThemeProvider>
	);
};

export const TourBand = (props: any) => {
	return <>{ReactDOM.render(getTourBand(props), document.getElementById('tour-band'))}</>;
};
