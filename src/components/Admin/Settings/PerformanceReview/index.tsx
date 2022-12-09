import React, { Fragment } from 'react';
import { Box, Typography } from '@material-ui/core';
import { OKRButton } from '../../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { FormIcon } from '../../../../config/svg/CommonSvg';

export const PerformanceReview: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	return (
		<Fragment>
			<Box className='setting-header'>
				<OKRButton className='settings-grey-btn' text={t('organizationOkrsLevel')} />
				<OKRButton className='settings-grey-btn' text={t('performReviewLevel')} />
				<OKRButton className='btn-link' text={t('manageRatingFormsLevel')} icon={<FormIcon />} />
			</Box>
			<Typography>Perform</Typography>
		</Fragment>
	);
};
