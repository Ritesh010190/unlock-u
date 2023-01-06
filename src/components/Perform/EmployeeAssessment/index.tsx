import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDetails, getUserName } from '../../../config/utils';
import { getEmployeeAssessmentList, getIsUserExluded } from '../../../action/perform';
import { AssessmentHeader } from '../Common/AssessmentHeader';
import { AssessmentQuestion } from '../Common/AssessmentQuestion';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';
import { OKRButton } from '../../Common/OKRButton';
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';
import assessmentNodata from '../../../images/assessment-no-data.svg';
import assessmentYetToBegin from '../../../images/assessment-yet-to-begin.svg';
import '../../../styles/pages/perform/assessmentHeaderBox.scss';
import '../../../styles/pages/perform/performanceAssessment.scss';
import { Enums } from '../../../config/enums';
import { currentEngageTabs, updateRoute } from '../../../action/common';
import { ENGAGE } from '../../../config/app-url';

export const EmployeeAssessment = (props: any) => {
	const dispatch = useDispatch();
	const { employeeAssessmentResponse, employeeAssessmentResponseStatus, employeeAssessmentCycleList,performanceCycle } = useSelector(
		(state: any) => state.performReducer
	);
	const { t } = useTranslation();
	const [showManagerEvaluation, setShowManagerEvaluation] = React.useState<boolean>(false);
	const [assesmentData, setAssesmentData] = React.useState<any[]>([]);
	const [userExluded, setUserExluded] = React.useState<any>(null);

	useEffect(() => {
		if(!props.fromTeamAssessment){
			checkIsUserExcluded();
		}else{
			setUserExluded(false)
		}
	}, [performanceCycle]);

	const checkIsUserExcluded = async () => {
		let data = `performanceCycleId=${performanceCycle?.performanceCycleId}&employeeId=${props.employeeId}`;
		let response: any = await dispatch(getIsUserExluded(data));
		if (response.data.status === Enums.STATUS_SUCCESS) {
			setUserExluded(response.data.entity);
		}
	};

	useEffect(() => {
		if (employeeAssessmentResponse) {
			if (!props.fromTeamAssessment) {
				if (showManagerEvaluation) {
					setAssesmentData([
						...assesmentData,
						{
							employeeQuestions: employeeAssessmentResponse.managerAssessmentQuestions,
							employeeDetailsResponse: employeeAssessmentResponse.managerDetailsResponse,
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
							employeeDetailsResponse: employeeAssessmentResponse.employeeDetailsResponse,
						},
					]);
				} else {
					setAssesmentData([
						{
							...employeeAssessmentResponse,
							employeeQuestions: employeeAssessmentResponse.managerAssessmentQuestions,
							employeeDetailsResponse: employeeAssessmentResponse.managerDetailsResponse,
						},
					]);

					if (employeeAssessmentResponse?.isSelfAssessmentDone && props.isFinalRating) {
						setShowManagerEvaluation(true);
					}
				}
			}
		} else {
			//setAssesmentData([]);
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

	const handleOneOnOneClick = (e: any) => {
		dispatch(currentEngageTabs(3));
		dispatch(updateRoute(ENGAGE));
		props.switchUser(e, 'user', ENGAGE);
	};

	return (
		<>
			{!userExluded || (employeeAssessmentCycleList || employeeAssessmentCycleList.length === 0)? (
				<>
					{((employeeAssessmentResponseStatus && employeeAssessmentResponse.employeeAssessmentQuestions.length === 0) ||
					(employeeAssessmentResponse && !employeeAssessmentResponse?.isSelfRatingPercentage)) && !props.fromTeamAssessment ? (
						<Box className='assessment-no-record'>
							<Box className='no-record-message'>
								<Typography variant='h2'>{t('assessmentNoData1')}</Typography>
								<Typography>{t('assessmentNoData2')}</Typography>
								<Box className='request1on1-messg'>
									<OKRButton
										handleClick={handleOneOnOneClick}
										icon={<RequestOneOnOneIcon2 />}
										text={t('requestOnetoOneText')}
									/>
									<Typography>{t('assessmentNoDataRequest1on1')}</Typography>
								</Box>
								<img width='485' alt={t('assessmentNoData1')} src={assessmentNodata} />
							</Box>
						</Box>
					) : (
						<>
							{assesmentData.length > 0 && employeeAssessmentResponse && (
								<>
									<AssessmentHeader
										switchUser={props?.switchUser}
										employeeAssessmentResponse={employeeAssessmentResponse}
										showManagerEvaluation={showManagerEvaluation}
										setShowManagerEvaluation={setShowManagerEvaluation}
										fromTeamAssessment={props.fromTeamAssessment}
										isFinalRating={props.isFinalRating}
										getEmployeeList={getEmployeeList}
									/>
									<AssessmentQuestion
										employeeAssessmentResponse={employeeAssessmentResponse}
										employeeAssessment={assesmentData}
										getEmployeeList={getEmployeeList}
										fromTeamAssessment={props.fromTeamAssessment}
										finalSubmitted={
											(employeeAssessmentResponse?.isSelfAssessmentDone && !props.fromTeamAssessment) ||
											(employeeAssessmentResponse?.isManagerAssessmentDone && props.fromTeamAssessment)
										}
										showManagerEvaluation={showManagerEvaluation}
										setShowManagerEvaluation={setShowManagerEvaluation}
										isFinalRating={props.isFinalRating}
									/>
								</>
							)}
						</>
					)}
				</>
			) : (
				<>
					<Box className='assessment-no-record'>
						<Box className='no-record-message'>
							<Typography variant='h2'>{t('assessmentYetToBegin1')}</Typography>
							<Typography>{t('assessmentYetToBegin2')}</Typography>
							<img width='470' alt={t('assessmentYetToBegin1')} src={assessmentYetToBegin} />
						</Box>
					</Box>
				</>
			)}
		</>
	);
};
