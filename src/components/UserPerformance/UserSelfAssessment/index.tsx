import React, { useState, useEffect, useRef } from 'react';
import { UserAssessmentHeader } from '../UserAssessmentHeader';
import { UserAssessmentForm } from './UserAssessmentForm';
import { useDispatch, useSelector } from 'react-redux';
import { getQuestionTypeMasterData } from '../../../action/adminSettings';
import AlertDialog from '../../Common/Dialog';
import { useTranslation } from 'react-i18next';
import { getAssessmentVisibilityApi } from '../../../action/perform';
import { checkUnSavePopUpVisible, getUserDetails } from '../../../config/utils';
import { Enums } from '../../../config/enums';
import { saveAssessmentForm } from '../../../action/UserPerformance';
import { useSnackbar } from 'notistack';
import { globalSearchAPIWithTeam } from '../../../action/search';
import { CreateOneOnOne } from '../../Engagement/Request1on1/CreateOneOnOne';
// import { getEmployeeAssessmentList, getSelfAssessmentList } from '../../../action/UserPerformance';

export const UserSelfAssessment = (props: any) => {
	const { performanceCycle, getSelfAssessmentDetails, getEmployeeAssessmentDetails, loader, setLoader } = props;
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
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
	const [selfAssessmentVisibilityData, setSelfAssessmentVisibilityData] = useState({});

	// console.log('SELF ===>', selfAssessmentResponse, selfAssessmentResponseStatus);
	// console.log('EMPLOYEE ===> ', employeeAssessmentResponse, employeeAssessmentResponseStatus);

	const [assessmentFormDetails, setAssessmentFormDetails] = useState<any>(null);
	const [fullAssessmentFormDetails, setFullAssessmentFormDetails] = useState<any>(null);
	const [isFormEdited, setIsFormEdited] = useState<boolean>(false);
	const [modalProps, setModalProps] = useState<any>({ open: false, event: {}, message: '' });
	useEffect(() => {
		if (performanceCycle?.performanceCycleId) {
			getAssessmentVisibilitySetting();
		}
	}, [performanceCycle]);
	const [requestOneOnOneDrawer, setRequestOneOnOneDrawer] = useState<any>({ open: false, type: '' });

	useEffect(() => {
		if (selfAssessmentResponse?.performanceRoleLinkedFormSection) {
			setLoader(false);
			setAssessmentFormDetails(selfAssessmentResponse?.performanceRoleLinkedFormSection);
		}
		if (selfAssessmentResponse) {
			setFullAssessmentFormDetails(selfAssessmentResponse);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [selfAssessmentResponse]);
	useEffect(() => {
		if (!questionTypeMasterData) {
			dispatch(getQuestionTypeMasterData());
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	// useEffect(() => {
	// 	document.addEventListener('click', handleClickOutside, true);
	// 	return () => {
	// 		document.removeEventListener('click', handleClickOutside, true);
	// 	};
	// 	// eslint-disable-next-line react-hooks/exhaustive-deps
	// }, [isFormEdited]);
	useEffect(() => {
		if (performanceCycle?.performanceCycleId) {
			setLoader(true);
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

	const getAssessmentVisibilitySetting = async () => {
		const response: any = await dispatch(
			getAssessmentVisibilityApi(`performanceCycleId=${performanceCycle?.performanceCycleId}&assessmentId=1`)
		);
		console.log(response);
		if (response.status === 200) {
			setSelfAssessmentVisibilityData(response.data.entity);
		} else {
			//	setListLoader(false);
		}
	};
	const handleClickOutside = (event: any) => {
		if (
			ref.current &&
			(ref1.current?.contains(event.target) ||
				ref2.current?.contains(event.target) ||
				!ref.current?.contains(event.target)) &&
			checkUnSavePopUpVisible(event) &&
			isFormEdited
		) {
			const dialogDiv = document.getElementsByClassName('MuiDialog-paper');
			if (dialogDiv.length === 0 || !dialogDiv[0].contains(event.target)) {
				event.preventDefault();
				event.stopPropagation();
				setModalProps({ open: true, event: event, type: 'UnSaveChanges', message: t('checkinUnsavedMessage') });
			}
		} else {
			//
		}
	};
	const handleCloseModal = (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			if (modalProps?.type === 'ClearForm') {
				if (selfAssessmentResponse?.performanceRoleLinkedFormSection) {
					setAssessmentFormDetails(selfAssessmentResponse?.performanceRoleLinkedFormSection);
					setIsFormEdited(false);
				}
			} else if (modalProps?.type === 'UnSaveChanges') {
				if (modalProps?.event) {
					setAssessmentFormDetails(selfAssessmentResponse?.performanceRoleLinkedFormSection);
					setIsFormEdited(false);
					const { target } = modalProps.event;
					const clonedNativeEvent = document.createEvent('HTMLEvents');
					clonedNativeEvent.initEvent('click', true, false);
					target.dispatchEvent(clonedNativeEvent);
				}
			}
		}
		// setIsFormEdited(false);
		setModalProps({ open: false, event: null, message: '' });
	};
	const handleSaveAssessmentAPICall = async (status: any, performanceType = Enums.ONE) => {
		try {
			const requestPayload = {
				performanceCycleId: performanceCycle?.performanceCycleId || Enums.ZERO,
				ratingAssessmentId: selfAssessmentResponse?.ratingAssessmentId || Enums.ZERO,
				employeeId: userDetails?.employeeId || Enums.ZERO,
				reportingTo: userDetails?.reportingTo || Enums.ZERO,
				ratingAssessmentType: selfAssessmentResponse?.ratingAssessmentType || Enums.ZERO,
				status: status || Enums.ZERO,
				performanceRoleLinkedFormSection: [...assessmentFormDetails],
			};
			const response: any = await dispatch(saveAssessmentForm(requestPayload));
			if (response && response?.data && response.data?.status === Enums.STATUS_SUCCESS) {
				// console.log('handleSaveAssessmentAPICall ===> ', response);
				const { messageList } = response?.data || {};
				const keys = messageList ? Object.keys(messageList) : [];
				const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
				enqueueSnackbar(messages || `Self rating assessment form submitted successfully.`, {
					variant: 'success',
					autoHideDuration: 3000,
				});

				if (performanceCycle?.performanceCycleId) {
					setLoader(true);
					getSelfAssessmentDetails(
						userDetails?.employeeId || Enums.ZERO,
						performanceCycle?.performanceCycleId || Enums.ZERO,
						performanceType || Enums.ONE
					);
				}

				setLoader(false);
			} else {
				const { messageList } = response?.data || {};
				const keys = messageList ? Object.keys(messageList) : [];
				const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
				enqueueSnackbar(messages || `Error occurred while updating assessment form.`, {
					variant: 'error',
					autoHideDuration: 3000,
				});
				setLoader(false);
			}
		} catch (error) {
			console.error(error);
			setLoader(false);
		}
	};
	const handleClearAssessmentForm = (e: any) => {
		try {
			e.preventDefault();
			e.stopPropagation();
			if (isFormEdited) {
				setModalProps({ open: true, event: null, type: 'ClearForm', message: t('clearAssessmentForm') });
			} else {
				if (selfAssessmentResponse?.performanceRoleLinkedFormSection) {
					setAssessmentFormDetails(selfAssessmentResponse?.performanceRoleLinkedFormSection);
				}
			}
		} catch (error) {
			console.error(error);
		}
	};
	const handleSaveAsDraftAssessmentForm = async (e: any) => {
		try {
			e.preventDefault();
			e.stopPropagation();
			setLoader(true);
			// console.log('handleSaveAsDraftAssessmentForm ===> ', assessmentFormDetails);
			if (assessmentFormDetails && assessmentFormDetails?.length) {
				handleSaveAssessmentAPICall(Enums.ONE, Enums.ONE);
			} else {
				setLoader(false);
			}
		} catch (error) {
			console.error(error);
			setLoader(false);
		}
	};
	const handleSubmitAssessmentForm = async (e: any) => {
		try {
			e.preventDefault();
			e.stopPropagation();
			setLoader(true);
			if (checkAssessmentFormValidation()) {
				// console.log('handleSubmitAssessmentForm ===> ', assessmentFormDetails);
				if (assessmentFormDetails && assessmentFormDetails?.length) {
					handleSaveAssessmentAPICall(Enums.TWO, Enums.ONE);
				} else {
					setLoader(false);
				}
			} else {
				setLoader(false);
			}
		} catch (error) {
			console.error(error);
			setLoader(false);
		}
	};
	const checkAssessmentFormValidation = () => {
		let isFormValidated = true;
		let firstErrorQuestion = 0;
		let firstErrorQuestionComment = 0;
		if (assessmentFormDetails && assessmentFormDetails?.length) {
			let updatedAssessmentFormDetails = [...assessmentFormDetails].map((item: any) => {
				const data = { ...item };
				return data;
			});
			updatedAssessmentFormDetails = [...updatedAssessmentFormDetails].map((section: any) => {
				const sectionData = { ...section };
				if (sectionData?.performanceRoleLinkedFormDetails && sectionData?.performanceRoleLinkedFormDetails?.length) {
					sectionData.performanceRoleLinkedFormDetails = sectionData.performanceRoleLinkedFormDetails.map(
						(ques: any) => {
							const quesData = { ...ques };
							if (
								!quesData?.ratingValue ||
								(quesData?.ratingValue &&
									typeof quesData.ratingValue === 'string' &&
									quesData.ratingValue.trim() === '')
							) {
								quesData.isQuestionError = true;
								quesData.isQuestionErrorMsg = 'This question is mandatory to answer';
								firstErrorQuestion = ++firstErrorQuestion;
								isFormValidated = false;
							}
							if (quesData?.isCommentBoxAvailable && quesData?.isCommentBoxMandatory) {
								if (
									!quesData?.questionCommentBox ||
									(quesData?.questionCommentBox && quesData.questionCommentBox.trim() === '')
								) {
									quesData.isCommentExpand = true;
									quesData.isQuestionCommentError = true;
									quesData.isQuestionCommentErrorMsg = 'This question comment is mandatory to answer';
									firstErrorQuestionComment = ++firstErrorQuestionComment;
									isFormValidated = false;
								}
							}
							// console.log(firstErrorQuestion, firstErrorQuestionComment);
							if (firstErrorQuestion === 1) {
								scrollTo(
									`section_question_index_value_${sectionData?.performanceRoleLinkedFormSectionId}_${quesData?.performanceRoleLinkedFormDetailsId}`
								);
							} else {
								// if (firstErrorQuestionComment === 1) {
								// 	scrollTo(
								// 		`section_question_index_value_${sectionData?.performanceRoleLinkedFormSectionId}_${quesData?.performanceRoleLinkedFormDetailsId}`
								// 	);
								// }
							}
							return quesData;
						}
					);
				}

				return sectionData;
			});

			setAssessmentFormDetails([...updatedAssessmentFormDetails]);
		}
		return isFormValidated;
	};
	const scrollTo = (elementId: string) => {
		setTimeout(function () {
			const element = document.getElementById(elementId);
			let topPos = element?.offsetTop;
			topPos = topPos ? topPos - 150 : 0;
			if (element) {
				element.scrollIntoView({ behavior: 'smooth' });
				window.scroll({ top: topPos, behavior: 'smooth' });
			}
		}, 100);
	};
	// ==========================================================
	const handleChangeStarQuestionValue = (
		event: any,
		value: any,
		question: any,
		questionIndex: number,
		section: any,
		sectionIndex: number
	) => {
		try {
			updateAssessmentFormDetails(sectionIndex, questionIndex, 'ratingValue', value);
		} catch (error) {
			console.error(error);
		}
	};
	const handleChangeStarQuestionHoverValue = (
		event: any,
		value: any,
		question: any,
		questionIndex: number,
		section: any,
		sectionIndex: number
	) => {
		try {
			event.preventDefault();
			event.stopPropagation();
			updateAssessmentFormDetails(sectionIndex, questionIndex, 'starRatingHoverValue', value);
		} catch (error) {
			console.error(error);
		}
	};
	const handleChangeScaleQuestionValue = (
		event: any,
		valueIndex: any,
		value: any,
		question: any,
		questionIndex: number,
		section: any,
		sectionIndex: number,
		isCommitted: boolean
	) => {
		try {
			event.preventDefault();
			event.stopPropagation();
			updateAssessmentFormDetails(sectionIndex, questionIndex, 'ratingValue', value, isCommitted);
		} catch (error) {
			console.error(error);
		}
	};
	const handleChangeMultiChoiceQuestionValue = (
		event: any,
		value: any,
		question: any,
		questionIndex: number,
		section: any,
		sectionIndex: number
	) => {
		try {
			event.preventDefault();
			event.stopPropagation();
			updateAssessmentFormDetails(sectionIndex, questionIndex, 'ratingValue', value);
		} catch (error) {
			console.error(error);
		}
	};
	const handleChangeQuestionComment = (
		value: any,
		question: any,
		questionIndex: number,
		section: any,
		sectionIndex: number
	) => {
		try {
			updateAssessmentFormDetails(sectionIndex, questionIndex, 'questionCommentBox', value);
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
			updateAssessmentFormDetails(sectionIndex, questionIndex, 'ratingValue', value);
		} catch (error) {
			console.error(error);
		}
	};
	const handleCommentsToggle = (
		e: any,
		value: any,
		question: any,
		questionIndex: number,
		section: any,
		sectionIndex: number
	) => {
		try {
			e.preventDefault();
			e.stopPropagation();
			updateAssessmentFormDetails(sectionIndex, questionIndex, 'isCommentExpand', value);
		} catch (error) {
			console.error(error);
		}
	};
	const updateAssessmentFormDetails = (
		sectionIndex: number,
		questionIndex: number,
		keyName: string,
		value: any,
		scaleCommittedFlag = false
		// keyName1?: string,
		// value1?: any
	) => {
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
									if (keyName === 'isCommentExpand') {
										quesData[keyName] = !quesData?.isCommentExpand;
									} else {
										if (keyName !== 'starRatingHoverValue' || scaleCommittedFlag) {
											quesData.isQuestionError = false;
											quesData.isQuestionErrorMsg = '';
										}
										if (keyName === 'questionCommentBox') {
											quesData.isQuestionCommentError = false;
											quesData.isQuestionCommentErrorMsg = '';
										}
										if (keyName === 'ratingValue') {
											quesData[keyName] = value ? String(value) : '';
										} else {
											quesData[keyName] = value;
										}
									}
									// if (keyName1) {
									// 	quesData[keyName1] = value1;
									// }
								}
								return quesData;
							}
					  )
					: [];
				setAssessmentFormDetails([...updatedAssessmentFormDetails]);
				// console.log(keyName);
				if (keyName !== 'starRatingHoverValue') {
					setIsFormEdited(true);
				}
			}
		} catch (error) {
			console.error(error);
		}
	};

	const handleOneOnOneClick = (e: any, clickType: string, empId: any) => {
		// clickType ===  MyAssessmentList || MyAssessMentTab
		const { reportingTo } = userDetails || {};
		let employeeId = reportingTo || 0;
		if (clickType === 'MyAssessmentList') {
			employeeId = empId || 0;
		}
		if (clickType && employeeId) {
			const redirectInfo = { employeeId: employeeId, employeeInfo: null, redirectFrom: 'Assessment' };

			getRedirectedEmployeeData(redirectInfo);

			// setLocalStorageItem('requestOneOnOneRedirect', JSON.stringify(redirectInfo));
			// dispatch(currentEngageTabs(3));
			// dispatch(updateRoute(ENGAGE));
			// props.switchUser(e, 'user', ENGAGE);
		}
	};

	const getRedirectedEmployeeData = async (details: any) => {
		setLoader(true);
		const { employeeId } = details || {};
		const resp: any = await dispatch(globalSearchAPIWithTeam(employeeId, 1, 999999, 1));
		setLoader(false);
		if (resp && resp?.data && resp?.data?.status === 200) {
			let list = resp?.data?.entityList;
			list = list && list.filter((item: any) => item.employeeId !== userDetails.employeeId);
			const employeeInfo = list && list.length ? list.find((rec: any) => rec?.employeeId === employeeId) : null;
			if (employeeInfo) {
				handleRequestOneOnOneCall({}, employeeInfo);
			} else {
				handleClickRequestOneOnOneCreate({});
			}
		} else {
			handleClickRequestOneOnOneCreate({});
		}
	};

	const handleRequestOneOnOneCall = (event: any, empRecord: any) => {
		setRequestOneOnOneDrawer({ open: true, type: 'Direct', details: '', empInfo: empRecord });
	};
	const handleClickRequestOneOnOneCreate = (event: any) => {
		setRequestOneOnOneDrawer({ open: true, type: 'Add' });
	};

	// console.log('UserSelfAssessment ==>', performanceCycle);

	return (
		<>
			<UserAssessmentHeader
				ref1={ref1}
				ref2={ref2}
				handleOneOnOneClick={handleOneOnOneClick}
				userDetails={userDetails}
				performanceCycle={performanceCycle}
				fromTeamAssessment={false}
				employeeId={Enums.ZERO}
				selfAssessmentVisibilityData={selfAssessmentVisibilityData}
				setSelfAssessmentVisibilityData={setSelfAssessmentVisibilityData}
			/>
			<div ref={ref}>
				<UserAssessmentForm
					callingFrom={'MyAssessment'}
					isViewMode={fullAssessmentFormDetails?.status === Enums.TWO}
					performanceCycle={performanceCycle}
					questionTypeMasterData={questionTypeMasterData}
					assessmentFormDetails={assessmentFormDetails}
					defaultAssessmentFormDetails={selfAssessmentResponse?.performanceRoleLinkedFormSection}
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
				/>
			</div>
			{modalProps.open && (
				<AlertDialog
					message={modalProps?.message || ''}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}

			{requestOneOnOneDrawer && requestOneOnOneDrawer?.open ? (
				<CreateOneOnOne
					requestOneOnOneDrawer={requestOneOnOneDrawer}
					setRequestOneOnOneDrawer={setRequestOneOnOneDrawer}
				/>
			) : (
				<></>
			)}
		</>
	);
};
