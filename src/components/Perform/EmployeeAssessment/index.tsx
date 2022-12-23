import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDetails, getUserName } from '../../../config/utils';
import { getEmployeeAssessmentList, getIsUserExluded } from '../../../action/perform';
import { AssessmentHeader } from '../Common/AssessmentHeader';
import { AssessmentQuestion } from '../Common/AssessmentQuestion';
import { useTranslation } from 'react-i18next';
import { Enums } from '../../../config/enums';

export const EmployeeAssessment = (props: any) => {
	const { performanceCycle } = useSelector((state: any) => state.performReducer);
	const dispatch = useDispatch();
	const { employeeAssessmentResponse } = useSelector((state: any) => state.performReducer);
	const { t } = useTranslation();
	const [showManagerEvaluation, setShowManagerEvaluation] = React.useState<boolean>(false);
	const [assesmentData, setAssesmentData] = React.useState<any[]>([]);
	const [userExluded, setUserExluded] = React.useState<any>(null);

	useEffect(() => {
		checkIsUserExcluded();
	}, [performanceCycle]);

	const checkIsUserExcluded = async () => {
		let data = `performanceCycleId=${performanceCycle?.performanceCycleId}&employeeId=${props.employeeId}`;
		let response: any = await dispatch(getIsUserExluded(data));
		if (response.data.status === Enums.STATUS_SUCCESS) {
			setUserExluded(response.data.entity);
		}
	};

	useEffect(() => {
		if (userExluded === false) {
			if (employeeAssessmentResponse) {
				if (!props.fromTeamAssessment) {
					if (showManagerEvaluation) {
						setAssesmentData([
							...assesmentData,
							{ employeeQuestions: employeeAssessmentResponse.managerAssessmentQuestions },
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
							{ employeeQuestions: employeeAssessmentResponse.employeeAssessmentQuestions },
						]);
					} else {
						setAssesmentData([
							{
								...employeeAssessmentResponse,
								employeeQuestions: employeeAssessmentResponse.managerAssessmentQuestions,
							},
						]);
					}
				}
			} else {
				setAssesmentData([]);
			}
		}
	}, [showManagerEvaluation, employeeAssessmentResponse, userExluded]);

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
		if (userExluded === false) {
			fetchEmployee();
		}
	}, [performanceCycle, userExluded]);

	return (
		<>
			{userExluded ? (
				<>Excluded</>
			) : (
				<>
					{assesmentData.length > 0 && employeeAssessmentResponse && (
						<>
							<AssessmentHeader
								employeeAssessmentResponse={employeeAssessmentResponse}
								showManagerEvaluation={showManagerEvaluation}
								setShowManagerEvaluation={setShowManagerEvaluation}
								fromTeamAssessment={props.fromTeamAssessment}
							/>
							<AssessmentQuestion
								employeeAssessmentResponse={employeeAssessmentResponse}
								employeeAssessment={assesmentData}
								getEmployeeList={getEmployeeList}
								fromTeamAssessment={props.fromTeamAssessment}
								finalSubmitted={employeeAssessmentResponse?.status === 2 && !props.fromTeamAssessment}
							/>
						</>
					)}
				</>
			)}
		</>
	);
};
