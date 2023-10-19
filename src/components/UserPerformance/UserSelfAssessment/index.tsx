import React, { useState, useEffect, useRef } from 'react';
import { UserAssessmentHeader } from '../UserAssessmentHeader';
import { UserAssessmentForm } from './UserAssessmentForm';
import { useDispatch, useSelector } from 'react-redux';
import { getQuestionTypeMasterData } from '../../../action/adminSettings';
import AlertDialog from '../../Common/Dialog';
import { useTranslation } from 'react-i18next';
import { checkUnSavePopUpVisible, getUserDetails } from '../../../config/utils';
import { Enums } from '../../../config/enums';
// import { getEmployeeAssessmentList, getSelfAssessmentList } from '../../../action/UserPerformance';

export const UserSelfAssessment = (props: any) => {
	const { performanceCycle, getSelfAssessmentDetails, getEmployeeAssessmentDetails } = props;
	const { t } = useTranslation();
	const userDetails = getUserDetails();
	const dispatch = useDispatch();
	const ref = useRef<any>(null);
	const ref1 = useRef<any>(null);
	const ref2 = useRef<any>(null);
	const { questionTypeMasterData } = useSelector((state: any) => state?.adminSettingReducer);
	const {
		// employeeAssessmentResponse,
		// employeeAssessmentResponseStatus,
		selfAssessmentResponse,
		// selfAssessmentResponseStatus,
	} = useSelector((state: any) => state?.userPerformanceReducer);

	// console.log('SELF ===>', selfAssessmentResponse, selfAssessmentResponseStatus);
	// console.log('EMPLOYEE ===> ', employeeAssessmentResponse, employeeAssessmentResponseStatus);

	const [assessmentFormDetails, setAssessmentFormDetails] = useState<any>(null);
	const [isFormEdited, setIsFormEdited] = useState<boolean>(false);
	const [modalProps, setModalProps] = useState<any>({ open: false, event: {}, message: '' });

	useEffect(() => {
		if (selfAssessmentResponse?.performanceRoleLinkedFormSection) {
			setAssessmentFormDetails(selfAssessmentResponse?.performanceRoleLinkedFormSection);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [selfAssessmentResponse]);
	useEffect(() => {
		if (!questionTypeMasterData) {
			dispatch(getQuestionTypeMasterData());
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	useEffect(() => {
		document.addEventListener('click', handleClickOutside, true);
		return () => {
			document.removeEventListener('click', handleClickOutside, true);
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isFormEdited]);
	useEffect(() => {
		if (performanceCycle?.performanceCycleId) {
			// { SelfAssessment = 1, ManagerAssessment = 2, ThreeSixtyAssessment = 3 }
			getSelfAssessmentDetails(
				userDetails?.employeeId || Enums.ZERO,
				performanceCycle?.performanceCycleId || Enums.ZERO,
				Enums.ONE
			);
			// getEmployeeAssessmentDetails(
			// 	userDetails?.employeeId || Enums.ZERO,
			// 	performanceCycle?.performanceCycleId || Enums.ZERO,
			// 	Enums.ONE
			// );
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [performanceCycle]);

	const handleClickOutside = (event: any) => {
		if (
			ref.current &&
			(ref1.current?.contains(event.target) ||
				ref2.current?.contains(event.target) ||
				!ref.current?.contains(event.target) ||
				event.target.id === 'back-btn') &&
			checkUnSavePopUpVisible(event) &&
			isFormEdited
		) {
			const dialogDiv = document.getElementsByClassName('MuiDialog-paper');
			if (dialogDiv.length === 0 || !dialogDiv[0].contains(event.target)) {
				event.preventDefault();
				event.stopPropagation();
				setModalProps({ open: true, event: event, message: t('checkinUnsavedMessage') });
			}
		} else {
			//
		}
	};
	const handleCloseModal = (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			if (modalProps?.event) {
				const { target } = modalProps.event;
				const clonedNativeEvent = document.createEvent('HTMLEvents');
				clonedNativeEvent.initEvent('click', true, false);
				target.dispatchEvent(clonedNativeEvent);
			}
			if (selfAssessmentResponse?.performanceRoleLinkedFormSection) {
				setAssessmentFormDetails(selfAssessmentResponse?.performanceRoleLinkedFormSection);
				setIsFormEdited(false);
			}
		}
		setModalProps({ open: false, event: {}, message: '' });
	};
	const handleClearAssessmentForm = (e: any) => {
		try {
			e.preventDefault();
			e.stopPropagation();
			if (isFormEdited) {
				setModalProps({ open: true, event: null, message: t('clearAssessmentForm') });
			} else {
				if (selfAssessmentResponse?.performanceRoleLinkedFormSection) {
					setAssessmentFormDetails(selfAssessmentResponse?.performanceRoleLinkedFormSection);
				}
			}
		} catch (error) {
			console.error(error);
		}
	};
	const handleSaveAsDraftAssessmentForm = (e: any) => {
		try {
			e.preventDefault();
			e.stopPropagation();
		} catch (error) {
			console.error(error);
		}
	};
	const handleSubmitAssessmentForm = (e: any) => {
		try {
			e.preventDefault();
			e.stopPropagation();
			if (checkAssessmentFormValidation()) {
			}
		} catch (error) {
			console.error(error);
		}
	};
	const checkAssessmentFormValidation = () => {
		return true;
	};
	// ==========================================================
	const handleChangeQuestionComment = (
		value: any,
		question: any,
		questionIndex: number,
		section: any,
		sectionIndex: number
	) => {
		try {
			updateAssessmentFormDetails('questionCommentBox', value, sectionIndex, questionIndex);
		} catch (error) {
			console.error(error);
		}
	};
	const handleChangeShortQuestionValue = (
		value: any,
		question: any,
		questionIndex: number,
		section: any,
		sectionIndex: number
	) => {
		try {
			updateAssessmentFormDetails('ratingValue', value, sectionIndex, questionIndex);
		} catch (error) {
			console.error(error);
		}
	};
	const updateAssessmentFormDetails = (keyName: string, value: any, sectionIndex: number, questionIndex: number) => {
		try {
			if (assessmentFormDetails && assessmentFormDetails?.length) {
				const updatedAssessmentFormDetails = [...assessmentFormDetails].map((item: any) => {
					const data = { ...item };
					return data;
				});
				updatedAssessmentFormDetails[sectionIndex].performanceRoleLinkedFormDetails = updatedAssessmentFormDetails[
					sectionIndex
				].performanceRoleLinkedFormDetails?.length
					? updatedAssessmentFormDetails[sectionIndex].performanceRoleLinkedFormDetails?.map(
							(ques: any, quesIndex: number) => {
								const quesData = { ...ques };
								if (quesIndex === questionIndex && keyName) {
									quesData[keyName] = value;
								}
								return quesData;
							}
					  )
					: [];
				setAssessmentFormDetails([...updatedAssessmentFormDetails]);
				setIsFormEdited(true);
			}
		} catch (error) {
			console.error(error);
		}
	};

	// console.log('UserSelfAssessment ==>', props, performanceCycle, testData);

	return (
		<>
			<UserAssessmentHeader {...props} />
			<UserAssessmentForm
				callingFrom={'MyAssessment'}
				performanceCycle={performanceCycle}
				questionTypeMasterData={questionTypeMasterData}
				assessmentFormDetails={assessmentFormDetails}
				defaultAssessmentFormDetails={selfAssessmentResponse?.performanceRoleLinkedFormSection}
				handleClearAssessmentForm={handleClearAssessmentForm}
				handleSaveAsDraftAssessmentForm={handleSaveAsDraftAssessmentForm}
				handleSubmitAssessmentForm={handleSubmitAssessmentForm}
				handleChangeQuestionComment={handleChangeQuestionComment}
				handleChangeShortQuestionValue={handleChangeShortQuestionValue}
			/>
			{modalProps.open && (
				<AlertDialog
					message={modalProps?.message || ''}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</>
	);
};
