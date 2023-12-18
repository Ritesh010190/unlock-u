import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Link, Typography } from '@material-ui/core';
import '../../../styles/pages/performance-development/pipCreateForm.scss';
import { BackArrow } from '../../../config/svg/GlobalSvg';
import { CreatePip } from './CreatePip';
import { PipMyList } from './PipMyList';

export const PerformanceImprovementPlan = (props: any) => {
	const { t } = useTranslation();
	const [expanded, setExpanded] = useState<any>('panel1');

	const handleChange = (panel: any) => (event: any, newExpanded: any) => {
		setExpanded(newExpanded ? panel : false);
	};
	return (
		<Box className='pip-area'>
			<Box className='pip-header-area'>
				<Box className='pip-header-left'>
					<Box className='back-to-main'>
						<Typography variant='body2'>
							<Link id='back-btn'>
								<BackArrow /> {t('back')}
							</Link>
						</Typography>
					</Box>
					<Typography variant='body2'>{t('createPipLabel')}</Typography>
				</Box>
				<Box className='pip-header-right'></Box>
			</Box>
			<Box className='pip-header-area'>
				<Box className='pip-header-left'>
					<Typography variant='h2'>My(1)</Typography>
				</Box>
				<Box className='pip-header-right'></Box>
			</Box>
			<Box className='pip-content-area'>
				<PipMyList />
				<CreatePip />
			</Box>
		</Box>
	);
};
