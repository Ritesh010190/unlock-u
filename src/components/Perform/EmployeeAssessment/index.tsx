import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDetails, getUserName } from '../../../config/utils';
import { getEmployeeAssessmentList } from '../../../action/perform';
import { AssessmentHeader } from '../Common/AssessmentHeader';
import { AssessmentQuestion } from '../Common/AssessmentQuestion';

export const EmployeeAssessment = (props: any) => {
	const { cycleData } = props;
	const dispatch = useDispatch();
	const { employeeAssessmentResponse } = useSelector((state: any) => state.performReducer);
	let userDetail = getUserDetails();
	
	const getEmployeeList = () => {
		let cycleId: any = cycleData?.performanceCycleId ? cycleData?.performanceCycleId : 1;
		let data = `empId=${userDetail.employeeId}&performanceCycleId=${cycleId}`;
		dispatch(getEmployeeAssessmentList(data));
	};
	useEffect(() => {
		getEmployeeList();
	}, [cycleData]);

	return (
		<>
			<AssessmentHeader employeeAssessmentResponse={employeeAssessmentResponse} />
			<AssessmentQuestion employeeAssessmentResponse={employeeAssessmentResponse} />
		</>
	);
};
