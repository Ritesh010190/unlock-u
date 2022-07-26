import React from 'react';
import { Box, FormControlLabel, FormLabel, List, ListItem, Radio, RadioGroup, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from './OKRButton';
import { HappyEmoji, NuetralEmoji, SadEmoji, WeeklyTrendsIcon } from '../../config/svg/CommonSvg';

export const KrConfidence: React.FC<any> = (props) => {
	const { viewOnly } = props;
	const { t } = useTranslation();
	return (
		<Box className='confidence-selection'>
			<FormLabel id='confidence-label' className='label-des'>
				{t('confidenceLabel')}
			</FormLabel>
			<Typography className='short-des-text'>{t('confidenceDes')}</Typography>
			<Box className='confidence-row'>
				<List disablePadding>
					<ListItem>
						<OKRButton
							className='active'
							id='conf-high'
							tooltipClassName='tooltip-layout3'
							text={t('highLabel')}
							icon={<HappyEmoji />}
							title={
								<>
									<Typography>{t('highLabel')}</Typography>
									<em>{t('highTooltip')}</em>
								</>
							}
						/>
					</ListItem>
					<ListItem>
						<OKRButton
							id='conf-medium'
							tooltipClassName='tooltip-layout5'
							text={t('mediumLabel')}
							icon={<NuetralEmoji />}
							title={
								<>
									{t('mediumLabel')}
									<em>{t('mediumTooltip')}</em>
								</>
							}
						/>
					</ListItem>
					<ListItem>
						<OKRButton
							id='conf-sad'
							tooltipClassName='tooltip-layout4'
							text={t('lowLabel')}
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
				<OKRButton className='btn-link-type1' id='weekly-trend' text={t('weeklyTrendsLabel')} icon={<WeeklyTrendsIcon />} />
			</Box>
		</Box>
	);
};
