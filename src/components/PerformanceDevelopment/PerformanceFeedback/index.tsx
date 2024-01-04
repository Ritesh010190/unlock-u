import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';
import { OKRButton } from '../../Common/OKRButton';
import { AddIconSvg } from '../../../config/svg/CommonSvgIcon';
import { CreateFeedback } from './CreateFeedback';
import '../../../styles/pages/performance-development/performanceFeedback.scss';

export const PerformanceFeedback = (props: any) => {
	const { t } = useTranslation();
	const [openFeedbackDrawer, setOpenFeedbackDrawer] = useState<boolean>(false);
	const handleCreateFeedbackClick = (event: any) => {
		setOpenFeedbackDrawer(true);
	};

	return (
		<>
			<Box className='pip-area'>
				<Box className='pip-header-area'>
					<Box className='pip-header-left'>
						<Typography variant='h2'>My(20)</Typography>
					</Box>
					<Box className='pip-header-right'>
						<OKRButton
							className='add-btn'
							icon={<AddIconSvg />}
							title={t('createFeedback')}
							handleClick={handleCreateFeedbackClick}
						/>
					</Box>
				</Box>
				<Box className='pip-content-area'></Box>
			</Box>
			{openFeedbackDrawer && (
				<CreateFeedback
					{...props}
					openFeedbackDrawer={openFeedbackDrawer}
					setOpenFeedbackDrawer={setOpenFeedbackDrawer}
				/>
			)}
		</>
	);
};
