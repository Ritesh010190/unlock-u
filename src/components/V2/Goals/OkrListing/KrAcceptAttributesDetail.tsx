import React, { useEffect, useState } from 'react';
import {
	Avatar,
	Box,
	ButtonGroup,
	FormLabel,
	InputAdornment,
	List,
	ListItem,
	TextField,
	Typography,
} from '@material-ui/core';
import moment from 'moment';
import DatePicker from '../../../Common/DatePicker';
import { OKRButton } from '../../../Common/OKRButton';
import { BooleanIcon, CurrencyIcon, NoUnitsIcon, NumbersIcon, PercentageIcon } from '../../../../config/svg/MyGoalSvg';
import { Enums } from '../../../../config/enums';

import { formatDate } from '../../../../config/utils';
import { TextFields } from '@material-ui/icons';

export const KrAcceptAttributeDetail: React.FC<any> = (props) => {
	const {
		keyData,
		durationCycleDetail,
		onHandleCancelClick,
		onSaveContributorDetailClick,
		selectedContributorDetails,
		okrMasterData,
		keyAttribute,
		getCurrencyIcon,
		objectiveDetail,
		t,
	} = props;
	const contributorObject = {
		employeeId: Boolean(selectedContributorDetails) ? selectedContributorDetails.employeeId : 0,
		designation: Boolean(selectedContributorDetails) ? selectedContributorDetails.designation : '',
		firstName: Boolean(selectedContributorDetails) ? selectedContributorDetails.firstName : '',
		lastName: Boolean(selectedContributorDetails) ? selectedContributorDetails.lastName : '',
		fullName: Boolean(selectedContributorDetails) ? selectedContributorDetails.fullName : '',
		imagePath: Boolean(selectedContributorDetails) ? selectedContributorDetails.imagePath : '',
		krStatusId: 1,
		krStatusName: 'Pending',
		assignmentTypeId: 0,
		keyResult: keyData?.keyDescription,
		score: 0,
		startDate: 'Mar 31',
		dueDate: 'Oct 31',
		currentValue: 0,
		targetValue: 0,
		message: '',
		metricName: '',
		currencyName: '',
	};
	const [openCalender, setOpenCalender] = useState<Boolean>(false);
	const [krContributorDetail, setKRContributorDetail] = useState<any>(contributorObject);
	const [isWithParentObjective, setIsWithParentObjective] = useState<Boolean>(false);
	const [krAssignmentTypes, setKRAssignmentTypes] = useState<any>(contributorObject);
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [krAttrDateError, setKRAttrDateError] = useState<any>({
		error: '',
		helperText: '',
	});

	return (
		<Box className='okr-drawer-content'>
			<Box className='okr-drawer-content-inner'>
				<form className='okr-attributes-form kr-accept-attributes-form' noValidate autoComplete='off'>
					<Box className='kr-field-row'>
						<TextField
							className='kr-text-field'
							value='Increase the % of closed positions from internal recommendations from 10% to 25%'
							multiline
							rows={2}
							label='Key Result'
							InputProps={{ 'aria-label': 'key result', disableUnderline: true }}
							fullWidth
						/>
					</Box>
					<Box className='kr-field-row date-settings'>
						<DatePicker
							id={'kr-contributor-start-date'}
							value={krContributorDetail.startDate || keyData.startDate}
							handleDateChange={(date: any) => {
								setOpenCalender(false);
								setKRContributorDetail({ ...krContributorDetail, startDate: formatDate(new Date(date)) });
							}}
							name={''}
							showLabel={false}
							minDate='Mar 31'
							maxDate='Oct 29'
							error={krAttrDateError?.error || ''}
							helperText={krAttrDateError?.helperText || ''}
							format='MMM d, yyyy'
							open={openCalender}
							disableToolbar={false}
							durationCycleDetail={durationCycleDetail}
							handleEndOfMonthDateSelection={(details: any) => {
								setOpenCalender(false);
								setKRContributorDetail({
									...krContributorDetail,
									startDate: formatDate(new Date(details.endOfMonthDate)),
								});
							}}
							module='key-attribute'
						/>
						<DatePicker
							id={'kr-contributor-due-date'}
							value={krContributorDetail.dueDate || keyData.dueDate}
							handleDateChange={(date: any) => {
								setKRContributorDetail({ ...krContributorDetail, dueDate: formatDate(new Date(date)) });
								setOpenCalender(false);
							}}
							name={''}
							showLabel={true}
							minDate='Mar 5'
							maxDate='Mar 8'
							error={''}
							helperText={''}
							format='MMM d, yyyy'
							open={openCalender}
							disableToolbar={false}
							durationCycleDetail={durationCycleDetail}
							handleEndOfMonthDateSelection={(details: any) => {
								setKRContributorDetail({
									...krContributorDetail,
									dueDate: formatDate(new Date(details.endOfMonthDate)),
								});
								setOpenCalender(false);
							}}
							module='key-attribute'
						/>
					</Box>
					<Box className='kr-field-row kr-measure-unit'>
						<FormLabel component='legend'>How will you measure progress?</FormLabel>
						<Box display='flex'>
							<OKRButton className={`measure-btn active`} icon={<PercentageIcon />} text='Percentage' disabled={true} />
							<Box className='kr-metrics-fileds'>
								<Box className='kr-metrics-fileds-wrap'>
									<TextField
										value={krContributorDetail.currentValue || ''}
										className='current-value'
										label='Current'
										placeholder='0'
										fullWidth
									/>
									<Box className='matrics-field-seprator' component='span'>
										{'/'}
									</Box>
									<TextField
										value={krContributorDetail.targetValue || ''}
										className='target-value'
										label='Target'
										placeholder='0'
										fullWidth
									/>
								</Box>
							</Box>
						</Box>
					</Box>
					<Box className='kr-field-row'>
						<TextField
							className='kr-text-field'
							value='Increase the % of closed positions from internal recommendations from 10% to 25%'
							multiline
							rows={2}
							label='Message'
							InputProps={{ 'aria-label': 'Message', disableUnderline: true }}
							fullWidth
						/>
					</Box>
				</form>
			</Box>
		</Box>
	);
};
