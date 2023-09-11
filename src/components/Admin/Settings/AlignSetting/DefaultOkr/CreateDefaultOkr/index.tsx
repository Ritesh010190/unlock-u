import React, { Fragment, useEffect, useState } from 'react';
import { Box, Link, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../../../../config/svg/GlobalSvg';
import '../../../../../../styles/pages/admin/settings/default-okr/createDefaultOkr.scss';

export const CreateDefaultOkr: React.FC<any> = (props: any) => {
	const { setDefaultOkrOpen, setTabSelected } = props;
	const { t } = useTranslation();
	const handleBackButtonOnClick = () => {
		setDefaultOkrOpen(false);
		setTabSelected(1);
	};

	return (
		<Box className='create-default-okr'>
			<Box className='admin-tabpanel-inner'>
				<Box className='admin-tabpanel-head'>
					<Box className='back-to-main' onClick={handleBackButtonOnClick}>
						<Typography variant='body2'>
							<Link id='back-btn'>
								<BackArrow /> {t('back')}
							</Link>
						</Typography>
					</Box>
					<Typography variant='h2'>{t('Default OKR')}</Typography>
				</Box>
			</Box>
		</Box>
	);
};
