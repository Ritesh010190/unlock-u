import React, { Fragment, useEffect, useState } from 'react';
import { DurationCycleDetailProps } from './dataTypes';
import { GoalAttributes } from './GoalAttributes';
import { Enums } from '../../../config/enums';
import { getCurrentQuarterAndYear, formatDate, createUUID, getDifferenceBetweenDates } from '../../../config/utils';
import AlertDialog from '../../Common/Dialog';
import { CreateObjectiveDetail } from './CreateObjectiveDetail';
import moment from 'moment';
import { CreateKeyResult } from './KeyResult/CreateKeyResult';
import { CommonMessages } from './CommonMessages';

interface CurrentQuarterAndYearProps {
	year?: String | Number | null;
	quarterSymbol?: String | any;
}

export const CreateObjective: React.FC<any> = (props) => {
	const {
		showAddGoal,
		showAddGoalForm,
		durationCycleDetail,
		currentCycleEndDate,
		t,
		fetchOkr,
		goalDetail,
		setGoalDetail,
		setIsGoalCreated,
		saveAndEditObjectiveAndKr,
		formSubmit,
		isGoalCreated,
		keyDetailObject,
		goalDetailObject,
	} = props;

	const { year, quarterSymbol }: CurrentQuarterAndYearProps = getCurrentQuarterAndYear();

	const defaultGaolDateError = { error: '', helperText: '', type: '' };
	const defaultFormError = { error: '', helperText: '', type: '' };

	/** ========= state hooks start ============*/

	const [openCalender, setOpenCalender] = useState<Boolean>(false);
	const [openDrawer, setOpenDrawer] = useState<Boolean>(false);
	const [modalProps, setModalProps] = useState({ open: false, type: '', message: '', module: '', details: { id: '' } });
	const [objectiveDetail, setObjectiveDetail] = useState<any>({
		...goalDetailObject,
		myGoalsDetails: [{ ...keyDetailObject }],
	});
	const [goalAttrDateError, setGaolAttrDateError] = useState<any>(defaultGaolDateError);
	const [goalFormError, setGoalFormError] = useState<any>(defaultFormError);

	const [isSaveDisabled, setIsSaveDisabled] = useState<Boolean>(true);
	const [goalsAttribute, setGoalsAttribute] = useState<any>({});
	const [showKr, setShowKr] = useState<Boolean>(false);
	const [snackbarProps, setSnackbarProps] = useState<any>({});
	const [loader, setLoader] = useState<Boolean>(false);

	/** ======================================== */
	useEffect(() => {
		setShowKr(false);
		const { showAttributeDrawer, actionType, okr } = goalDetail || {};

		if (showAttributeDrawer && actionType === 'editGoal') {
			setGoalsAttribute(okr);
			setOpenDrawer(true);
		} else if (showAttributeDrawer && (actionType === 'editKr' || actionType === 'addNewKr')) {
			setObjectiveDetail(okr);
			setShowKr(true);
		}

		return () => {
			// setShowKr(false);
		};
	}, [goalDetail]);

	/**======= component logical functions =============*/
	/**
	 *
	 * @param date
	 * @param _name
	 */
	const handleDateChange = (date: any, _name: any) => {
		setOpenCalender(false);
		const updatedData = objectiveDetail.myGoalsDetails.map((item: any) => {
			const datesDifferenceInDays = moment(new Date(item.dueDate || new Date())).isAfter(
				new Date(formatDate(date) || new Date()),
				'days'
			);
			return {
				...item,
				isTyped: false,
				dueDate: datesDifferenceInDays ? formatDate(date) : item.dueDate,
			};
		});
		setObjectiveDetail({
			...objectiveDetail,
			endDate: formatDate(date),
			myGoalsDetails: [...updatedData],
		});
	};

	/**
	 *
	 * @param details
	 */
	const handleEndOfMonthDateSelection = (details: DurationCycleDetailProps) => {
		setOpenCalender(false);
		const updatedData = objectiveDetail.myGoalsDetails.map((item: any) => {
			const datesDifferenceInDays = moment(new Date(item.dueDate || new Date())).isAfter(
				new Date(formatDate(details.endOfMonthDate) || new Date()),
				'days'
			);
			return {
				...item,
				dueDate: datesDifferenceInDays ? formatDate(details.endOfMonthDate) : item.dueDate,
			};
		});
		setObjectiveDetail({
			...objectiveDetail,
			endDate: formatDate(details.endOfMonthDate),
			myGoalsDetails: [...updatedData],
		});
	};

	/**
	 *
	 * @param open
	 */
	const handleKeyboardButtonClick = (open: Boolean) => {
		setOpenCalender(open);
	};

	/**
	 *
	 * @param event
	 */
	const handleObjectiveNameChange = (event: any) => {
		event.persist();
		const { value } = event.target;
		const { myGoalsDetails } = objectiveDetail;
		setGoalFormError(defaultFormError);
		const updatedData =
			myGoalsDetails && myGoalsDetails.length > 0
				? myGoalsDetails?.map((item: any) => {
						return {
							...item,
						};
				  })
				: [];
		setObjectiveDetail({ ...objectiveDetail, myGoalsDetails: [...updatedData], objectiveName: value });
	};

	/**
	 *
	 * @param krIndex
	 * @param formData
	 */
	const addNewKR = (formData: any) => {
		const length = objectiveDetail.myGoalsDetails.length;
		const index = formData ? objectiveDetail.myGoalsDetails.findIndex((data: any) => data.id === formData.id) : -1;
		if (index + Enums.ONE === length) {
			const updatedGoalDetail = [
				...objectiveDetail.myGoalsDetails,
				{
					...keyDetailObject,
					id: createUUID(),
					dueDate: objectiveDetail.endDate,
					startDate: objectiveDetail.startDate,
				},
			];
			setObjectiveDetail({
				...objectiveDetail,
				myGoalsDetails: [...updatedGoalDetail],
			});
		}
	};

	const resetKeyAttributeById = (item: any) => {
		const { myGoalsDetails, startDate, endDate } = objectiveDetail;
		const updatedDetail = myGoalsDetails.map((element: any) => {
			if (element.id === item.id) {
				element.startDate = startDate;
				element.dueDate = endDate;
				element.startValue = 0;
				element.targetValue = 0;
				element.metricId = 0;
				element.currencyId = 0;
			}
			return element;
		});

		setObjectiveDetail({ ...objectiveDetail, myGoalsDetails: updatedDetail });
	};

	const updateFormDetail = (item: any, key: any, value: any, isKeyData: Boolean, keyAttribute: any) => {
		const { myGoalsDetails } = objectiveDetail;
		let updatedDetail = [];
		if (isKeyData) {
			updatedDetail = myGoalsDetails.map((element: any) => {
				if (element.id === item.id) {
					element.startDate = keyAttribute.startDate ? keyAttribute.startDate : element.startDate;
					element.dueDate = keyAttribute.dueDate ? keyAttribute.dueDate : element.dueDate;
					element.startValue = keyAttribute.startValue ? keyAttribute.startValue : element.startValue;
					element.targetValue = keyAttribute.targetValue ? keyAttribute.targetValue : element.targetValue;
					element.metricId = keyAttribute.metricId ? keyAttribute.metricId : element.metricId;
					element.currencyId = keyAttribute.currencyId ? keyAttribute.currencyId : element.currencyId;
					element.showCurrentTarget = keyAttribute.showCurrentTarget
						? keyAttribute.showCurrentTarget
						: element.showCurrentTarget;
					element.metricName = keyAttribute.metricName ? keyAttribute.metricName : element.metricName;
					element.contributors = keyAttribute.contributors ? keyAttribute.contributors : element.contributors;
					element.keyNotes = keyAttribute.keyNotes ? keyAttribute.keyNotes : element.keyNotes;
					element.keyDescription = keyAttribute.keyDescription ? keyAttribute.keyDescription : element.keyDescription;
				}
				return element;
			});
		} else {
			updatedDetail = myGoalsDetails.map((element: any) => {
				if (element.id === item.id) {
					element[key] = value;
				}
				return element;
			});
		}

		setObjectiveDetail({ ...objectiveDetail, isTyped: false, myGoalsDetails: updatedDetail });
	};

	const handleDrawerOpen = (_event: any) => {
		setShowKr(false);
		setOpenDrawer(true);
	};

	const isGoalAttributeUpdated = () => {
		return objectiveDetail &&
			!isSaveDisabled &&
			((goalsAttribute.objectiveDescription &&
				objectiveDetail.objectiveDescription !== goalsAttribute.objectiveDescription) ||
				objectiveDetail.objectiveName !== goalsAttribute.objectiveName ||
				objectiveDetail.isPrivate !== goalsAttribute?.isPrivate ||
				(goalsAttribute.startDate && !getDifferenceBetweenDates(objectiveDetail.startDate, goalsAttribute.startDate)) ||
				(goalsAttribute.endDate && !getDifferenceBetweenDates(goalsAttribute.endDate, objectiveDetail.endDate)))
			? false
			: isSaveDisabled
			? true
			: true;
	};

	const validGoalAttributeForm = (formData: any) => {
		if (!formData.objectiveName) {
			setGaolAttrDateError({
				error: t('objectiveNameError'),
				helperText: t('objectiveNameError'),
				type: 'objectiveName',
			});
			return false;
		} else if (formData.objectiveName?.trim() === '') {
			setGaolAttrDateError({
				error: t('objectiveNameError'),
				helperText: t('objectiveNameError'),
				type: 'objectiveName',
			});
			return false;
		}
		return true;
	};
	/** handle close objective drawer */
	const handleDrawerClose = async (event: any, type: String) => {
		setShowKr(false);
		setGaolAttrDateError(defaultGaolDateError);
		if (type === 'save') {
			setSnackbarProps({});
			const datesDifferenceInDays = moment(
				new Date(goalsAttribute.startDate ? goalsAttribute.startDate : objectiveDetail.startDate || new Date())
			).isAfter(
				new Date(goalsAttribute.endDate ? goalsAttribute.endDate : objectiveDetail.endDate || new Date()),
				'days'
			);
			if (Boolean(datesDifferenceInDays)) {
				setGaolAttrDateError({
					error: t('startDateDueDateError'),
					helperText: t('startDateDueDateError'),
					type: 'dueDate',
				});
			} else {
				if (goalDetail && goalDetail.showAttributeDrawer && goalDetail.actionType === 'editGoal') {
					if (validGoalAttributeForm(goalsAttribute)) {
						setLoader(true);
						const data = { ...goalsAttribute };
						const response = await props.updateGoalAttributes(data);
						if (response && response.data && response.data.status === 200) {
							setSnackbarProps({ show: true, message: response?.data?.messageList?.Result, variant: 'success' });
							setLoader(false);
							setIsSaveDisabled(true);
							setGaolAttrDateError(defaultGaolDateError);
							setOpenDrawer(false);
							setGoalsAttribute({});
							setGoalDetail({});
							fetchOkr();
						}
					}
				} else {
					if (validGoalAttributeForm(goalsAttribute)) {
						if (goalsAttribute.teamOkrRequests?.length > 0) {
							objectiveDetail.goalTypeId = 1;
						}
						setObjectiveDetail({
							...objectiveDetail,
							objectiveName: goalsAttribute.objectiveName
								? goalsAttribute.objectiveName
								: objectiveDetail.objectiveName,
							isPrivate:
								goalsAttribute.isPrivate === false
									? goalsAttribute.isPrivate
									: objectiveDetail.isPrivate
									? objectiveDetail.isPrivate
									: goalsAttribute.isPrivate,
							objectiveDescription: goalsAttribute.objectiveDescription
								? goalsAttribute.objectiveDescription
								: objectiveDetail.objectiveDescription,
							startDate: goalsAttribute.startDate ? goalsAttribute.startDate : objectiveDetail.startDate,
							endDate: goalsAttribute.endDate ? goalsAttribute.endDate : objectiveDetail.endDate,
							myGoalsDetails: goalsAttribute.myGoalsDetails
								? goalsAttribute.myGoalsDetails
								: objectiveDetail.myGoalsDetails,
								teamOkrRequests: goalsAttribute.teamOkrRequests ? goalsAttribute.teamOkrRequests : objectiveDetail.teamOkrRequests
						});
						setIsSaveDisabled(true);
						setGaolAttrDateError(defaultGaolDateError);
						setOpenDrawer(false);
						setGoalsAttribute({});
					}
				}
			}
		} else if (type === 'close') {
			setShowKr(false);
			setGoalDetail({});
			if (!isGoalAttributeUpdated()) {
				setModalProps({
					open: true,
					type: 'GoalAttr',
					message: t('unSavedItemAlert'),
					module: 'user',
					details: { id: '' },
				});
			} else {
				setGoalsAttribute({});
				setOpenDrawer(false);
			}
		}
	};

	/** handle close create goal drawer */
	const handleCloseCreateGoal = (_event: any) => {
		if (goalDetailObject.objectiveName !== objectiveDetail.objectiveName) {
			setModalProps({
				open: true,
				type: 'Goal',
				message: t('unSavedItemAlert'),
				module: 'createMyGoal',
				details: { id: '' },
			});
		} else {
			showAddGoalForm(false);
			Boolean(isGoalCreated) && fetchOkr(true);
			setIsGoalCreated(false);
		}
	};

	/** handle close drawer by confirmation popup */
	const handleCloseModal = async (event: any, type: Number) => {
		event.preventDefault();
		if (type === 1) {
			if (modalProps.type === 'GoalAttr') {
				setIsSaveDisabled(true);
				setOpenDrawer(false);
				setGoalsAttribute({});
			} else if (modalProps.type === 'Goal') {
				/*setObjectiveDetail({
					...goalDetailObject,
					myGoalsDetails: [{ ...keyDetailObject }],
				});
				showAddGoalForm(false);
				Boolean(isGoalCreated) && fetchDashboardList();
				setIsGoalCreated(false);*/
				handleSaveObjective(event, 3); // Save as Draft
			} else if (modalProps.type === 'DeleteKR') {
				const { myGoalsDetails } = objectiveDetail;
				const updatedKeyResultDetails = myGoalsDetails.filter((ele: any) => ele.id !== modalProps.details.id);
				setObjectiveDetail({ ...objectiveDetail, myGoalsDetails: updatedKeyResultDetails });
			}
		} else if (type === 2) {
			if (modalProps.type === 'Goal') {
				setObjectiveDetail({
					...goalDetailObject,
					myGoalsDetails: [{ ...keyDetailObject }],
				});
				showAddGoalForm(false);
				Boolean(isGoalCreated) && fetchOkr(true);
				setIsGoalCreated(false);
			}
		}
		setModalProps({ open: false, type: '', message: '', module: '', details: { id: '' } });
	};

	/** delete Key Result */
	const deleteAddedKR = (_event: any, item: any) => {
		if (item?.keyDescription) {
			setModalProps({
				open: true,
				type: 'DeleteKR',
				message: t('unSavedItemAlert'),
				module: 'user',
				details: item,
			});
		} else {
			const { myGoalsDetails } = objectiveDetail;
			const updatedKeyResultDetails = myGoalsDetails.filter((ele: any) => ele.id !== item.id);
			setObjectiveDetail({ ...objectiveDetail, myGoalsDetails: updatedKeyResultDetails });
		}
	};

	const validateAddContributorForm = (formData: any, type: Number) => {
		setSnackbarProps({});
		if (!formData.objectiveName) {
			setSnackbarProps({ show: true, message: t('objectiveNameError'), variant: 'error' });
			return false;
		} else if (formData.objectiveName.trim() === '') {
			setSnackbarProps({ show: true, message: t('objectiveNameError'), variant: 'error' });
			return false;
		}
		if (type === 1 || type === 2) {
			if (formData?.myGoalsDetails && formData?.myGoalsDetails?.length) {
				const data = formData.myGoalsDetails.filter(
					(item: any) => item.keyDescription && item.keyDescription.trim() !== ''
				);
				if (data && data.length === 0) {
					setSnackbarProps({ show: true, message: t('keyResultError'), variant: 'error' });
					return false;
				}
			}
		}
		return true;
	};
	/**
	 * it is to handle save objective
	 * @param type <Number> will be 1 for save and exit and 2 for save and add another
	 */
	const handleSaveObjective = async (event: any, type: Number) => {
		/** type = 1 === save and Add Another
		 *  type = 2 === Save & Exit
		 *  type = 3 === Save as Draft
		 *  type = 4 === Auto Save
		 */

		if (validateAddContributorForm(objectiveDetail, type)) {
			setSnackbarProps({});
			setGoalFormError(defaultFormError);
			const response = await saveAndEditObjectiveAndKr(objectiveDetail, type, true);
			if (response === 'success') {
				setShowKr(false);
				setObjectiveDetail({
					...goalDetailObject,
					myGoalsDetails: [{ ...keyDetailObject }],
				});
			}
		}
	};
	/** render component elements */
	return (
		<Fragment>
			{snackbarProps.show && <CommonMessages snackbarProps={snackbarProps} setSnackbarProps={setSnackbarProps} />}
			<CreateObjectiveDetail
				t={t}
				addNewKR={addNewKR}
				deleteAddedKR={deleteAddedKR}
				updateFormDetail={updateFormDetail}
				resetKeyAttributeById={resetKeyAttributeById}
				openCalender={openCalender}
				handleSaveObjective={handleSaveObjective}
				showAddGoal={showAddGoal}
				durationCycleDetail={durationCycleDetail}
				handleKeyboardButtonClick={handleKeyboardButtonClick}
				quarterSymbol={quarterSymbol}
				handleDrawerOpen={handleDrawerOpen}
				handleEndOfMonthDateSelection={handleEndOfMonthDateSelection}
				handleCloseCreateGoal={handleCloseCreateGoal}
				objectiveDetail={objectiveDetail}
				handleObjectiveNameChange={handleObjectiveNameChange}
				handleDateChange={handleDateChange}
				currentCycleEndDate={currentCycleEndDate}
				formSubmit={formSubmit}
				year={year}
				goalFormError={goalFormError}
				setShowKr={setShowKr}
				{...props}
			/>
			{openDrawer && (
				<GoalAttributes
					durationCycleDetail={durationCycleDetail}
					currentCycleEndDate={currentCycleEndDate}
					open={openDrawer}
					handleDrawerClose={handleDrawerClose}
					objectiveDetail={objectiveDetail}
					t={t}
					{...props}
					isGoalAttributeUpdated={isGoalAttributeUpdated}
					goalAttrDateError={goalAttrDateError}
					setIsSaveDisabled={setIsSaveDisabled}
					setGoalsAttribute={setGoalsAttribute}
					goalsAttribute={goalsAttribute}
					setGaolAttrDateError={setGaolAttrDateError}
					loader={loader}
				/>
			)}
			{showKr && (
				<CreateKeyResult
					currentCycleEndDate={currentCycleEndDate}
					objectiveEndDate={objectiveDetail.endDate || new Date()}
					objectiveStartDate={objectiveDetail.startDate || new Date()}
					objectiveDetail={objectiveDetail}
					durationCycleDetail={durationCycleDetail}
					defaultTypeChar={Enums.DEFAULT_TYPE_CHAR}
					t={t}
					addNewKR={addNewKR}
					updateFormDetail={updateFormDetail}
					resetKeyAttributeById={resetKeyAttributeById}
					keyData={goalDetail.kr}
					deleteAddedKR={deleteAddedKR}
					goalDetail={goalDetail}
					setSnackbarProps={setSnackbarProps}
					setGoalDetail={setGoalDetail}
					setShowKr={setShowKr}
					{...props}
				/>
			)}
			{modalProps.open && (
				<AlertDialog
					module={modalProps.module ? modalProps.module : 'user'}
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Fragment>
	);
};
