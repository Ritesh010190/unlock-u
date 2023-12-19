import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Link, Typography } from '@material-ui/core';
import '../../../styles/pages/performance-development/performance-improvement-plan.scss';
import { BackArrow } from '../../../config/svg/GlobalSvg';
import { CreatePip } from './CreatePip';
import { ViewPip } from './ViewPip';

export const PerformanceImprovementPlan = (props: any) => {
	const { t } = useTranslation();
	const [expanded, setExpanded] = useState<any>('panel1');

	const handleChange = (panel: any) => (event: any, newExpanded: any) => {
		setExpanded(newExpanded ? panel : false);
	};
	return (
		<>
			<ViewPip {...props} />
			<Box className='pip-area'>
				<Box className='pip-header-area'>
					<Box className='back-to-main'>
						<Typography variant='body2'>
							<Link id='back-btn'>
								<BackArrow /> {t('back')}
							</Link>
						</Typography>
					</Box>
					<Typography variant='body2'>{t('createPipLabel')}</Typography>
				</Box>
				<Box className='pip-content-area'>
					<CreatePip />
				</Box>
			</Box>
		</>
	);
};
