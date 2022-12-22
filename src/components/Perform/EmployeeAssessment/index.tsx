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
	const { t } = useTranslation();

	const getEmployeeList = () => {
		let cycleId: any = performanceCycle?.performanceCycleId ? performanceCycle?.performanceCycleId : 1;
		let data = `empId=${props.employeeId}&performanceCycleId=${cycleId}`;
		dispatch(getEmployeeAssessmentList(data));
	};
	useEffect(() => {
		getEmployeeList();
	}, [performanceCycle]);

	return (
		<>
			{employeeAssessmentResponse && (
				<>
					<AssessmentHeader employeeAssessmentResponse={employeeAssessmentResponse} />
					<AssessmentQuestion
						employeeAssessmentResponse={[employeeAssessmentResponse]}
						getEmployeeList={getEmployeeList}
					/>
				</>
			)}
		</>
	);
};
