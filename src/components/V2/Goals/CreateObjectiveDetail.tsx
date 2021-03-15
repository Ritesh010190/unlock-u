import React from 'react';
import { Box, Collapse, TextField, Typography } from '@material-ui/core';
import { CancelIcon } from '../../../config/svg/Action';
import { Enums } from '../../../config/enums';
import DatePicker from '../../Common/DatePicker';
import { SaveAsDraft, SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { CreateKeyResult } from './KeyResult/CreateKeyResult';
import { OKRButton } from '../../Common/OKRButton';

export const CreateObjectiveDetail: React.FC<any> = (props) => {
	const {
		t,
		addNewKR,
		deleteAddedKR,
		updateFormDetail,
		openCalender,
		handleSaveObjective,
		showAddGoal,
		durationCycleDetail,
		handleKeyboardButtonClick,
		quarterSymbol,
		handleDrawerOpen,
		handleEndOfMonthDateSelection,
		handleCloseCreateGoal,
		objectiveDetail,
		handleObjectiveNameChange,
		handleDateChange,
		currentCycleEndDate,
		year,
		resetKeyAttributeById,
		formSubmit,
		goalFormError,
		setShowKr,
		autoSaveData,
		isAutoSaving,
	} = props;

	const isDisabled = () => {
		return Boolean(objectiveDetail) &&
			objectiveDetail?.objectiveName.length >= Enums.DEFAULT_TYPE_CHAR &&
			Boolean(objectiveDetail.myGoalsDetails) &&
			objectiveDetail.myGoalsDetails.length &&
			objectiveDetail.myGoalsDetails.find((item: any) => item.keyDescription.length >= Enums.DEFAULT_TYPE_CHAR)
			? false
			: true;
	};

	return (
		<Collapse in={showAddGoal}>
			<Box className='create-okr-card'>
				<OKRButton className='cancel-btn' icon={<CancelIcon />} handleClick={handleCloseCreateGoal} />
				<Box className='create-obj'>
					<Box className='obj-field' display='flex' justifyContent='space-between'>
						<TextField
							className='add-objective'
							value={objectiveDetail?.objectiveName}
							onChange={handleObjectiveNameChange}
							multiline
							error={(goalFormError.type === 'objectiveName' && goalFormError?.error) || ''}
							helperText={(goalFormError.type === 'objectiveName' && goalFormError?.helperText) || ''}
							rows={2}
							placeholder={t('TypeObjectiveName')}
							InputProps={{ 'aria-label': 'Add Objective', disableUnderline: true, autoFocus: true }}
							autoFocus={true}
						/>
						{Boolean(objectiveDetail) && objectiveDetail?.objectiveName.length >= Enums.DEFAULT_TYPE_CHAR ? (
							<Box className='obj-field-right'>
								<Box className='date-settings'>
									<Box className='calender-date'>
										<DatePicker
											value={objectiveDetail.endDate}
											handleDateChange={handleDateChange}
											name={''}
											showLabel={false}
											minDate={new Date()}
											maxDate={new Date(currentCycleEndDate)}
											error={''}
											helperText={''}
											format='MMM d'
											open={openCalender}
											handleKeyboardButtonClick={handleKeyboardButtonClick}
											disableToolbar={false}
											durationCycleDetail={durationCycleDetail}
											handleEndOfMonthDateSelection={handleEndOfMonthDateSelection}
											module='goal'
										/>
									</Box>
									<Typography variant='body2'>{`Cycle ${quarterSymbol}, ${year}`}</Typography>
								</Box>
							</Box>
						) : (
							<></>
						)}
					</Box>
					{Boolean(objectiveDetail) && objectiveDetail?.objectiveName.length >= Enums.DEFAULT_TYPE_CHAR ? (
						<Box className='okr-field-actions'>
							<OKRButton
								title={t('goalAttributeText')}
								className='settings-btn'
								icon={<SettingsIcon />}
								handleClick={handleDrawerOpen}
							/>
							{objectiveDetail?.isTyped && isAutoSaving ? (
								<Box className='spinner'>
									<Box className='bounce1'></Box>
									<Box className='bounce2'></Box>
									<Box className='bounce3'></Box>
								</Box>
							) : (
								objectiveDetail?.isTyped && isAutoSaving === false && <Typography variant='body2'>Saved</Typography>
							)}
						</Box>
					) : (
						<></>
					)}
				</Box>
				{Boolean(objectiveDetail?.myGoalsDetails) && objectiveDetail?.myGoalsDetails.length ? (
					objectiveDetail.myGoalsDetails.map((item: Number) => (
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
							keyData={item}
							deleteAddedKR={deleteAddedKR}
							formData={objectiveDetail.myGoalsDetails.find((krData: any) => krData.index === item)}
							goalFormError={goalFormError}
							setShowKr={setShowKr}
							autoSaveData={autoSaveData}
							isAutoSaving={isAutoSaving}
							{...props}
						/>
					))
				) : (
					<></>
				)}

				{/* {Boolean(objectiveDetail) && objectiveDetail?.objectiveName.length >= Enums.DEFAULT_TYPE_CHAR ? ( */}
				<Box display='flex' justifyContent='space-between'>
					<Box
						className={`create-okr-actions ${
							Boolean(objectiveDetail) && objectiveDetail?.objectiveName.length >= Enums.DEFAULT_TYPE_CHAR
								? ''
								: 'hidden-actions'
						}`}
					>
						<OKRButton
							className='button-blue-text draft-btn'
							icon={<SaveAsDraft />}
							text={t('saveAsDraft')}
							handleClick={(event: any) => handleSaveObjective(event, 3)}
						/>
					</Box>
					<Box
						className={`create-okr-actions ${
							Boolean(objectiveDetail) && objectiveDetail?.objectiveName.length >= Enums.DEFAULT_TYPE_CHAR
								? ''
								: 'hidden-actions'
						}`}
						display='flex'
						justifyContent='flex-end'
					>
						<OKRButton
							className='button-blue-border'
							text={t('AddAnotherGoal')}
							disabled={isDisabled() || formSubmit}
							handleClick={(event: any) => handleSaveObjective(event, 1)}
						/>
						<OKRButton
							className='button-blue-filled'
							text={t('saveAndExitBtn')}
							disabled={isDisabled() || formSubmit}
							handleClick={(event: any) => handleSaveObjective(event, 2)}
						/>
					</Box>
				</Box>
				{/* ) : (
					<></>
				)} */}
			</Box>
		</Collapse>
	);
};
