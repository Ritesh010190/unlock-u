import React, { useState } from 'react';
import { Box, Button, Collapse, TextField, Typography } from '@material-ui/core';
import { CancelIcon } from '../../../config/svg/Action';
import { AddNotesIcon, SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { CalenderIcon, DeleteIcon } from '../../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';
import DateFnsUtils from '@date-io/date-fns';
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers';

export const CreateOkr: React.FC<any> = (props) => {
	const { showAddGoal, showAddGoalForm } = props;
	const [date, setDate] = useState<Date | null>(new Date());
	const { t } = useTranslation();
	return (
		<Collapse in={showAddGoal}>
			<Box className='create-okr-card'>
				<Button className='cancel-btn' onClick={() => showAddGoalForm(false)}>
					<CancelIcon />
				</Button>
				<Box className='create-obj'>
					<Box className='obj-field' display='flex' justifyContent='space-between'>
						<TextField
							className='add-objective'
							multiline
							rows={2}
							placeholder='Type Objective name...'
							InputProps={{ 'aria-label': 'Add Objective', disableUnderline: true }}
						/>
						<Box className='obj-field-right'>
							<Box className='due-date'>
								<Box className='calender-date'>
									<MuiPickersUtilsProvider utils={DateFnsUtils}>
										<KeyboardDatePicker
											disableToolbar
											variant='inline'
											disablePast
											autoOk
											format='MMM d'
											keyboardIcon={<CalenderIcon />}
											KeyboardButtonProps={{ 'aria-label': 'change date' }}
											value={date}
											minDate={new Date()}
											onChange={(newDate) => setDate(newDate)}
											inputProps={{ readOnly: true }}
											ToolbarComponent={(_props) => {
												return <div>Hello</div>;
											}}
										/>
									</MuiPickersUtilsProvider>
								</Box>
								<Typography variant='body2'>Cycle Q1, 2021</Typography>
							</Box>
						</Box>
					</Box>
					<Box className='obj-field-actions'>
						<Button className='settings-btn'>
							<SettingsIcon />
						</Button>
						<Button className='add-notes-btn'>
							<AddNotesIcon />
						</Button>
					</Box>
				</Box>
				<Box className='create-kr'>
					<Box className='kr-field' display='flex' alignItems='center' justifyContent='space-between'>
						<TextField
							className='add-kr'
							multiline
							rows={2}
							placeholder='Type Key Result name...'
							InputProps={{ 'aria-label': 'Add Key Result', disableUnderline: true }}
						/>
						<Box className='kr-field-right' display='flex' justifyContent='space-between'>
							<Box className='due-date'>
								<Typography>Jan 15</Typography>
							</Box>
							<Button className='delete-btn'>
								<DeleteIcon />
							</Button>
						</Box>
					</Box>
					<Box className='kr-field-actions'>
						<Button className='settings-btn'>
							<SettingsIcon />
						</Button>
						<Button className='add-notes-btn'>
							<AddNotesIcon />
						</Button>
					</Box>
				</Box>
				<Box className='create-okr-actions' display='flex' justifyContent='flex-end'>
					<Button className='button-blue-filled'>Add Another Goal</Button>
				</Box>
			</Box>
		</Collapse>
	);
};
