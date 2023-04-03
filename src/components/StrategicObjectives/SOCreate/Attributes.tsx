import React, { Fragment, useEffect, useState } from 'react';
import { Box, Checkbox, FormLabel, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { CalendarIcon } from '../../../config/svg/CommonSvgIcon';
import { ErrorIcon } from '../../../config/svg/formElementIcons';
import { PerspectiveSOIcon, StrategicObjIcon } from '../../../config/svg/CommonSvg';
import FormGroup from '@material-ui/core/FormGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import ReactDateRangePicker from '../../Common/ReactDateRangePicker';
import { Enums } from '../../../config/enums';
import { TimeFrameDropdown } from '../TimeFrameDropdown';

export const Attributes: React.FC<any> = (props: any) => {
	const {
		soDetailsDrawer,
		startDateValue,
		maxDateValue,
		selectedDateRange,
		setSelectedDateRange,
		soAttributeDetails,
		handleTimeFrameSelection,
		handleSONameChange,
		handlePerspectiveOfSOChange,
		perspectiveList,
	} = props;
	const { t } = useTranslation();

	const [open, setOpen] = React.useState<Boolean>(false);

	useEffect(() => {
		if (soDetailsDrawer && soDetailsDrawer.type === 'Add') {
		}
	}, [soDetailsDrawer]);

	const handleClick = () => {
		setOpen((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpen(false);
	};
	// console.log('perspectiveList ===> ', perspectiveList);
	return (
		<Box className='so-attributes'>
			<Box className='drawer-input-field helperText-bottom drawer-date-field'>
				<FormLabel id='set-a-duration' component='legend'>
					<CalendarIcon />
					{t('timeframeLabel')}
				</FormLabel>
				{soDetailsDrawer && soDetailsDrawer.type === 'Add' ? (
					<ReactDateRangePicker
						type={'ContributorList'}
						selectedCycleDetails={{}}
						startDateValue={null}
						endDateValue={null}
						minimumDate={startDateValue || new Date()}
						maximumDate={maxDateValue || new Date()}
						isDateRangeTextFieldVisible={true}
						isOnlyDueDateVisible={false}
						allCycleDetails={[]}
						isCycleVisible={false}
						isEndOfMonthVisible={false}
						numberOfCalendars={Enums.TWO}
						selectionType={'range'}
						handleDateSelection={(range: any, start: any, end: any, selectionType: any, isCycleChanged: any) => {
							handleTimeFrameSelection(range, start, end);
						}}
						selectedDateRange={selectedDateRange}
						setSelectedDateRange={setSelectedDateRange}
						placeholderText={t('timeFramePlaceholdar')}
						isDatePickerDisable={false}
					/>
				) : (
					<TimeFrameDropdown {...props} subPanel={false} />
				)}
			</Box>
			<Box className='drawer-blue-bg-full'>
				<Box className='drawer-form-fields-group'>
					<Box className='drawer-input-field '>
						<TextField
							fullWidth
							className='helperText-bottom'
							label={
								<Fragment>
									<StrategicObjIcon />
									{t('strategicObjNameLabel')}
								</Fragment>
							}
							placeholder={t('strategicObjPlaceholder')}
							name='strategicObjectiveName'
							value={soAttributeDetails?.strategicObjectiveName || ''}
							onChange={handleSONameChange}
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{ 'aria-label': t('strategicObjPlaceholder'), disableUnderline: true }}
							// error={''}
							// helperText={
							// 	<>
							// 		<ErrorIcon />
							// 	</>
							// }
						/>
					</Box>
					<Box className='drawer-input-field '>
						<FormLabel id='perspective-so' component='legend'>
							<PerspectiveSOIcon />
							{t('perspectiveSO')}
						</FormLabel>
						<FormGroup aria-label='position' row className='checkbox-btn-style'>
							{perspectiveList && perspectiveList.length ? (
								perspectiveList.map((rec: any) => (
									<>
										<FormControlLabel
											value={rec?.perspectiveNameValue || false}
											control={
												<Checkbox
													checked={soAttributeDetails?.finance}
													onChange={(event) => handlePerspectiveOfSOChange(event, rec)}
													name={rec?.perspectiveTagId}
												/>
											}
											label={rec?.perspectiveNameTag || ''}
										/>
									</>
								))
							) : (
								<></>
							)}
							{/* <FormControlLabel
								value='Finance'
								control={
									<Checkbox
										checked={soAttributeDetails?.finance}
										onChange={handlePerspectiveOfSOChange}
										name='finance'
									/>
								}
								label='Finance'
							/>
							<FormControlLabel
								value='Customer'
								control={
									<Checkbox
										checked={soAttributeDetails?.customer}
										onChange={handlePerspectiveOfSOChange}
										name='customer'
									/>
								}
								label='Customer'
							/>
							<FormControlLabel
								value='InternalProcess'
								control={
									<Checkbox
										checked={soAttributeDetails?.internalProcess}
										onChange={handlePerspectiveOfSOChange}
										name='internalProcess'
									/>
								}
								label='Internal Process'
							/>
							<FormControlLabel
								value='LearningGrowth'
								control={
									<Checkbox
										checked={soAttributeDetails?.learningGrowth}
										onChange={handlePerspectiveOfSOChange}
										name='learningGrowth'
									/>
								}
								label='Learning & Growth'
							/>
							<FormControlLabel
								value='Culture'
								control={
									<Checkbox
										checked={soAttributeDetails?.culture}
										onChange={handlePerspectiveOfSOChange}
										name='culture'
									/>
								}
								label='Culture'
							/>
							<FormControlLabel
								value='Leadership'
								control={
									<Checkbox
										checked={soAttributeDetails?.leadership}
										onChange={handlePerspectiveOfSOChange}
										name='leadership'
									/>
								}
								label='Leadership'
							/> */}
						</FormGroup>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
