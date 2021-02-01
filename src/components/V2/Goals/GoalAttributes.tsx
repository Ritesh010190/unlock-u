import React from 'react';
import {
	Box,
	Button,
	ButtonGroup,
	Checkbox,
	Drawer,
	FormControl,
	FormControlLabel,
	FormLabel,
	InputLabel,
	RadioGroup,
	Switch,
	TextField,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import './style.scss';
import { KeyboardDatePicker, MuiPickersUtilsProvider } from '@material-ui/pickers';
import DateFnsUtils from '@date-io/date-fns';
import { CalenderIcon, IndividualIcon, TeamIcon } from '../../../config/svg/CommonSvg';
import { getLocalStorageItem } from '../../../services/StorageService';

export const GoalAttributes: React.FC<any> = (props) => {
	const { open, handleDrawerClose } = props;
	const {
		value,
		handleDateChange,
		name,
		minDate,
		maxDate,
		error,
		helperText,
		format,
		disableToolbar,
		showLabel,
	} = props;
	const cycleEndDate = getLocalStorageItem('cycleEndDate') || 0;
	const { t } = useTranslation();
	return (
		<Drawer className='okr-drawer' anchor='right' open={open} transitionDuration={{ enter: 500, exit: 1000 }}>
			<Button className='drawer-close-btn' onClick={handleDrawerClose}>
				<RightArrowIcon />
			</Button>
			<Box className='okr-drawer-area'>
				<Box className='drawer-head'>
					<Typography variant='h3'>Objective Attributes</Typography>
				</Box>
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
								<MuiPickersUtilsProvider utils={DateFnsUtils}>
									<KeyboardDatePicker
										disablePast
										disableToolbar
										autoOk
										variant='inline'
										format={format}
										id='start-date'
										label={showLabel === false ? '' : t('startDateLabel')}
										value={value ? value : null}
										onChange={(e) => handleDateChange(e, name)}
										keyboardIcon={<CalenderIcon />}
										KeyboardButtonProps={{
											'aria-label': t('CommonChangeDate'),
										}}
										minDate={minDate ? minDate : new Date()}
										maxDate={maxDate ? maxDate : new Date(cycleEndDate)}
										error={error}
										helperText={helperText}
									/>
									<KeyboardDatePicker
										disablePast
										disableToolbar
										autoOk
										variant='inline'
										format={format}
										id='due-date'
										label={showLabel === false ? '' : t('commonDueDate')}
										value={value ? value : null}
										onChange={(e) => handleDateChange(e, name)}
										keyboardIcon={<CalenderIcon />}
										KeyboardButtonProps={{
											'aria-label': t('CommonChangeDate'),
										}}
										minDate={minDate ? minDate : new Date()}
										maxDate={maxDate ? maxDate : new Date(cycleEndDate)}
										error={error}
										helperText={helperText}
									/>
								</MuiPickersUtilsProvider>
							</Box>
							<Box className='obj-assign-to'>
								<FormControl component='fieldset'>
									<FormLabel component='legend'>Who would you want to assign to?</FormLabel>
									<RadioGroup row aria-label='Assign to' name='assign-to' value={value}>
										<FormControlLabel className='assign-team' value='female' control={<TeamIcon />} label='Team' />
										<FormControlLabel
											className='assign-individual'
											value='male'
											control={<IndividualIcon />}
											label='Individual'
										/>
									</RadioGroup>
								</FormControl>
							</Box>
						</form>
					</Box>
				</Box>
			</Box>
			<Box className='okr-drawer-actions' display='flex' justifyContent='flex-end'>
				<Button className='button-blue-filled'>Save</Button>
				<Button className='button-blue-text'>Cancel</Button>
			</Box>
		</Drawer>
	);
};
