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

interface CurrentQuarterAndYearProps {
	year?: String | Number | null;
	quarterSymbol?: String | any;
}

export const CreateObjective: React.FC<any> = (props) => {
	const { showAddGoal, showAddGoalForm, durationCycleDetail, currentCycleEndDate, currentCycleId, t } = props;
	const defaultTypeChar = 3;
	const { year, quarterSymbol }: CurrentQuarterAndYearProps = getCurrentQuarterAndYear();
	const { employeeId }: any = getUserDetails();
	/** state hooks start */
	const [openCalender, setOpenCalender] = useState<Boolean>(false);
	const [krList, setKRList] = useState<Number[]>([0]);
	const [openDrawer, setOpenDrawer] = useState<Boolean>(false);
	const [isDeleted, setIsDeleted] = useState<Boolean>(false);
	const [myGoalsDetails, setMyGoalsDetails] = useState<any>([]);
	const [contributorDetail, setContributorDetail] = useState<any>({
		employeeId: 0,
		assignmentTypeId: 0,
		keyResult: '',
		score: 0,
		startDate: null,
		dueDate: null,
		currentValue: 0,
		targetValue: 0,
		message: '',
	});
	const keyDetailObject = {
		id: createUUID(),
		goalKeyId: 0,
		keyDescription: '',
		score: 0,
		startDate: null,
		dueDate: null,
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
	const [keyDetail, setKeyDetail] = useState<any>({ ...keyDetailObject });
	const [objectiveDetail, setObjectiveDetail] = useState<any>({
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
		setMyGoalsDetails([...myGoalsDetails, { ...keyDetailObject, id: createUUID() }]);
		//setObjectiveDetail({ ...objectiveDetail, myGoalsDetails: myGoalsDetails });
	};

	const updateFormDetail = (krIndex: any, formData: any) => {
		setIsDeleted(false);
		const dataIndex = myGoalsDetails.findIndex((item: any) => item.index === krIndex);
		dataIndex >= 0 && myGoalsDetails.splice(dataIndex, 1);
		setMyGoalsDetails([...myGoalsDetails, formData]);
	};

	const handleDrawerOpen = (_event: any) => {
		setOpenDrawer(true);
	};

	const handleDrawerClose = (_event: any) => {
		setOpenDrawer(false);
	};

	const deleteAddedKR = (_event: any, krIndex: any) => {
		setIsDeleted(true);
		const newKRList = krList;
		const krListIndex = newKRList.findIndex((item: any) => item === krIndex);
		krListIndex >= 0 && newKRList.splice(krListIndex, 1);
		setKRList([...newKRList]);

		const updatedKeyResultDetails = myGoalsDetails;
		const dataIndex = updatedKeyResultDetails.findIndex((item: any) => item.index === krIndex);
		dataIndex >= 0 && updatedKeyResultDetails.splice(dataIndex, 1);
		setMyGoalsDetails([...updatedKeyResultDetails]);
	};

	/**
	 * it is to handle save objective
	 * @param type <number> will be 1 for save and exit and 2 for save and add another
	 */
	const handleSaveObjective = (event: any, type: Number) => {
		if (type === Enums.ONE) {
			console.log(objectiveDetail);
		} else {
			console.log(objectiveDetail);
		}
	};

	/** render component elements */
	return (
		<Fragment>
			<Collapse in={showAddGoal}>
				<Box className='create-okr-card'>
					<Button className='cancel-btn' onClick={() => showAddGoalForm(false)}>
						<CancelIcon />
					</Button>
					<Box className='create-obj'>
						<Box className='obj-field' display='flex' justifyContent='space-between'>
							<TextField
								className='add-objective'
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
					{Boolean(krList) && krList.length ? (
						krList.map((item: Number) => (
							<CreateKeyResult
								currentCycleEndDate={currentCycleEndDate}
								durationCycleDetail={durationCycleDetail}
								defaultTypeChar={defaultTypeChar}
								t={t}
								keyDetail={keyDetail}
								setKeyDetail={setKeyDetail}
								addNewKR={addNewKR}
								updateFormDetail={updateFormDetail}
								item={item}
								deleteAddedKR={deleteAddedKR}
								isDeleted={isDeleted}
								setIsDeleted={setIsDeleted}
								formData={myGoalsDetails.find((krData: any) => krData.index === item)}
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
					t={t}
					{...props}
				/>
			)}
		</Fragment>
	);
};
