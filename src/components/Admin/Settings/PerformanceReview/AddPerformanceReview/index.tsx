import React, { Fragment, useState } from 'react';
import { Box, FormLabel, Link, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../../../config/svg/GlobalSvg';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import { CalendarIcon, EmailIdIcon, ErrorIcon } from '../../../../../config/svg/formElementIcons';
import { GeneralSettings } from './GeneralSettings';

export const AddPerformanceReview: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='add-perform-review'>
			<Box className='admin-tabpanel-inner'>
				<Box className='admin-tabpanel-head'>
					<Box className='back-to-main'>
						<Typography variant='body2'>
							<Link id='back-btn'>
								<BackArrow /> {t('back')}
							</Link>
						</Typography>
					</Box>
					<Typography variant='h2'>{t('addPerformReview')}</Typography>
				</Box>
			</Box>
			<Box className='perform-card'>
				<Box className='perform-card-head'>
					<Typography>{t('generalSettings')}</Typography>
				</Box>
				<GeneralSettings {...props}/>
			</Box>
		</Box>
	);
};
