import { Box, ClickAwayListener, List, ListItem, Typography } from '@material-ui/core';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
	Assessment360DegreeIcon,
	CommittedColoredIcon,
	FinalAssessmentIcon,
	ManagerAssessmentIcon,
	PerformanceIcon,
	SelfAssessmentIcon,
} from '../../config/svg/AssessmentSvg';
import { RequestOneOnOneIcon2 } from '../../config/svg/PersonalFeedbackSvg';

import { OKRButton } from '../Common/OKRButton';
import { useTranslation } from 'react-i18next';

export const UserAssessmentHeader = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='user-assessment-box-area'>
			<Box className='user-assessment-box-area-left'>
				<Box className={`assessment-box assessment-box-type-1 `}>
					<Box className='box-head'>
						<SelfAssessmentIcon />
						<Typography variant='h2'>- -</Typography>
					</Box>
					<Box className='box-setting-des'>
						<OKRButton className={`btn-link`} text={t('takeAssessment')} icon={''} />
						<Typography variant='h6' className='font-weight-normal'>
							{t('performsubText')}
						</Typography>
					</Box>
					<Box className='box-content'>
						<Typography variant='h5'>{t('selfAssessment')}</Typography>
						<Typography variant='h6'>des</Typography>
					</Box>
				</Box>

				<Box className={`assessment-box assessment-box-type-1 `}>
					<Box className='box-head'>
						<ManagerAssessmentIcon />
						<Typography variant='h2'>- -</Typography>
					</Box>
					<Box className='box-setting-des'>
						<OKRButton className={'btn-link'} text={t('takeAssessment')} />
						<Typography variant='h6' className='font-weight-normal'>
							{t('performsubText')}
						</Typography>
					</Box>
					<Box className='box-content'>
						<Typography variant='h5'>{t('managerAssessment')}</Typography>
						<Typography variant='h6'>'constantDescription'</Typography>
					</Box>
				</Box>
				<Box className={`assessment-box assessment-box-type-1 disable-box`}>
					<Box className='box-head'>
						<Assessment360DegreeIcon />
						<Typography variant='h2'>- -</Typography>
					</Box>
					<Box className='box-setting-des'>
						<Typography variant='h6' className='font-weight-normal'>
							Assessed
						</Typography>
					</Box>
					<Box className='box-content'>
						<Typography variant='h5' dangerouslySetInnerHTML={{ __html: t('assessment360degree') }}></Typography>
						<Typography variant='h6'>{t('assessment360degreeDes')}</Typography>
					</Box>
				</Box>
				<Box className='assessment-box assessment-box-type-2 disable-box'>
					<Box className='box-head'>
						<CommittedColoredIcon />
						<Typography variant='h2'>{'- -'}</Typography>
					</Box>
					<Box className='box-setting-des'>
						<Typography variant='h6' className='font-weight-normal'>
							{t('performsubText')}
						</Typography>
					</Box>
					<Box className='box-content'>
						<Typography variant='h5'>{t('committedOKRs')}</Typography>
						<Typography variant='h6'>{'ddd'}</Typography>
					</Box>
				</Box>
			</Box>
			<Box className='user-assessment-box-area-right'>
				<div className='assessment-right-box'>
					<Box className='box-content'>
						<Box className='icon performance-icon'>
							<PerformanceIcon />
						</Box>
						<Typography variant='h5'>{t('performanceSnapshot')}</Typography>
					</Box>
				</div>
				<div className='assessment-right-box'>
					<Box className='box-content'>
						<Box className='icon request-1on1-icon'>
							<RequestOneOnOneIcon2 />
						</Box>
						<Typography variant='h5'>{t('requestOnetoOne')}</Typography>
					</Box>
				</div>
			</Box>
		</Box>
	);
};
