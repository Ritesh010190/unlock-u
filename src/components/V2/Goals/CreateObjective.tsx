import React, { Fragment, useEffect, useState } from 'react';
import { Box, Button, Collapse, TextField, Typography } from '@material-ui/core';
import { CancelIcon } from '../../../config/svg/Action';
import { AddNotesIcon, SettingsIcon } from '../../../config/svg/MyGoalSvg';
import DatePicker from '../../Common/DatePicker';
import { DurationCycleDetailProps } from './dataTypes';
import { CreateKeyResult } from './KeyResult/CreateKeyResult';
import { GoalAttributes } from './GoalAttributes';
import { OKRButton } from '../../Common/OKRButton';
import { getCurrentQuarterAndYear } from '../../../config/utils';

interface CurrentQuarterAndYearProps {
	year?: String | Number | null;
	quarterSymbol?: String | any;
}

export const CreateObjective: React.FC<any> = (props) => {
	const { showAddGoal, showAddGoalForm, durationCycleDetail, currentCycleEndDate, t } = props;
	const defaultTypeChar = 3;
	const { year, quarterSymbol }: CurrentQuarterAndYearProps = getCurrentQuarterAndYear();

	/** state hooks start */
	const [date, setDate] = useState<Date | null>(new Date());
	const [openCalender, setOpenCalender] = useState<Boolean>(false);
	const [krList, setKRList] = useState<Number[]>([0]);
	const [openDrawer, setOpenDrawer] = useState<Boolean>(false);
	const [keyResultDetails, setKeyResultDetails] = useState<any>([]);
	const [objectiveDetail, setObjectiveDetail] = useState<any>({
		goalObjectiveId: 0,
		employeeId: 0,
		year,
		isPrivate: true,
		objectiveName: '',
		objectiveDescription: '',
		objectiveCycleId: 0,
		startDate: null,
		endDate: null,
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
		setDate(date);
	};

	/**
	 *
	 * @param details
	 */
	const handleEndOfMonthDateSelection = (details: DurationCycleDetailProps) => {
		setDate(new Date(details.endOfMonthDate));
		setOpenCalender(false);
	};

	/**
	 *
	 * @param _event
	 */
	const handleKeyboardButtonClick = (_event: any) => {
		setOpenCalender(true);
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
	const addNewKR = (krIndex: any, formData: any) => {
		const newList: any = new Set([...krList, krIndex + 1]);
		setKRList([...newList]);
		const dataIndex = keyResultDetails.findIndex((item: any) => item.index === krIndex);
		dataIndex >= 0 && keyResultDetails.splice(dataIndex, 1);
		setKeyResultDetails([...keyResultDetails, formData]);
		setObjectiveDetail({ ...objectiveDetail, myGoalsDetails: keyResultDetails });
	};

	/**
	 *
	 * @param event
	 */
	const handleDrawerOpen = (event: any) => {
		setOpenDrawer(true);
	};

	/**
	 *
	 * @param event
	 */
	const handleDrawerClose = (event: any) => {
		setOpenDrawer(false);
	};

	/**
	 *
	 * @param event
	 * @param item
	 */
	const deleteAddedKR = (event: any, item: any) => {
		let newKRList = krList;
		const deletedItem = newKRList.indexOf(item) > -1 ? newKRList.splice(krList.indexOf(item), 1) : newKRList[0];
		deletedItem >= 0 && setKRList([...newKRList]);
	};

	/**
	 * it is to handle save objective
	 * @param type <number> will be 1 for save and exit and 2 for save and add another
	 */
	const handleSaveObjective = (event: any, type: Number) => {};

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
							{Boolean(objectiveName) && objectiveName.length >= defaultTypeChar ? (
								<Box className='obj-field-right'>
									<Box className='due-date'>
										<Box className='calender-date'>
											<DatePicker
												value={date}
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
						{Boolean(objectiveName) && objectiveName.length >= defaultTypeChar ? (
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
								addNewKR={addNewKR}
								item={item}
								deleteAddedKR={deleteAddedKR}
								defaultTypeChar={defaultTypeChar}
								t={t}
							/>
						))
					) : (
						<></>
					)}
					{Boolean(objectiveName) && objectiveName.length >= defaultTypeChar ? (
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
			{openDrawer && <GoalAttributes open={openDrawer} handleDrawerClose={handleDrawerClose} t={t} {...props} />}
		</Fragment>
	);
};
