import React, { useState, useEffect, useRef } from 'react';
import { UserAssessmentHeader } from '../UserAssessmentHeader';
import { UserAssessmentForm } from './UserAssessmentForm';
import { useDispatch, useSelector } from 'react-redux';
import { getQuestionTypeMasterData } from '../../../action/adminSettings';
import AlertDialog from '../../Common/Dialog';
import { useTranslation } from 'react-i18next';
import { checkUnSavePopUpVisible } from '../../../config/utils';
import { getAssessmentVisibilityApi } from '../../../action/perform';

export const UserSelfAssessment = (props: any) => {
	const { performanceCycle } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const ref = useRef<any>(null);
	const ref1 = useRef<any>(null);
	const ref2 = useRef<any>(null);
	const { questionTypeMasterData } = useSelector((state: any) => state?.adminSettingReducer);
	const testData = {
		entity: {
			ratingAssessmentId: 0,
			employeeId: 0,
			reportingTo: 0,
			totalSectionsCount: 0,
			totalQuestionsCount: 0,
			employeeDetailsResponse: {
				employeeId: 21,
				firstName: 'Gajendra',
				lastName: 'Patwal',
				emailId: 'gajendra.patwal@unlockokr.com',
				imagePath: null,
			},
			performanceRoleLinkedFormSection: [
				{
					performanceRoleLinkedFormSectionId: 93,
					performanceRoleLinkedFormId: 525,
					name: 'Section 1',
					description: 'Section 1 Description',
					sequence: 1,
					performanceRoleLinkedFormDetails: [
						{
							ratingAssessmentId: 0,
							ratingAssessmentType: 0,
							ratingValue: '0',
							performanceRoleLinkedFormDetailsId: 2865,
							performanceRoleLinkedFormId: 525,
							performanceRoleLinkedFormSectionId: 93,
							performanceRoleLinkedFormScaleId: 157,
							questionsName: 'Section 1 Question 1',
							questionsType: 1,
							isQuestionsMandatory: true,
							isCommentBoxAvailable: true,
							isCommentBoxMandatory: true,
							sequence: 1,
							performanceRoleLinkedFormScales: {
								performanceRoleLinkedFormScaleId: 157,
								performanceRoleLinkedFormId: 525,
								performanceScaleId: 38,
								questionTypeId: 1,
								name: 'Custom Star Rating',
								sequence: 0,
								performanceRoleLinkedFormScaleDetails: [
									{
										performanceRoleLinkedFormScaleDetailId: 585,
										performanceRoleLinkedFormScaleId: 157,
										name: 'Star 1',
										weightage: 1,
										sequence: 1,
									},
									{
										performanceRoleLinkedFormScaleDetailId: 588,
										performanceRoleLinkedFormScaleId: 157,
										name: 'Star 2',
										weightage: 2,
										sequence: 2,
									},
									{
										performanceRoleLinkedFormScaleDetailId: 591,
										performanceRoleLinkedFormScaleId: 157,
										name: 'Star 3',
										weightage: 3,
										sequence: 3,
									},
									{
										performanceRoleLinkedFormScaleDetailId: 595,
										performanceRoleLinkedFormScaleId: 157,
										name: 'Star 4',
										weightage: 3,
										sequence: 4,
									},
									{
										performanceRoleLinkedFormScaleDetailId: 597,
										performanceRoleLinkedFormScaleId: 157,
										name: 'Star 5',
										weightage: 3,
										sequence: 5,
									},
								],
							},
						},
						{
							ratingAssessmentId: 0,
							ratingAssessmentType: 0,
							ratingValue: '0',
							performanceRoleLinkedFormDetailsId: 2868,
							performanceRoleLinkedFormId: 525,
							performanceRoleLinkedFormSectionId: 93,
							performanceRoleLinkedFormScaleId: 156,
							questionsName: 'Section 1 Question 2',
							questionsType: 3,
							isQuestionsMandatory: true,
							isCommentBoxAvailable: false,
							isCommentBoxMandatory: false,
							sequence: 2,
							performanceRoleLinkedFormScales: {
								performanceRoleLinkedFormScaleId: 156,
								performanceRoleLinkedFormId: 525,
								performanceScaleId: 37,
								questionTypeId: 3,
								name: 'SSD',
								sequence: 0,
								performanceRoleLinkedFormScaleDetails: [
									{
										performanceRoleLinkedFormScaleDetailId: 579,
										performanceRoleLinkedFormScaleId: 156,
										name: 'W1',
										weightage: 1,
										sequence: 1,
									},
									{
										performanceRoleLinkedFormScaleDetailId: 582,
										performanceRoleLinkedFormScaleId: 156,
										name: 'W2',
										weightage: 2,
										sequence: 2,
									},
									{
										performanceRoleLinkedFormScaleDetailId: 582,
										performanceRoleLinkedFormScaleId: 156,
										name: 'W3',
										weightage: 2,
										sequence: 2,
									},
									{
										performanceRoleLinkedFormScaleDetailId: 582,
										performanceRoleLinkedFormScaleId: 156,
										name: 'W4',
										weightage: 2,
										sequence: 2,
									},
									{
										performanceRoleLinkedFormScaleDetailId: 582,
										performanceRoleLinkedFormScaleId: 156,
										name: 'W5',
										weightage: 2,
										sequence: 2,
									},
									{
										performanceRoleLinkedFormScaleDetailId: 579,
										performanceRoleLinkedFormScaleId: 156,
										name: 'W6',
										weightage: 1,
										sequence: 1,
									},
									{
										performanceRoleLinkedFormScaleDetailId: 582,
										performanceRoleLinkedFormScaleId: 156,
										name: 'W7',
										weightage: 2,
										sequence: 2,
									},
									{
										performanceRoleLinkedFormScaleDetailId: 582,
										performanceRoleLinkedFormScaleId: 156,
										name: 'W8',
										weightage: 2,
										sequence: 2,
									},
									{
										performanceRoleLinkedFormScaleDetailId: 582,
										performanceRoleLinkedFormScaleId: 156,
										name: 'W9',
										weightage: 2,
										sequence: 2,
									},
									{
										performanceRoleLinkedFormScaleDetailId: 582,
										performanceRoleLinkedFormScaleId: 156,
										name: 'W10',
										weightage: 2,
										sequence: 2,
									},
								],
							},
						},
					],
				},
				{
					performanceRoleLinkedFormSectionId: 94,
					performanceRoleLinkedFormId: 525,
					name: 'Section 2',
					description: 'Section 2 Description',
					sequence: 2,
					performanceRoleLinkedFormDetails: [
						{
							ratingAssessmentId: 0,
							ratingAssessmentType: 0,
							ratingValue: '0',
							performanceRoleLinkedFormDetailsId: 2871,
							performanceRoleLinkedFormId: 525,
							performanceRoleLinkedFormSectionId: 94,
							performanceRoleLinkedFormScaleId: 155,
							questionsName: 'Section 2 Question 1',
							questionsType: 2,
							isQuestionsMandatory: true,
							isCommentBoxAvailable: true,
							isCommentBoxMandatory: false,
							sequence: 1,
							performanceRoleLinkedFormScales: {
								performanceRoleLinkedFormScaleId: 155,
								performanceRoleLinkedFormId: 525,
								performanceScaleId: 36,
								questionTypeId: 2,
								name: 'Test Multi By Navin',
								sequence: 0,
								performanceRoleLinkedFormScaleDetails: [
									{
										performanceRoleLinkedFormScaleDetailId: 573,
										performanceRoleLinkedFormScaleId: 155,
										name: 'Opt 1',
										weightage: 2,
										sequence: 1,
									},
									{
										performanceRoleLinkedFormScaleDetailId: 576,
										performanceRoleLinkedFormScaleId: 155,
										name: 'Opt 2',
										weightage: 1,
										sequence: 2,
									},
								],
							},
						},
						{
							ratingAssessmentId: 0,
							ratingAssessmentType: 0,
							ratingValue: '0',
							performanceRoleLinkedFormDetailsId: 2874,
							performanceRoleLinkedFormId: 525,
							performanceRoleLinkedFormSectionId: 94,
							performanceRoleLinkedFormScaleId: 0,
							questionsName: 'Section 2 Question 2',
							questionsType: 4,
							isQuestionsMandatory: true,
							isCommentBoxAvailable: false,
							isCommentBoxMandatory: false,
							sequence: 2,
							performanceRoleLinkedFormScales: null,
						},
					],
				},
			],
		},
		entityList: null,
		messageList: {},
		messageType: null,
		isSuccess: false,
		status: 0,
	};
	const [assessmentFormDetails, setAssessmentFormDetails] = useState<any>(
		testData?.entity?.performanceRoleLinkedFormSection
	);
	const [isFormEdited, setIsFormEdited] = useState<boolean>(false);
	const [modalProps, setModalProps] = useState<any>({ open: false, event: {}, message: '' });
	useEffect(() => {
		if (performanceCycle?.performanceCycleId) {
			dispatch(getAssessmentVisibilityApi(`performanceCycleId=${performanceCycle?.performanceCycleId}&assessmentId=1`));
		}		
	}, [performanceCycle]);
	useEffect(() => {
		if (testData?.entity?.performanceRoleLinkedFormSection) {
			setAssessmentFormDetails(testData?.entity?.performanceRoleLinkedFormSection);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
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
			setIsFormEdited(false);
			if (modalProps?.event) {
				const { target } = modalProps.event;
				const clonedNativeEvent = document.createEvent('HTMLEvents');
				clonedNativeEvent.initEvent('click', true, false);
				target.dispatchEvent(clonedNativeEvent);
			}
			setAssessmentFormDetails(testData?.entity?.performanceRoleLinkedFormSection);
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
				setAssessmentFormDetails(testData?.entity?.performanceRoleLinkedFormSection);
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
				defaultAssessmentFormDetails={testData?.entity?.performanceRoleLinkedFormSection}
				handleClearAssessmentForm={handleClearAssessmentForm}
				handleSaveAsDraftAssessmentForm={handleSaveAsDraftAssessmentForm}
				handleSubmitAssessmentForm={handleSubmitAssessmentForm}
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
