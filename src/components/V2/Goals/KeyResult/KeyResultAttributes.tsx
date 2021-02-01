import React from 'react';
import { Box, Button, FormControlLabel, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import './style.scss';
import { OKRDrawer } from '../../../Common/OKRDrawer';

export const KrAttributes: React.FC<any> = (props) => {
	const { open } = props;
	const { t } = useTranslation();
	return (
		<OKRDrawer
			headerTitle={'Objective Attributes'}
			open={open}
			transitionDuration={{ enter: 500, exit: 1000 }}
			moreButton={<></>}
			handleDrawerClose={handleDrawerClose}
			handleSaveClick={() => {}}
			handleCancelClick={() => {}}
			hideDefaultButton={false}
		>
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
							<FormLabel component='legend'>Who would you want to assign to?</FormLabel>
							<Button className='assign-team'>
								<TeamIcon /> Team
							</Button>
							<Button className='assign-individual'>
								<IndividualIcon /> Individual
							</Button>
						</Box>
					</form>
				</Box>
			</Box>
		</OKRDrawer>
	);
};
