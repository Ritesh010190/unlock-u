import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Link, Typography } from '@material-ui/core';
import '../../../styles/pages/performance-development/pipCreateForm.scss';
import { BackArrow } from '../../../config/svg/GlobalSvg';
import { CreatePip } from './CreatePip';
import { PipMyList } from './PipMyList';
import { OKRButton } from '../../Common/OKRButton';

export const PerformanceImprovementPlan = (props: any) => {
	const { t } = useTranslation();
	const [openCreatePipForm, setOpenCreatePipForm] = useState<boolean>(false);

	const handleCreatePIPClick = (e: any) => {
		setOpenCreatePipForm(true);
	};
	const handleBackToListClick = () => {
		setOpenCreatePipForm(false);
	};

	return (
		<Box className='pip-area'>
			{openCreatePipForm ? (
				<Box className='pip-header-area'>
					<Box className='pip-header-left'>
						<Box className='back-to-main'>
							<Typography variant='body2'>
								<Link id='back-btn' onClick={handleBackToListClick}>
									<BackArrow /> {t('back')}
								</Link>
							</Typography>
						</Box>
						<Typography variant='body2'>{t('createPipLabel')}</Typography>
					</Box>
					<Box className='pip-header-right'></Box>
				</Box>
			) : (
				<></>
			)}
			{openCreatePipForm ? (
				<></>
			) : (
				<Box className='pip-header-area'>
					<Box className='pip-header-left'>
						<Typography variant='h2'>My(1)</Typography>
						<OKRButton text={'Create PIP'} handleClick={handleCreatePIPClick} />
					</Box>
					<Box className='pip-header-right'></Box>
				</Box>
			)}
			<Box className='pip-content-area'>{openCreatePipForm ? <CreatePip /> : <PipMyList />}</Box>
		</Box>
	);
};
