import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Accordion, AccordionDetails, AccordionSummary, Box, Link, Typography } from '@material-ui/core';
import { BackArrow } from '../../../../config/svg/GlobalSvg';
import CkEditor from '../../../Common/CkEditor/CkEditor';
import { PipDetails } from './PipDetails';
import { Enums } from '../../../../config/enums';
import LinearLoader from '../../../Common/Loader';
import { PipTaskDetails } from './PipTaskDetails';
import { RightArrowIcon } from '../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../Common/OKRButton';
import AlertDialog from '../../../Common/Dialog';
import { checkUnSavePopUpVisible } from '../../../../config/utils';
import { ErrorIcon } from '../../../../config/svg/formElementIcons';
import { createPIPPlan } from '../../../../action/performanceImprovementPlan';
import { useDispatch } from 'react-redux';
import { useSnackbar } from 'notistack';

export const CreatePip = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();

	const ref = useRef<any>(null);
	const ref1 = useRef<any>(null);
	const ref2 = useRef<any>(null);
	const { enqueueSnackbar } = useSnackbar();

	const defaultPIPFormDetails = {
		nomineeId: Enums.ZERO,
		title: '',
		summary: '',
		timeframeStartDate: '',
		timeframeEndDate: '',
		areaOfImprovements: '',
		performanceImprovementPlanStatusId: Enums.ONE, // Draft = 1, Submitted = 2, Active = 3, SuccessfullyCleared = 4, Terminate = 5
		FeedbackIds: [], // [1, 2]
		performanceImprovementPlanReviewDates: [
			// {
			// 	performanceImprovementPlanReviewDateId: 0,
			// 	reviewDate: '',
			// 	reviewerIds: [], // [1, 2, 3]
			// },
		],
		documents: [
			// {
			// 	uploadFileName: '',
			// 	filePath: '',
			// 	storageFileName: '',
			// },
		],
		tasks: [
			// {
			// 	taskId: Enums.ZERO,
			// 	goalTypeId: Enums.ZERO,
			// 	goalId: Enums.ZERO,
			// 	taskName: 'TaskName PIP',
			// 	isCompleted: false,
			// 	taskType: Enums.FIVE,
			// 	assignedTo: Enums.ZERO,
			// 	startDate: '',
			// 	dueDate: '',
			// 	priority: Enums.ONE,
			// 	sourceMappingId: Enums.ZERO,
			// 	reviewerIds: [620],
			// 	isCheckedInLinked: true,
			// },
		],
	};

	const [loader, setLoader] = useState<boolean>(false);
	const [selectedDateRange, setSelectedDateRange] = useState<any>(null);
	const [pipFormDetails, setPIPFormDetails] = useState<any>(defaultPIPFormDetails);
	const [expanded, setExpanded] = useState<any>('panel1');
	const [isFormEdited, setIsFormEdited] = useState<boolean>(false);
	const [modalProps, setModalProps] = useState<any>({ open: false, event: {}, message: '' });

	// ======= HANDLING UN_SAVE CHANGES WITH BELOW CODE =========== //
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
				!ref.current?.contains(event.target)) &&
			checkUnSavePopUpVisible(event) &&
			isFormEdited
		) {
			const dialogDiv = document.getElementsByClassName('MuiDialog-paper');
			if (dialogDiv.length === 0) {
				event.preventDefault();
				event.stopPropagation();
				setModalProps({ open: true, event: event, type: 'UnSaveChanges', message: t('checkinUnsavedMessage') });
			}
		} else {
			//
		}
	};

	const handleChange = (event: any, newExpanded: any) => {
		setExpanded(newExpanded || '');
	};
	const updatePipFormDetails = (keyName: string, value: any) => {
		try {
			if (keyName === 'nomineeId') {
				const nomineeDetails = {
					nomineeId: value ? value[0]?.employeeId : Enums.ZERO,
					nomineeInfo: value || null,
					nomineeError: '',
				};
				setIsFormEdited(true);
				setPIPFormDetails({ ...pipFormDetails, ...nomineeDetails });
			} else if (keyName === 'timeFrameDates') {
				setIsFormEdited(true);
				setPIPFormDetails({ ...pipFormDetails, ...value, timeFrameError: '' });
			} else {
				setIsFormEdited(true);
				const errorObj =
					keyName === 'title'
						? { titleError: '' }
						: keyName === 'summary'
						? { summaryError: '' }
						: keyName === 'areaOfImprovements'
						? { areaOfImprovementsError: '' }
						: {};
				setPIPFormDetails({ ...pipFormDetails, ...errorObj, [keyName]: value });
			}
		} catch (error) {
			console.error(error);
		}
	};
	const scrollTo = (elementId: string) => {
		setTimeout(function () {
			const element = document.getElementById(elementId);
			let topPos = element?.offsetTop;
			topPos = topPos ? topPos - 0 : 0;
			if (element) {
				element.scrollIntoView({ behavior: 'smooth' });
				window.scroll({ top: topPos, behavior: 'smooth' });
			}
		}, 100);
	};
	const handleSaveAsDraftPIPForm = async (e: any) => {
		try {
			e.preventDefault();
			e.stopPropagation();
			setLoader(true);
			if (checkPIPFormValidation(Enums.ONE)) {
				handleSavePIPFormAPICall(Enums.ONE);
			} else {
				setLoader(false);
			}
		} catch (error) {
			console.error(error);
			setLoader(false);
		}
	};
	const handleSubmitPIPForm = async (e: any) => {
		try {
			e.preventDefault();
			e.stopPropagation();
			setLoader(true);
			if (checkPIPFormValidation(Enums.TWO)) {
				// if (assessmentFormDetails && assessmentFormDetails?.length) {
				handleSavePIPFormAPICall(Enums.TWO);
				// } else {
				// 	setLoader(false);
				// }
			} else {
				setLoader(false);
			}
		} catch (error) {
			console.error(error);
			setLoader(false);
		}
	};
	const checkPIPFormValidation = (status: any) => {
		let isFormValidated = true;
		let scrollToPosition = 0;
		let updatedPipFormDetails = pipFormDetails ? { ...pipFormDetails } : {};
		if (status === Enums.ONE) {
			// Draft
			if (!updatedPipFormDetails?.nomineeId) {
				updatedPipFormDetails.nomineeError = 'Search and select nominee';
				if (!scrollToPosition) {
					scrollToPosition = 1;
				}

				isFormValidated = false;
			} else {
				updatedPipFormDetails.nomineeError = '';
			}
			setPIPFormDetails(updatedPipFormDetails);

			return isFormValidated;
		} else if (status === Enums.TWO) {
			// Submit
			if (updatedPipFormDetails && !updatedPipFormDetails?.nomineeId) {
				updatedPipFormDetails.nomineeError = 'Search and select nominee';
				if (!scrollToPosition) {
					scrollToPosition = 1;
				}

				isFormValidated = false;
			} else if (updatedPipFormDetails?.nomineeId) {
				updatedPipFormDetails.nomineeError = '';
			}

			if (!updatedPipFormDetails?.title || updatedPipFormDetails?.title?.trim() === '') {
				updatedPipFormDetails.titleError = 'Please enter title';
				if (!scrollToPosition) {
					scrollToPosition = 2;
				}

				isFormValidated = false;
			} else if (updatedPipFormDetails?.title && updatedPipFormDetails?.title?.trim() !== '') {
				updatedPipFormDetails.titleError = '';
			}

			if (!updatedPipFormDetails?.summary || updatedPipFormDetails?.summary?.trim() === '') {
				updatedPipFormDetails.summaryError = 'Please enter summary';
				if (!scrollToPosition) {
					scrollToPosition = 3;
				}

				isFormValidated = false;
			} else if (updatedPipFormDetails?.summary && updatedPipFormDetails?.summary?.trim() !== '') {
				updatedPipFormDetails.summaryError = '';
			}

			if (!updatedPipFormDetails?.timeframeStartDate || !updatedPipFormDetails?.timeframeEndDate) {
				updatedPipFormDetails.timeFrameError = 'Please select timeframe';
				if (!scrollToPosition) {
					scrollToPosition = 4;
				}

				isFormValidated = false;
			} else if (updatedPipFormDetails?.timeframeStartDate && updatedPipFormDetails?.timeframeEndDate) {
				updatedPipFormDetails.timeFrameError = '';
			}

			if (
				updatedPipFormDetails?.performanceImprovementPlanReviewDates &&
				!updatedPipFormDetails?.performanceImprovementPlanReviewDates?.length
			) {
				updatedPipFormDetails.reviewDatesError = 'Please add review dates';
				isFormValidated = false;
			} else if (updatedPipFormDetails?.performanceImprovementPlanReviewDates?.length) {
				const isAnyErrorWithReviewDates = [...updatedPipFormDetails?.performanceImprovementPlanReviewDates]?.map(
					(item: any) => {
						const rec = { ...item };
						if (!rec?.reviewDate) {
							isFormValidated = false;
							rec.reviewDateError = 'Please select review date';
						}
						if (rec?.reviewerIds?.length === Enums.ZERO) {
							isFormValidated = false;
							rec.reviewDateError = 'Please add reviewer';
						}
						return rec;
					}
				);
				const isErrorExist = isAnyErrorWithReviewDates?.find((rec: any) => rec.reviewDateError);
				updatedPipFormDetails.performanceImprovementPlanReviewDates = isAnyErrorWithReviewDates;
				updatedPipFormDetails.reviewDatesError = isErrorExist ? 'Please add review dates' : '';
			}

			if (!updatedPipFormDetails?.areaOfImprovements || updatedPipFormDetails?.areaOfImprovements?.trim() === '') {
				updatedPipFormDetails.areaOfImprovementsError = 'Please enter area of improvements';
				if (!scrollToPosition) {
					scrollToPosition = 5;
				}

				isFormValidated = false;
			} else if (
				updatedPipFormDetails?.areaOfImprovements ||
				updatedPipFormDetails?.areaOfImprovements?.trim() !== ''
			) {
				updatedPipFormDetails.areaOfImprovementsError = '';
			}

			if (scrollToPosition === 1) {
				scrollTo('pip_nominee_container');
			} else if (scrollToPosition === 2) {
				scrollTo('pip_title_container');
			} else if (scrollToPosition === 3) {
				scrollTo('pip_summary_container');
			} else if (scrollToPosition === 4) {
				scrollTo('pip_time_frame_container');
			} else if (scrollToPosition === 5) {
				handleChange({}, 'panel2');
				scrollTo('pip_area_of_improvements_container');
			}

			setPIPFormDetails(updatedPipFormDetails);

			return isFormValidated;
		}
	};
	const handleSavePIPFormAPICall = async (status: any) => {
		try {
			setLoader(true);
			if (pipFormDetails) {
				let updatedPipFormDetails = pipFormDetails ? { ...pipFormDetails } : {};
				delete updatedPipFormDetails.nomineeError;
				delete updatedPipFormDetails.titleError;
				delete updatedPipFormDetails.summaryError;
				delete updatedPipFormDetails.timeFrameError;
				delete updatedPipFormDetails.areaOfImprovementsError;
				updatedPipFormDetails.performanceImprovementPlanStatusId = status || Enums.ONE;
				const requestPayload = { ...updatedPipFormDetails };
				console.log('handleSavePIPFormAPICall ===> ', requestPayload, status);
				const response: any = await dispatch(createPIPPlan(requestPayload));
				if (response && response?.data && response.data?.status === Enums.STATUS_SUCCESS) {
					const { messageList } = response?.data || {};
					const keys = messageList ? Object.keys(messageList) : [];
					const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
					enqueueSnackbar(
						messages ? messages : status === Enums.TWO ? 'Successfully saved in drafts.' : `Successfully saved.`,
						{
							variant: 'success',
							autoHideDuration: 3000,
						}
					);
					window.scrollTo(0, 0);
				} else {
					const { messageList } = response?.data || {};
					const keys = messageList ? Object.keys(messageList) : [];
					const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
					enqueueSnackbar(messages || `Error occurred while updating personal development plan.`, {
						variant: 'error',
						autoHideDuration: 3000,
					});
					setLoader(false);
				}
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
				setModalProps({
					open: true,
					event: null,
					type: 'ClearForm',
					message: t('clearAssessmentForm'),
				});
			} else {
				setPIPFormDetails(defaultPIPFormDetails);
			}
		} catch (error) {
			console.error(error);
		}
	};
	const handleCloseModal = (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			if (modalProps?.type === 'ClearForm') {
				setPIPFormDetails(defaultPIPFormDetails);
				setIsFormEdited(false);
			} else if (modalProps?.type === 'UnSaveChanges') {
				if (modalProps?.event) {
					setPIPFormDetails(defaultPIPFormDetails);
					setIsFormEdited(false);
					const { target } = modalProps.event;
					const clonedNativeEvent = document.createEvent('HTMLEvents');
					clonedNativeEvent.initEvent('click', true, false);
					target.dispatchEvent(clonedNativeEvent);
				}
			}
		}
		setModalProps({ open: false, event: null, message: '' });
	};

	// console.log('pipFormDetails ===>', pipFormDetails);

	return (
		<>
			{loader && <LinearLoader />}
			<Accordion
				className='pip-accordion-panel full-rectangular-card'
				square
				expanded={expanded === 'panel1'}
				onChange={(e: any) => handleChange(e, 'panel1')}
			>
				<AccordionSummary expandIcon={<RightArrowIcon />} aria-controls='panel1d-content' id='panel1d-header'>
					<Typography className='font-weight-normal' variant='h4'>
						{t('detailsText')}
						<i style={{ color: 'red' }}>*</i>
					</Typography>
				</AccordionSummary>
				<AccordionDetails>
					<PipDetails
						selectedDateRange={selectedDateRange}
						setSelectedDateRange={setSelectedDateRange}
						pipFormDetails={pipFormDetails}
						setPIPFormDetails={setPIPFormDetails}
						updatePipFormDetails={updatePipFormDetails}
						loader={loader}
						setLoader={setLoader}
					/>
				</AccordionDetails>
			</Accordion>
			<Accordion
				className='pip-accordion-panel full-rectangular-card'
				square
				expanded={expanded === 'panel2'}
				onChange={(e: any) => handleChange(e, 'panel2')}
			>
				<AccordionSummary expandIcon={<RightArrowIcon />} aria-controls='panel2d-content' id='panel2d-header'>
					<Typography className='font-weight-normal' variant='h4'>
						{t('areaOfImprovements')}
						<i style={{ color: 'red' }}>*</i>
					</Typography>
				</AccordionSummary>
				<AccordionDetails>
					<Box className='pip-improvements-area' id='pip_area_of_improvements_container'>
						<CkEditor
							placeholder={t('expectationsAndPlan')}
							showEmoticons={true}
							value={pipFormDetails?.areaOfImprovements || ''}
							handleEditorChange={(value: string) => {
								if (pipFormDetails?.areaOfImprovements !== value) {
									updatePipFormDetails('areaOfImprovements', value || '');
								}
							}}
						/>
						{pipFormDetails?.areaOfImprovementsError ? (
							<Typography className='error-field'>
								<ErrorIcon /> {pipFormDetails?.areaOfImprovementsError}
							</Typography>
						) : (
							<></>
						)}
					</Box>
				</AccordionDetails>
			</Accordion>
			<Accordion
				className='pip-accordion-panel full-rectangular-card'
				square
				expanded={expanded === 'panel3'}
				onChange={(e: any) => handleChange(e, 'panel3')}
			>
				<AccordionSummary expandIcon={<RightArrowIcon />} aria-controls='panel3d-content' id='panel3d-header'>
					<Typography className='font-weight-normal' variant='h4'>
						{t('tasksLabel')}
						<i style={{ color: 'red' }}>*</i>
					</Typography>
				</AccordionSummary>
				<AccordionDetails>
					<Box className='pip-tasks-area'>
						<>WIP</>
						{/* <PipTaskDetails
							t={t}
							loader={loader}
							setLoader={setLoader}
							pipFormDetails={pipFormDetails}
							setPIPFormDetails={setPIPFormDetails}
							updatePipFormDetails={updatePipFormDetails}
						/> */}
					</Box>
				</AccordionDetails>
			</Accordion>
			<Box className='pip-form-action'>
				<Box></Box>
				<Box>
					<OKRButton
						className={'btn-link'}
						id='pip_create_clear_form'
						text={t('Clear Form')}
						disabled={loader || !isFormEdited}
						handleClick={handleClearAssessmentForm}
					/>
					<OKRButton
						className={'btn-link'}
						id='pip_create_saveAsDraft_form'
						text={t('saveDraft')}
						disabled={loader}
						handleClick={handleSaveAsDraftPIPForm}
					/>
					<OKRButton
						className={'btn-primary'}
						id='pip_create_submit_form'
						text={t('Submit')}
						disabled={loader}
						handleClick={handleSubmitPIPForm}
					/>
				</Box>
			</Box>

			{modalProps?.open && (
				<AlertDialog
					message={modalProps?.message || ''}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</>
	);
};
