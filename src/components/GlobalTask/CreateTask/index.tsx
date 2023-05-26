import React, { Fragment, useState } from 'react';
import { Avatar, Box, InputAdornment, List, ListItem, TextField, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { AddIconSvg, DueDateIcon, LinkIcon, LowPriorityIcon, NoUserIcon } from '../../../config/svg/CommonSvg';
import { CancelIcon, TickIcon } from '../../../config/svg/Action';
import { OKRButton } from '../../Common/OKRButton';
import { TaskQuickLinks } from '../TaskQuickLinks';

export const CreateTask: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='create-task-block'>
			<Box className='textfield-wrap textfield-edit-mode'>
				<TextField
					id='add-field'
					className='add-text-field'
					value={''}
					fullWidth
					placeholder={'Add task'}
					InputProps={{
						startAdornment: (
							<InputAdornment position='start'>
								<AddIconSvg />
							</InputAdornment>
						),
					}}
				/>
				<Box className='action-btn-wrap'>
					<TaskQuickLinks {...props} />
					<Box className='textfield-action-btn'>
						<OKRButton className='cancel-btn' id={'cancel-btn'} icon={<CancelIcon />} />
						<OKRButton className='save-btn' id={'save-btn'} icon={<TickIcon />} />
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
