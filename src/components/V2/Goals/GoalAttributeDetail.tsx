import React, { Fragment } from 'react';
import { Box, Button, FormControlLabel, FormLabel, Switch, TextField, Typography } from '@material-ui/core';
import DatePicker from '../../Common/DatePicker';
import { IndividualIcon, TeamIcon } from '../../../config/svg/CommonSvg';

export const GoalAttributeDetail: React.FC<any> = (props) => {
	const { t, okrMasterData, durationCycleDetail, currentCycleEndDate } = props;
	console.log(okrMasterData);
	const { goalTypes } = okrMasterData;

	return (
		<Box className='okr-drawer-content'>
			<Box className='okr-drawer-content-inner'>
				<Box className='private-check' display='flex' alignItems='center'>
					<FormControlLabel control={<Switch name='checkedB' />} label='Private' />
					<Typography variant='body2'>{t('privateOrgLabel')}</Typography>
				</Box>
				<form className='okr-attributes-form' noValidate autoComplete='off'>
					<TextField
						className='obj-desc'
						label={t('objectiveDescLabel')}
						placeholder={t('objectiveDescPlaceholder')}
						fullWidth
						InputLabelProps={{
							shrink: true,
						}}
					/>
					<Box className='date-settings'>
						<DatePicker
							currentCycleEndDate={currentCycleEndDate}
							durationCycleDetail={durationCycleDetail}
							value={new Date()}
							handleDateChange={() => {}}
							name={''}
							showLabel={false}
							minDate={new Date()}
							maxDate={currentCycleEndDate}
							error={''}
							helperText={''}
							format='MMM d, yyyy'
							handleKeyboardButtonClick={() => {}}
							disableToolbar={false}
							handleEndOfMonthDateSelection={() => {}}
						/>
						<DatePicker
							currentCycleEndDate={currentCycleEndDate}
							durationCycleDetail={durationCycleDetail}
							value={new Date()}
							handleDateChange={() => {}}
							name={''}
							showLabel={false}
							minDate={new Date()}
							maxDate={currentCycleEndDate}
							error={''}
							helperText={''}
							format='MMM d, yyyy'
							handleKeyboardButtonClick={() => {}}
							disableToolbar={false}
							handleEndOfMonthDateSelection={() => {}}
						/>
					</Box>
					<Box className='obj-assign-to'>
						<FormLabel component='legend'>Who would you want to assign to?</FormLabel>
						{goalTypes &&
							goalTypes.map((item: any) => (
								<Fragment key={item.goalTypeId}>
									<Button className={`assign-${item?.name?.toLowerCase()}`}>
										{item.goalTypeId === 1 ? <TeamIcon /> : <IndividualIcon />} {item.name}
									</Button>
								</Fragment>
							))}
					</Box>
				</form>
			</Box>
		</Box>
	);
};
