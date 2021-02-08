import React, { Fragment } from 'react';
import { Box, FormControlLabel, FormLabel, Switch, TextField, Typography } from '@material-ui/core';
import moment from 'moment';
import DatePicker from '../../Common/DatePicker';
import { IndividualIcon, TeamIcon } from '../../../config/svg/CommonSvg';
import { Enums } from '../../../config/enums';
import { formatDate } from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { getLocalStorageItem } from '../../../services/StorageService';

export const GoalAttributeDetail: React.FC<any> = (props) => {
	const {
		t,
		okrMasterData,
		durationCycleDetail,
		currentCycleEndDate,
		setObjectiveDetail,
		objectiveDetail,
		goalAttrDateError,
		setIsSaveDisabled,
	} = props;
	const { goalTypes } = Boolean(okrMasterData) && okrMasterData;
	const isPrivate = getLocalStorageItem('isPrivate');

	return (
		<Box className='okr-drawer-content'>
			<Box className='okr-drawer-content-inner'>
				{isPrivate === 'true' && (
					<Box className='private-check' display='flex' alignItems='center'>
						<FormControlLabel
							control={
								<Switch
									name='checkedB'
									checked={objectiveDetail.isPrivate}
									onChange={(event) => {
										setIsSaveDisabled(false);
										setObjectiveDetail({ ...objectiveDetail, isPrivate: event.target.checked });
									}}
								/>
							}
							label='Private'
						/>
						<Typography variant='body2'>{t('privateOrgLabel')}</Typography>
					</Box>
				)}
				<form className='okr-attributes-form' noValidate autoComplete='off'>
					<TextField
						className='obj-desc'
						label={t('objectiveDescLabel')}
						placeholder={t('objectiveDescPlaceholder')}
						fullWidth
						InputLabelProps={{
							shrink: true,
						}}
						value={objectiveDetail.objectiveDescription}
						onChange={(event: any) => {
							setIsSaveDisabled(false);
							setObjectiveDetail({ ...objectiveDetail, objectiveDescription: event.target.value });
						}}
					/>
					<Box className='date-settings'>
						<DatePicker
							currentCycleEndDate={currentCycleEndDate}
							durationCycleDetail={durationCycleDetail}
							value={objectiveDetail.startDate}
							handleDateChange={(date: any) => {
								setIsSaveDisabled(false);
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
								setObjectiveDetail({
									...objectiveDetail,
									startDate: formatDate(date),
									myGoalsDetails: [...updatedData],
								});
							}}
							name={''}
							showLabel={false}
							minDate={new Date()}
							maxDate={new Date(currentCycleEndDate)}
							error={goalAttrDateError?.error || ''}
							helperText={goalAttrDateError?.helperText || ''}
							format='MMM d, yyyy'
							handleKeyboardButtonClick={() => {}}
							disableToolbar={false}
							handleEndOfMonthDateSelection={(detail: any) => {
								setIsSaveDisabled(false);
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
								setObjectiveDetail({
									...objectiveDetail,
									startDate: formatDate(detail.endOfMonthDate),
									myGoalsDetails: [...updatedData],
								});
							}}
						/>
						<DatePicker
							currentCycleEndDate={currentCycleEndDate}
							durationCycleDetail={durationCycleDetail}
							value={objectiveDetail.endDate}
							handleDateChange={(date: any) => {
								setIsSaveDisabled(false);
								const updatedData = objectiveDetail.myGoalsDetails.map((item: any) => {
									const datesDifferenceInDays = moment(new Date(item.dueDate || new Date())).isAfter(
										new Date(formatDate(date) || new Date()),
										'days'
									);
									return {
										...item,
										dueDate: datesDifferenceInDays ? formatDate(date) : item.dueDate,
									};
								});
								setObjectiveDetail({
									...objectiveDetail,
									endDate: formatDate(date),
									myGoalsDetails: [...updatedData],
								});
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
								setIsSaveDisabled(false);
								const updatedData = objectiveDetail.myGoalsDetails.map((item: any) => {
									const datesDifferenceInDays = moment(new Date(item.dueDate || new Date())).isAfter(
										new Date(formatDate(detail.endOfMonthDate) || new Date()),
										'days'
									);
									return {
										...item,
										dueDate: datesDifferenceInDays ? formatDate(detail.endOfMonthDate) : item.dueDate,
									};
								});
								setObjectiveDetail({
									...objectiveDetail,
									endDate: formatDate(detail.endOfMonthDate),
									myGoalsDetails: [...updatedData],
								});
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
											handleClick={() => setObjectiveDetail({ ...objectiveDetail, goalTypeId: item.goalTypeId })}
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
