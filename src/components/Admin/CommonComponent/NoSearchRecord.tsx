import React from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';
import noRecordFound from '../../../images/search-placeholder.svg';
import { AnimatedIcon } from './AnimatedIcon';

export const NoSearchRecord: React.FC<any> = (props) => {
	const { selectForm = false } = props;
	const { t } = useTranslation();

	return (
		<Box className='search-no-record-global'>
			<Box className='no-record-message'>
				<Typography variant='h2' component='h2'>
					{selectForm ? t('noSearch') : t('CommonOOPS')}
				</Typography>
				<Typography variant='h6' className='no-sentence-case'>
					{selectForm ? t('differentKeyword') : t('globalSearchNoRecord')}
				</Typography>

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
