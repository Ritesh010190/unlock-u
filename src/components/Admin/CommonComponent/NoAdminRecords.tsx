import React from 'react';
import { Box, Typography } from '@material-ui/core';
import noRecordFound from '../../../images/search-placeholder.svg';
import { useTranslation } from 'react-i18next';
import { AnimatedIcon } from '../../Common/AnimatedIcon';

export const NoAdminRecords: React.FC<any> = (props) => {
	const { t } = useTranslation();
	return (
		<Box className='no-records-area'>
			<Box display='flex' justifyContent='center'>
				<Box className='no-record-message' textAlign='center'>
					<Typography variant='h2' component='h2'>
						{t('noUsersLabel')}
					</Typography>
					<Typography variant='h4'>{t('noUserMessage')}</Typography>
					<AnimatedIcon
						className='no-record-img'
						width='500'
						type='image/svg+xml'
						alt={t('globalSearchNoRecord')}
						imagePath={noRecordFound}
					/>
				</Box>
			</Box>
		</Box>
	);
};
