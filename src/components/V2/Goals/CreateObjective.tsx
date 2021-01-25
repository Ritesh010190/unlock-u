import React from 'react';
import { Box, Button, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { CancelIcon } from '../../../config/svg/Action';
import { AddNotesIcon, SettingsIcon } from '../../../config/svg/MyGoalSvg';
import DateFnsUtils from '@date-io/date-fns';
import { KeyboardDatePicker, MuiPickersUtilsProvider } from '@material-ui/pickers';
import { CalenderIcon, DeleteIcon } from '../../../config/svg/CommonSvg';

export const CreateOkr: React.FC<any> = (props) => {
	const { t } = useTranslation();
	return (
		<Box className='create-okr-card expanded-card'>
			<Button className='cancel-btn'>
				<CancelIcon />
			</Button>
			<Box className='create-obj'>
				<Box className='obj-field' display='flex' justifyContent='space-between'>
					<TextField
						className=''
						multiline
						rows={2}
						placeholder='Type Objective name...'
						InputProps={{ 'aria-label': 'Add Objective', disableUnderline: true }}
					/>
					<Box className='due-date'>
						<Typography>Mar 31</Typography>
						<Typography variant='body2'>Cycle Q1, 2021</Typography>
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
				<Box className='kr-field' display='flex' justifyContent='space-between'>
					<TextField
						className=''
						multiline
						rows={2}
						placeholder='Type Key Result name...'
						InputProps={{ 'aria-label': 'Add Key Result', disableUnderline: true }}
					/>
					<Box className='due-date'>
						<Typography>Jan 15</Typography>
					</Box>
					<Box className='delete-btn'>
						<DeleteIcon />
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
		</Box>
	);
};
