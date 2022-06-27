import { Box, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { HeaderTooltip } from '../HeaderTooltip';
const TeamLoadDistribution: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<>
			<Box className='reports-head'>
				<Box className='reports-head-left'>
					<Typography variant='h2'>{t('myTeamloadDistnText')}</Typography>
					<HeaderTooltip tooltipText={t('teamLoadDistributionTooltipText')} btnId={'team-load-dist-tooltip'} />
				</Box>
				<Box className='reports-head-right'></Box>
			</Box>
			<Box className='reports-card col-full'>
				<Box className='reports-sync'></Box>
			</Box>
		</>
	);
};

export default TeamLoadDistribution;
