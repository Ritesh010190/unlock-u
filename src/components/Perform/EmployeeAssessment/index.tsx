import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDetails, getUserName } from '../../../config/utils';
import { getEmployeeAssessmentList } from '../../../action/perform';
import { AssessmentHeader } from '../Common/AssessmentHeader';
import { AssessmentQuestion } from '../Common/AssessmentQuestion';
import { Avatar, Box, Link, Typography } from '@material-ui/core';
import { BackArrow } from '../../../config/svg/GlobalSvg';
import { useTranslation } from 'react-i18next';

export const EmployeeAssessment = (props: any) => {
	const { performanceCycle } = useSelector((state: any) => state.performReducer);
	const dispatch = useDispatch();
	const { employeeAssessmentResponse } = useSelector((state: any) => state.performReducer);
	let userDetail = getUserDetails();
	const { t } = useTranslation();

	const getEmployeeList = () => {
		let cycleId: any = performanceCycle?.performanceCycleId ? performanceCycle?.performanceCycleId : 1;
		let data = `empId=${userDetail.employeeId}&performanceCycleId=${cycleId}`;
		dispatch(getEmployeeAssessmentList(data));
	};
	useEffect(() => {
		getEmployeeList();
	}, [performanceCycle]);

	return (
		<>
			<Box className='page-sub-head no-pad-bottom'>
				{/* <Box className='back-to-main'>
					<Typography variant='body2'>
						<Link id='back-btn'>
							<BackArrow /> {t('back')}
						</Link>
					</Typography>
				</Box>
				<Box className='user-info'>
					<Box className='user-img'>
						<Avatar className='avatar-default'>SG</Avatar>
					</Box>
					<Box className='user-info-details'>
						<Typography variant='h4'>First Last Name</Typography>
					</Box>
				</Box> */}
			</Box>
			{employeeAssessmentResponse && (
				<>
					<AssessmentHeader employeeAssessmentResponse={employeeAssessmentResponse} />
					<AssessmentQuestion employeeAssessmentResponse={[employeeAssessmentResponse]} />
				</>
			)}
		</>
	);
};
