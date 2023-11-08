import React, { useState, useEffect, useRef } from 'react';
// import { UserAssessmentHeader } from '../UserAssessmentHeader';
import { useTranslation } from 'react-i18next';
// import { TeamAssessmentHeader } from '../TeamAssessmentHeader';
import { Box, Typography, Button, Avatar, Tooltip } from '@material-ui/core';
import { BackArrow } from '../../../config/svg/GlobalSvg';
import { checkUnSavePopUpVisible, getUserDetails, getUserName } from '../../../config/utils';
// import { UserAssessmentForm } from '../UserSelfAssessment/UserAssessmentForm';
// import { useDispatch, useSelector } from 'react-redux';
// import { useSnackbar } from 'notistack';
// import { getQuestionTypeMasterData } from '../../../action/adminSettings';
// import { saveAssessmentForm } from '../../../action/UserPerformance';
// import AlertDialog from '../../Common/Dialog';
// import { getUserDetails } from '../../../config/utils';

export const MultipleThreeSixtyAssessmentDetails = (props: any) => {
	const {
		performanceCycle,
		// handleOneOnOneClick,
		employeeId,
		// fromTeamAssessment,
		backClicked,
		handleBack,
		selectedUserAssessment,
		// isFinalRating,
		// performanceRoleId,
		// getTeamAssessList,
		// loader,
		setLoader,
		// getEmployeeAssessmentDetails,
	} = props;
	const { t } = useTranslation();
	// const { enqueueSnackbar } = useSnackbar();
	// const dispatch = useDispatch();

	const ref = useRef<any>(null);
	// const { questionTypeMasterData } = useSelector((state: any) => state?.adminSettingReducer);
	// const {
	// 	employeeAssessmentResponse,
	// 	// employeeAssessmentResponseStatus,
	// 	// selfAssessmentResponse,
	// 	// selfAssessmentResponseStatus,
	// } = useSelector((state: any) => state?.userPerformanceReducer);

	// const [assessmentFormDetails, setAssessmentFormDetails] = useState<any>(null);
	// const [fullAssessmentFormDetails, setFullAssessmentFormDetails] = useState<any>(null);
	// const [isFormEdited, setIsFormEdited] = useState<boolean>(false);
	// const [modalProps, setModalProps] = useState<any>({ open: false, event: {}, message: '' });

	// ======= HANDLING UN_SAVE CHANGES WITH BELOW CODE =========== //
	// useEffect(() => {
	// 	document.addEventListener('click', handleClickOutside, true);
	// 	return () => {
	// 		document.removeEventListener('click', handleClickOutside, true);
	// 	};
	// 	// eslint-disable-next-line react-hooks/exhaustive-deps
	// }, [isFormEdited]);

	// const handleClickOutside = (event: any) => {
	// 	if (
	// 		ref.current &&
	// 		(ref1.current?.contains(event.target) ||
	// 			ref2.current?.contains(event.target) ||
	// 			!ref.current?.contains(event.target)) &&
	// 		checkUnSavePopUpVisible(event) &&
	// 		isFormEdited
	// 	) {
	// 		const dialogDiv = document.getElementsByClassName('MuiDialog-paper');
	// 		if (dialogDiv.length === 0 || !dialogDiv[0].contains(event.target)) {
	// 			event.preventDefault();
	// 			event.stopPropagation();
	// 			setModalProps({ open: true, event: event, type: 'UnSaveChanges', message: t('checkinUnsavedMessage') });
	// 		}
	// 	} else {
	// 		//
	// 	}
	// };
	// const handleCloseModal = (e: any, type: any) => {
	// 	e.preventDefault();
	// 	if (type === 1) {
	// 		if (modalProps?.type === 'ClearForm') {
	// 			if (employeeAssessmentResponse?.performanceRoleLinkedFormSection) {
	// 				setAssessmentFormDetails(employeeAssessmentResponse?.performanceRoleLinkedFormSection);
	// 				setIsFormEdited(false);
	// 			}
	// 		} else if (modalProps?.type === 'UnSaveChanges') {
	// 			if (modalProps?.event) {
	// 				setAssessmentFormDetails(employeeAssessmentResponse?.performanceRoleLinkedFormSection);
	// 				setIsFormEdited(false);
	// 				const { target } = modalProps.event;
	// 				const clonedNativeEvent = document.createEvent('HTMLEvents');
	// 				clonedNativeEvent.initEvent('click', true, false);
	// 				target.dispatchEvent(clonedNativeEvent);
	// 			}
	// 		}
	// 	}
	// 	setModalProps({ open: false, event: null, message: '' });
	// };
	return (
		<>
			<Box className='page-sub-head no-pad-bottom'>
				<Box className='back-to-main'>
					<Typography variant='body2'>
						<Button id='back-btn' onClick={handleBack}>
							<BackArrow /> {t('back')}
						</Button>
					</Typography>
				</Box>
				{/* <Box className='user-info'>
					<Box className='user-info'>
						<Box className='user-img'>
							{selectedUserAssessment.imagePath ? (
								<Avatar src={selectedUserAssessment.imagePath} />
							) : (
								<Avatar>
									{getUserName({
										fullName: '',
										firstName: selectedUserAssessment.firstName,
										lastName: selectedUserAssessment.lastName,
									})}
								</Avatar>
							)}
						</Box>
						<Box className='user-info-details'>
							<Tooltip title={selectedUserAssessment.firstName + ' ' + selectedUserAssessment.lastName} arrow>
								<Typography
									variant='h4'
									className='font-weight-normal'
								>{`${selectedUserAssessment.firstName} ${selectedUserAssessment.lastName}`}</Typography>
							</Tooltip>
						</Box>
					</Box>
				</Box> */}
			</Box>
			{/* <TeamAssessmentHeader
				handleOneOnOneClick={handleOneOnOneClick}
				performanceCycle={performanceCycle}
				fromTeamAssessment={fromTeamAssessment || false}
				ref1={ref1}
				ref2={ref2}
				employeeId={employeeId || Enums.ZERO}
				userDetails={selectedUserAssessment}
				backClicked={backClicked}
			/> */}
			<div ref={ref}>
				<Typography>In-progress</Typography>
				{/* <UserAssessmentForm
					callingFrom={'MyTeamsAssessment'}
					isViewMode={fullAssessmentFormDetails?.status === Enums.TWO}
					performanceCycle={performanceCycle}
					questionTypeMasterData={questionTypeMasterData}
					assessmentFormDetails={assessmentFormDetails}
					defaultAssessmentFormDetails={employeeAssessmentResponse?.performanceRoleLinkedFormSection}
					handleClearAssessmentForm={handleClearAssessmentForm}
					handleSaveAsDraftAssessmentForm={handleSaveAsDraftAssessmentForm}
					handleSubmitAssessmentForm={handleSubmitAssessmentForm}
					handleChangeQuestionComment={handleChangeQuestionComment}
					handleChangeShortQuestionValue={handleChangeShortQuestionValue}
					handleChangeStarQuestionValue={handleChangeStarQuestionValue}
					handleChangeStarQuestionHoverValue={handleChangeStarQuestionHoverValue}
					handleChangeScaleQuestionValue={handleChangeScaleQuestionValue}
					handleChangeMultiChoiceQuestionValue={handleChangeMultiChoiceQuestionValue}
					handleCommentsToggle={handleCommentsToggle}
					loader={loader}
					isFormEdited={isFormEdited}
				/> */}
			</div>

			{/* {modalProps.open && (
				<AlertDialog
					message={modalProps?.message || ''}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)} */}
		</>
	);
};
