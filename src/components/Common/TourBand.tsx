import { Box, createTheme, ThemeProvider, Typography } from '@material-ui/core';
import React from 'react';
import { TourBandArrow } from '../../config/svg/CommonSvg';
import author from '../../images/avatar.svg';
import { OKRButton } from './OKRButton';
import ReactDOM from 'react-dom';
import { getLocalStorageItem } from '../../services/StorageService';
import { useTranslation } from 'react-i18next';
import { HOME } from '../../config/app-url';

const getTourBand = (props: any, t: any) => {
	const theme = createTheme({
		typography: {
			fontFamily: ['Lato', 'sans-serif'].join(','),
		},
	});

	const currentCycleId = getLocalStorageItem('currentCycleId') || 0;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	return (
		<ThemeProvider theme={theme}>
			{currentCycleId === cycleId &&
			props.listOkrSuccess === 'success' &&
			props.listOkrResult &&
			!props.listOkrResult.isLocked &&
			props.currentRoute === HOME &&
			props.dashboardCurrentTab === 0 ? (
				<Box
					className={`tour-band ${
						props.openTourBand ? 'active-band' : props.openTourBandText ? 'openTourBandText' : ''
					}`}
				>
					<Box className='guide-me-tour-action'>
						<Box className='guided-intro'>
							<img src={author} alt='author' />
							<Box className='action-area'>
								<Typography variant='body1'>{t('tourBandText1')}</Typography>
								<Typography>{t('tourBandText2')}</Typography>
								<OKRButton className='button-white-bg' text={t('guideMeText')} handleClick={props.handleClose} />
							</Box>
						</Box>
					</Box>
					<Box className='tour-band-txt'>
						<TourBandArrow />
						<Typography variant='body2'>{t('tourBandText3')}</Typography>
					</Box>
				</Box>
			) : (
				<></>
			)}
		</ThemeProvider>
	);
};

export const TourBand = (props: any) => {
	const { t } = useTranslation();
	return <>{ReactDOM.render(getTourBand(props, t), document.getElementById('tour-band'))}</>;
};
