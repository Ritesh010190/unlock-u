import React from 'react';
import { Avatar, Box, Checkbox, List, Tooltip, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { DeleteIcon } from '../../../config/svg/CommonSvg';
import { OKRButton } from '../../Common/OKRButton';
import { BorderCheckboxIcon, CheckedIcon } from '../../../config/svg/formElementIcons';
import { AvatarGroup } from '@material-ui/lab';
import { UserAvtarIcon } from '../../../config/svg/CommonSvgIcon';

export const TaskListDetails: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='task-list-panel-area full-rectangular-card'>
			<Box className='task-list-panel-head'>
				<Typography>Tasks(10)</Typography>
			</Box>
			<Box className='task-list-panel'>
				<Box className='task-list-panel-left'>
					<Box className='task-name-box'>
						<Checkbox
							className='task-checkbox'
							icon={<BorderCheckboxIcon />}
							checkedIcon={<CheckedIcon />}
							aria-label='Task Checkbox'
						/>
						<Box className='task-name'>
							<Typography>
								UX strategists are responsible for measuring the success of the product or service.
							</Typography>
						</Box>
					</Box>
				</Box>
				<Box className='task-list-panel-right'>
					<Box className='user-avatar-group'>
						<AvatarGroup className='avatar-count-group' max={1}>
							<Avatar alt='User Avtar'>NS</Avatar>
							<Avatar alt='User Avtar Count'>RS</Avatar>
						</AvatarGroup>
					</Box>
				</Box>
			</Box>
			<Box className='task-list-panel'>
				<Box className='task-list-panel-left'>
					<Box className='task-name-box'>
						<Checkbox
							className='task-checkbox'
							icon={<BorderCheckboxIcon />}
							checkedIcon={<CheckedIcon />}
							aria-label='Task Checkbox'
						/>
						<Box className='task-name'>
							<Typography>
								Conducting user research through interviews, surveys, and usability tests is a critical part of this
								process.
							</Typography>
						</Box>
					</Box>
				</Box>
				<Box className='task-list-panel-right'>
					<Box className='user-avatar-group'>
						<AvatarGroup className='avatar-count-group' max={1}>
							<Avatar alt='User Avtar'>NS</Avatar>
							<Avatar alt='User Avtar Count'>RS</Avatar>
						</AvatarGroup>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
