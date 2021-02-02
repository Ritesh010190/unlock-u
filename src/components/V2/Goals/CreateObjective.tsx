import React, { Fragment, useState } from 'react';
import { Box, Button, Collapse, TextField, Typography } from '@material-ui/core';
import { CancelIcon } from '../../../config/svg/Action';
import { AddNotesIcon, SettingsIcon } from '../../../config/svg/MyGoalSvg';
import DatePicker from '../../Common/DatePicker';
import { DurationCycleDetailProps } from './dataTypes';
import { CreateKeyResult } from './KeyResult/CreateKeyResult';
import { GoalAttributes } from './GoalAttributes';
import { OKRButton } from '../../Common/OKRButton';
import { getCurrentQuarterAndYear, formatDate, createUUID, getUserDetails } from '../../../config/utils';
import { Enums } from '../../../config/enums';
import AlertDialog from '../../Common/Dialog';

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
		currentCycleId,
		addUpdateObjective,
		okrMasterData,
		t,
	} = props;
	const defaultTypeChar = 3;
	const { year, quarterSymbol }: CurrentQuarterAndYearProps = getCurrentQuarterAndYear();
	const { employeeId }: any = getUserDetails();
	/** state hooks start */
	const [openCalender, setOpenCalender] = useState<Boolean>(false);
	const [openDrawer, setOpenDrawer] = useState<Boolean>(false);
	const [isDeleted, setIsDeleted] = useState<Boolean>(false);
	const [modalProps, setModalProps] = useState({ open: false, type: '', message: '', module: '' });
	const contributorObject = {
		employeeId: 0,
		assignmentTypeId: 0,
		keyResult: '',
		score: 0,
		startDate: null,
		dueDate: null,
		currentValue: 0,
		targetValue: 0,
		message: '',
	};
	const keyDetailObject = {
		id: createUUID(),
		goalKeyId: 0,
		keyDescription: '',
		score: 0,
		startDate: formatDate(new Date()),
		dueDate: formatDate(currentCycleEndDate),
		importedType: 0,
		importedId: 0,
		progress: 0,
		source: 0,
		contributors: [],
		metricId: 0,
		currencyId: 0,
		currentValue: 0,
		targetValue: 0,
		assignmentTypeId: 0,
	};
	const goalDetailObject = {
		goalObjectiveId: 0,
		employeeId,
		year,
		isPrivate: false,
		objectiveName: '',
		objectiveDescription: '',
		objectiveCycleId: currentCycleId,
		startDate: formatDate(new Date()),
		endDate: formatDate(currentCycleEndDate),
		progress: 0,
		source: 0,
		sequence: 0,
		goalStatusId: 0,
		goalTypeId: 0,
		myGoalsDetails: [],
	};

	const [objectiveDetail, setObjectiveDetail] = useState<any>({
		...goalDetailObject,
		myGoalsDetails: [{ ...keyDetailObject }],
	});

	/** effect hooks */

	/** component logical functions */

	/**
	 *
	 * @param date
	 * @param _name
	 */
	const handleDateChange = (date: any, _name: any) => {
		setOpenCalender(false);
		setObjectiveDetail({ ...objectiveDetail, endDate: formatDate(date) });
	};

	/**
	 *
	 * @param details
	 */
	const handleEndOfMonthDateSelection = (details: DurationCycleDetailProps) => {
		setOpenCalender(false);
		setObjectiveDetail({ ...objectiveDetail, endDate: formatDate(details.endOfMonthDate) });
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
		const { value } = event.target;
		setObjectiveDetail({ ...objectiveDetail, objectiveName: value });
	};

	/**
	 *
	 * @param krIndex
	 * @param formData
	 */
	const addNewKR = (formData: any) => {
		const { myGoalsDetails } = objectiveDetail;
		setObjectiveDetail({
			...objectiveDetail,
			myGoalsDetails: [...myGoalsDetails, { ...keyDetailObject, id: createUUID() }],
		});
	};

	const updateFormDetail = (item: any, key: any, value: any) => {
		const { myGoalsDetails } = objectiveDetail;
		const updatedDetail = myGoalsDetails.map((element: any) => {
			if (element.id === item.id) {
				element[key] = value;
			}
			return element;
		});

		setObjectiveDetail({ ...objectiveDetail, myGoalsDetails: updatedDetail });
	};

	const handleDrawerOpen = (_event: any) => {
		setOpenDrawer(true);
	};

	const isGoalAttributeUpdated = () => {
		return objectiveDetail &&
			(objectiveDetail.objectiveDescription ||
				objectiveDetail.isPrivate ||
				formatDate(objectiveDetail.startDate) !== formatDate(new Date()) ||
				formatDate(objectiveDetail.endDate) !== formatDate(currentCycleEndDate) ||
				objectiveDetail.goalTypeId)
			? false
			: true;
	};

	const handleDrawerClose = (event: any, type: String) => {
		if (type === 'save') {
			setOpenDrawer(false);
		} else if (type === 'close') {
			!isGoalAttributeUpdated()
				? setModalProps({ open: true, type: 'GoalAttr', message: t('unSavedItemAlert'), module: 'user' })
				: setOpenDrawer(false);
		}
	};

	const handleCloseCreateGoal = (_event: any) => {
		if (goalDetailObject.objectiveName !== objectiveDetail.objectiveName) {
			setModalProps({ open: true, type: 'Goal', message: t('unSavedItemAlert'), module: 'user' });
		} else {
			showAddGoalForm(false);
		}
	};

	const handleCloseModal = (event: any, type: Number) => {
		event.preventDefault();
		if (type === 1) {
			if (modalProps.type === 'GoalAttr') {
				setObjectiveDetail({
					...objectiveDetail,
					isPrivate: goalDetailObject.isPrivate,
					objectiveDescription: goalDetailObject.objectiveDescription,
					startDate: goalDetailObject.startDate,
					endDate: goalDetailObject.endDate,
					goalTypeId: goalDetailObject.goalTypeId,
				});
				setOpenDrawer(false);
			} else if (modalProps.type === 'Goal') {
				setObjectiveDetail({
					...goalDetailObject,
					myGoalsDetails: [{ ...keyDetailObject }],
				});
				showAddGoalForm(false);
			}
		}
		setModalProps({ open: false, type: '', message: '', module: '' });
	};

	/** delete Key Result */
	const deleteAddedKR = (_event: any, item: any) => {
		const { myGoalsDetails } = objectiveDetail;
		const updatedKeyResultDetails = myGoalsDetails.filter((ele: any) => ele.id !== item.id);
		setObjectiveDetail({ ...objectiveDetail, myGoalsDetails: updatedKeyResultDetails });
	};

	/**
	 * it is to handle save objective
	 * @param type <Number> will be 1 for save and exit and 2 for save and add another
	 */
	const handleSaveObjective = async (event: any, type: Number) => {
		const { myGoalsDetails } = objectiveDetail;
		const { metricMasters } = okrMasterData;
		const noUnit = metricMasters?.find((item: any) => item.name === (Enums.NO_UNITS || Enums.PERCENTAGE));

		const updatedGoalDetail = myGoalsDetails.map((item: any) => {
			if (item.metricId === 0) {
				item.metricId = noUnit?.metricId;
			}
			return item;
		});

		try {
			const response = await addUpdateObjective({ ...objectiveDetail, myGoalsDetails: updatedGoalDetail }, true);
			if (response && response.data.status === 200) {
				if (type === Enums.TWO) {
					showAddGoalForm(false);
				}
			} else {
				console.log(response);
			}
			setObjectiveDetail({
				...goalDetailObject,
				myGoalsDetails: [{ ...keyDetailObject }],
			});
		} catch (e) {
			console.log(e);
		}
	};

	/** render component elements */
	return (
		<Fragment>
			<Collapse in={showAddGoal}>
				<Box className='create-okr-card'>
					<Button className='cancel-btn' onClick={handleCloseCreateGoal}>
						<CancelIcon />
					</Button>
					<Box className='create-obj'>
						<Box className='obj-field' display='flex' justifyContent='space-between'>
							<TextField
								className='add-objective'
								value={objectiveDetail?.objectiveName}
								onChange={handleObjectiveNameChange}
								multiline
								rows={2}
								placeholder={t('TypeObjectiveName')}
								InputProps={{ 'aria-label': 'Add Objective', disableUnderline: true }}
							/>
							{Boolean(objectiveDetail) && objectiveDetail?.objectiveName.length >= defaultTypeChar ? (
								<Box className='obj-field-right'>
									<Box className='due-date'>
										<Box className='calender-date'>
											<DatePicker
												value={objectiveDetail.endDate}
												handleDateChange={handleDateChange}
												name={''}
												showLabel={false}
												minDate={new Date()}
												maxDate={currentCycleEndDate}
												error={''}
												helperText={''}
												format='MMM d'
												open={openCalender}
												handleKeyboardButtonClick={handleKeyboardButtonClick}
												disableToolbar={false}
												durationCycleDetail={durationCycleDetail}
												handleEndOfMonthDateSelection={handleEndOfMonthDateSelection}
											/>
										</Box>
										<Typography variant='body2'>{`Cycle ${quarterSymbol}, ${year}`}</Typography>
									</Box>
								</Box>
							) : (
								<></>
							)}
						</Box>
						{Boolean(objectiveDetail) && objectiveDetail?.objectiveName.length >= defaultTypeChar ? (
							<Box className='obj-field-actions'>
								<Button className='settings-btn' onClick={handleDrawerOpen}>
									<SettingsIcon />
								</Button>
								<Button className='add-notes-btn'>
									<AddNotesIcon />
								</Button>
							</Box>
						) : (
							<></>
						)}
					</Box>
					{Boolean(objectiveDetail?.myGoalsDetails) && objectiveDetail?.myGoalsDetails.length ? (
						objectiveDetail.myGoalsDetails.map((item: Number) => (
							<CreateKeyResult
								currentCycleEndDate={currentCycleEndDate}
								durationCycleDetail={durationCycleDetail}
								defaultTypeChar={defaultTypeChar}
								t={t}
								addNewKR={addNewKR}
								updateFormDetail={updateFormDetail}
								keyData={item}
								deleteAddedKR={deleteAddedKR}
								isDeleted={isDeleted}
								setIsDeleted={setIsDeleted}
								formData={objectiveDetail.myGoalsDetails.find((krData: any) => krData.index === item)}
								{...props}
							/>
						))
					) : (
						<></>
					)}
					{Boolean(objectiveDetail) && objectiveDetail?.objectiveName.length >= defaultTypeChar ? (
						<Box className='create-okr-actions' display='flex' justifyContent='flex-end'>
							<OKRButton
								className='button-blue-filled'
								text={t('AddAnotherGoal')}
								handleClick={(event: any) => handleSaveObjective(event, 1)}
							/>
							<OKRButton
								className='button-blue-border'
								text={t('saveAndExitBtn')}
								handleClick={(event: any) => handleSaveObjective(event, 2)}
							/>
						</Box>
					) : (
						<></>
					)}
				</Box>
			</Collapse>
			{openDrawer && (
				<GoalAttributes
					durationCycleDetail={durationCycleDetail}
					currentCycleEndDate={currentCycleEndDate}
					open={openDrawer}
					handleDrawerClose={handleDrawerClose}
					objectiveDetail={objectiveDetail}
					setObjectiveDetail={setObjectiveDetail}
					t={t}
					{...props}
					isGoalAttributeUpdated={isGoalAttributeUpdated}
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
