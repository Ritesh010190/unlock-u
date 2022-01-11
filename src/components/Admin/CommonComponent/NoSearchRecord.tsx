import React from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';
import noRecordFound from '../images/search-placeholder.svg';
import '../styles/noSearchRecord.scss';
import { AnimatedIcon } from '../../Common/AnimatedIcon';

export const NoSearchRecord: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<Box className='admin-search-no-record'>
			<Box className='no-record-message'>
				<Typography variant='h2' component='h2'>
					{t('CommonOOPS')}
				</Typography>
				<Typography variant='body2'>{t('globalSearchNoRecord')}</Typography>

				<AnimatedIcon
					className=''
					width='230'
					type='image/svg+xml'
					alt={t('globalSearchNoRecord')}
					imagePath={noRecordFound}
				/>
			</Box>
		</Box>
	);
};
