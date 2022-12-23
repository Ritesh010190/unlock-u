import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDetails, getUserName } from '../../../config/utils';
import { getEmployeeAssessmentList } from '../../../action/perform';
import { AssessmentHeader } from '../Common/AssessmentHeader';
import { AssessmentQuestion } from '../Common/AssessmentQuestion';
import { useTranslation } from 'react-i18next';

export const EmployeeAssessment = (props: any) => {
	const { performanceCycle } = useSelector((state: any) => state.performReducer);
	const dispatch = useDispatch();
	const { employeeAssessmentResponse } = useSelector((state: any) => state.performReducer);
	const { t } = useTranslation();
	const [showManagerEvaluation, setShowManagerEvaluation] = React.useState<boolean>(false);
	const [assesmentData, setAssesmentData] = React.useState<any[]>([]);

	useEffect(() => {
		if (employeeAssessmentResponse) {
			if (!props.fromTeamAssessment) {
				if (showManagerEvaluation) {
					setAssesmentData([
						...assesmentData,
						{ 
							employeeQuestions: employeeAssessmentResponse.managerAssessmentQuestions,
							employeeDetailsResponse: employeeAssessmentResponse.managerDetailsResponse
						},
					]);
				} else {
					setAssesmentData([
						{
							...employeeAssessmentResponse,
							employeeQuestions: employeeAssessmentResponse.employeeAssessmentQuestions,
						},
					]);
				}
			} else {
				if (showManagerEvaluation) {
					setAssesmentData([
						...assesmentData,
						{ 
							employeeQuestions: employeeAssessmentResponse.employeeAssessmentQuestions,
							employeeDetailsResponse: employeeAssessmentResponse.employeeDetailsResponse
						},
					]);
				} else {
					setAssesmentData([
						{
							...employeeAssessmentResponse,
							employeeQuestions: employeeAssessmentResponse.managerAssessmentQuestions,
							employeeDetailsResponse: employeeAssessmentResponse.managerDetailsResponse
						},
					]);
				}
			}
		} else {
			setAssesmentData([]);
		}
	}, [showManagerEvaluation, employeeAssessmentResponse]);

	const getEmployeeList = () => {
		if (!props.fromTeamAssessment) {
			fetchEmployee();
		} else {
			props.backClicked(true);
		}
	};

	const fetchEmployee = () => {
		let cycleId: any = performanceCycle?.performanceCycleId ? performanceCycle?.performanceCycleId : 1;
		let data = `empId=${props.employeeId}&performanceCycleId=${cycleId}`;
		dispatch(getEmployeeAssessmentList(data));
	};

	useEffect(() => {
		fetchEmployee();
	}, [performanceCycle]);

	return (
		<>
			{assesmentData.length > 0 && employeeAssessmentResponse && (
				<>
					<AssessmentHeader
						employeeAssessmentResponse={employeeAssessmentResponse}
						showManagerEvaluation={showManagerEvaluation}
						setShowManagerEvaluation={setShowManagerEvaluation}
						fromTeamAssessment={props.fromTeamAssessment}
						isFinalRating={props.isFinalRating}
					/>
					<AssessmentQuestion
						employeeAssessmentResponse={employeeAssessmentResponse}
						employeeAssessment={assesmentData}
						getEmployeeList={getEmployeeList}
						fromTeamAssessment={props.fromTeamAssessment}
						finalSubmitted={(employeeAssessmentResponse?.isSelfAssessmentDone && !props.fromTeamAssessment) || (employeeAssessmentResponse?.isManagerAssessmentDone && props.fromTeamAssessment)}
					/>
				</>
			)}
		</>
	);
};
