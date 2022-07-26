import React, { useState, Fragment } from 'react';
import { Box, FormControlLabel, FormLabel, List, ListItem, Radio, RadioGroup, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from './OKRButton';
import { HappyEmoji, NuetralEmoji, SadEmoji, WeeklyTrendsIcon } from '../../config/svg/CommonSvg';
import { WeeklyTrendDetails } from './WeeklyTrendDetails';

export const KrConfidence: React.FC<any> = (props) => {
	const { confidenceLabel } = props;
	const { t } = useTranslation();

	const [openWeeklyTrendDrawer, setOpenWeeklyTrendDrawer] = useState<any>({ open: false });

	const handleOpenWeeklyTrend = (event: any) => {
		setOpenWeeklyTrendDrawer({ open: true });
	};

	return (
		<Fragment>
			<Box className='confidence-selection'>
				{confidenceLabel && (
					<>
						<FormLabel id='confidence-label' className='label-des'>
							{t('confidenceLabel')}
						</FormLabel>
						<Typography className='short-des-text'>{t('confidenceDes')}</Typography>
					</>
				)}
				<Box className='confidence-row'>
					<List disablePadding component={'div'}>
						<ListItem component={'div'}>
							<OKRButton
								className='active'
								id='conf-high'
								tooltipClassName='tooltip-layout3'
								text={confidenceLabel ? t('highLabel') : ''}
								icon={<HappyEmoji />}
								title={
									<>
										<Typography>{t('highLabel')}</Typography>
										<em>{t('highTooltip')}</em>
									</>
								}
							/>
						</ListItem>
						<ListItem component={'div'}>
							<OKRButton
								id='conf-medium'
								tooltipClassName='tooltip-layout5'
								text={confidenceLabel ? t('mediumLabel') : ''}
								icon={<NuetralEmoji />}
								title={
									<>
										{t('mediumLabel')}
										<em>{t('mediumTooltip')}</em>
									</>
								}
							/>
						</ListItem>
						<ListItem component={'div'}>
							<OKRButton
								id='conf-sad'
								tooltipClassName='tooltip-layout4'
								text={confidenceLabel ? t('lowLabel') : ''}
								icon={<SadEmoji />}
								title={
									<>
										{t('lowLabel')}
										<em>{t('lowTooltip')}</em>
									</>
								}
							/>
						</ListItem>
					</List>
					<OKRButton
						className='btn-link-type1'
						id='weekly-trend'
						text={t('weeklyTrendsLabel')}
						icon={<WeeklyTrendsIcon />}
						handleClick={handleOpenWeeklyTrend}
					/>
				</Box>
			</Box>

			{openWeeklyTrendDrawer.open && (
				<WeeklyTrendDetails
					{...props}
					openWeeklyTrendDrawer={openWeeklyTrendDrawer}
					setOpenWeeklyTrendDrawer={setOpenWeeklyTrendDrawer}
				/>
			)}
		</Fragment>
	);
};
