import React, { Fragment } from 'react';
import { Box, Typography } from '@material-ui/core';
import { OKRButton } from '../../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { AddManageUserIcon } from '../../../../config/svg/CommonSvgIcon';

export const PerformanceReview: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	return (
		<Fragment>
			<Box className='setting-header'>
				<OKRButton className='' />
				<OKRButton className='btn-link' text={t('manageRatingFormsLevel')} icon={<AddManageUserIcon />} />
			</Box>
			<Typography>Perform</Typography>
		</Fragment>
	);
};
