import React, { Fragment } from 'react';
import { Box, FormControlLabel, FormLabel, Switch, Typography } from '@material-ui/core';
import moment from 'moment';
import DatePicker from '../../Common/DatePicker';
import { IndividualIcon, TeamIcon } from '../../../config/svg/CommonSvg';
import { Enums } from '../../../config/enums';
import { formatDate } from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { getLocalStorageItem } from '../../../services/StorageService';
// import { OKRTextEditor } from '../../Common/OKRTextEditor';
import { OKRCKEditor } from '../../Common/OKRCKEditor';

export const GoalAttributeDetail: React.FC<any> = (props) => {
	const {
		t,
		okrMasterData,
		durationCycleDetail,
		currentCycleEndDate,
		objectiveDetail,
		goalAttrDateError,
		setIsSaveDisabled,
		setGoalsAttribute,
		goalsAttribute,
		setGaolAttrDateError,
		goalDetail,
		updateGoalDueDate,
	} = props;
	const { goalTypes } = Boolean(okrMasterData) && okrMasterData;
	const isPrivate = getLocalStorageItem('isPrivate');
	const getMinDate = (date: any) => {
		const datesDifferenceInDays = moment(new Date()).isAfter(new Date(formatDate(date) || new Date()), 'days');
		return datesDifferenceInDays ? date : new Date();
	};

	return (
		<Box className='okr-drawer-content'>
			<Box className='okr-drawer-content-inner'>
				{isPrivate === 'true' && (
					<Box className='private-check' display='flex' alignItems='center'>
						<FormControlLabel
							control={
								<Switch
									name='checkedB'
									checked={
										goalsAttribute.isPrivate === false
											? goalsAttribute.isPrivate
											: objectiveDetail.isPrivate
											? objectiveDetail.isPrivate
											: goalsAttribute.isPrivate
									}
									onChange={(event) => {
										setIsSaveDisabled(false);
										setGoalsAttribute({ ...goalsAttribute, isPrivate: event.target.checked });
									}}
									disabled={goalDetail && goalDetail.showAttributeDrawer && goalDetail.actionType === 'editGoal'}
								/>
							}
							label='Private'
						/>
						<Typography variant='body2'>{t('privateOrgLabel')}</Typography>
					</Box>
				)}
				<form className='okr-attributes-form' noValidate autoComplete='off'>
					<Box className='obj-desc'>
						<OKRCKEditor
							className={'text-editor'}
							toolbarClassName={'text-editor-toolbar'}
							editorClassName={'text-editor-textarea'}
							label={t('description')}
							placeholder={t('objectiveDescPlaceholder')}
							description={
								goalsAttribute.objectiveDescription
									? goalsAttribute.objectiveDescription
									: objectiveDetail.objectiveDescription
							}
							handleEditorChange={(value: any) => {
								setIsSaveDisabled(false);
								setGoalsAttribute({
									...goalsAttribute,
									objectiveDescription: value.toString('html') === '<p><br></p>' ? '' : value.toString('html'),
								});
							}}
						/>
						{/* <OKRTextEditor
							className={'text-editor'}
							toolbarClassName={'text-editor-toolbar'}
							editorClassName={'text-editor-textarea'}
							rootStyle={{}}
							editorStyle={{}}
							toolbarStyle={{}}
							isToolbarVisible={false}
							label={t('description')}
							placeholder={t('objectiveDescPlaceholder')}
							description={
								goalsAttribute.objectiveDescription
									? goalsAttribute.objectiveDescription
									: objectiveDetail.objectiveDescription
							}
							handleEditorChange={(value: any) => {
								setIsSaveDisabled(false);
								setGoalsAttribute({
									...goalsAttribute,
									objectiveDescription: value.toString('html') === '<p><br></p>' ? '' : value.toString('html'),
								});
							}}
						/> */}
					</Box>

					{/* <TextField
						className='obj-desc'
						label={t('objectiveDescLabel')}
						placeholder={t('objectiveDescPlaceholder')}
						fullWidth
						InputLabelProps={{
							shrink: true,
						}}
						value={
							goalsAttribute.objectiveDescription
								? goalsAttribute.objectiveDescription
								: objectiveDetail.objectiveDescription
						}
						onChange={(event: any) => {
							setIsSaveDisabled(false);
							setGoalsAttribute({ ...goalsAttribute, objectiveDescription: event.target.value });
						}}
					/> */}
					<Box className='date-settings'>
						<DatePicker
							currentCycleEndDate={currentCycleEndDate}
							durationCycleDetail={durationCycleDetail}
							value={goalsAttribute.startDate ? goalsAttribute.startDate : objectiveDetail.startDate}
							handleDateChange={(date: any) => {
								setIsSaveDisabled(false);
								setGaolAttrDateError({});

								const updatedData = objectiveDetail.myGoalsDetails.map((item: any) => {
									const datesDifferenceInDays = moment(new Date(item.startDate || new Date())).isAfter(
										new Date(formatDate(date) || new Date()),
										'days'
									);
									return {
										...item,
										startDate: !datesDifferenceInDays ? formatDate(date) : item.startDate,
									};
								});
								setGoalsAttribute({ ...goalsAttribute, startDate: formatDate(date), myGoalsDetails: [...updatedData] });
							}}
							name={''}
							showLabel={false}
							minDate={getMinDate(goalsAttribute.startDate ? goalsAttribute.startDate : objectiveDetail.startDate)}
							maxDate={new Date(currentCycleEndDate)}
							error={goalAttrDateError?.error || ''}
							helperText={goalAttrDateError?.helperText || ''}
							format='MMM d, yyyy'
							handleKeyboardButtonClick={() => {}}
							disableToolbar={false}
							handleEndOfMonthDateSelection={(detail: any) => {
								setIsSaveDisabled(false);
								setGaolAttrDateError({});

								const updatedData = objectiveDetail.myGoalsDetails.map((item: any) => {
									const datesDifferenceInDays = moment(new Date(item.startDate || new Date())).isAfter(
										new Date(formatDate(detail.endOfMonthDate) || new Date()),
										'days'
									);
									return {
										...item,
										startDate: !datesDifferenceInDays ? formatDate(detail.endOfMonthDate) : item.startDate,
									};
								});
								setGoalsAttribute({
									...goalsAttribute,
									startDate: formatDate(detail.endOfMonthDate),
									myGoalsDetails: [...updatedData],
								});
							}}
						/>
						<DatePicker
							currentCycleEndDate={currentCycleEndDate}
							durationCycleDetail={durationCycleDetail}
							value={goalsAttribute.endDate ? goalsAttribute.endDate : objectiveDetail.endDate}
							handleDateChange={(date: any) => {
								if (goalDetail && goalDetail.showAttributeDrawer && goalDetail.actionType === 'editGoal') {
									updateGoalDueDate(date, true);
								} else {
									updateGoalDueDate(date, false);
								}
							}}
							name={''}
							showLabel={true}
							minDate={objectiveDetail.startDate}
							maxDate={currentCycleEndDate}
							error={''}
							helperText={''}
							format='MMM d, yyyy'
							handleKeyboardButtonClick={() => {}}
							disableToolbar={false}
							handleEndOfMonthDateSelection={(detail: any) => {
								if (goalDetail && goalDetail.showAttributeDrawer && goalDetail.actionType === 'editGoal') {
									updateGoalDueDate(detail.endOfMonthDate, true);
								} else {
									updateGoalDueDate(detail.endOfMonthDate, false);
								}
							}}
						/>
					</Box>
					{!objectiveDetail.isPrivate ? (
						<Box className='obj-assign-to'>
							<FormLabel component='legend'>Who would you want to assign to?</FormLabel>
							{goalTypes &&
								goalTypes.map((item: any) => (
									<Fragment key={item.goalTypeId}>
										<OKRButton
											className={`assign-${item?.name?.toLowerCase()} ${item.goalTypeId === 2 ? 'active' : ''}`}
											handleClick={() => setGoalsAttribute({ ...goalsAttribute, goalTypeId: item.goalTypeId })}
											text={item.name}
											icon={item.goalTypeId === Enums.ONE ? <TeamIcon /> : <IndividualIcon />}
											disabled
										/>
									</Fragment>
								))}
						</Box>
					) : (
						<></>
					)}
				</form>
			</Box>
		</Box>
	);
};
