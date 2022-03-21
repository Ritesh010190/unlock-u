import * as React from 'react';
import { Avatar, Box, InputAdornment, TextField } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { AddIconSvg } from '../../../Admin/svg/CommonSvgIcon';
import { OKRButton } from '../../../Common/OKRButton';
import { CancelIcon, TickIcon } from '../../../../config/svg/Action';

export const AddText: React.FC<any> = (props) => {
	const { showAvatar, placeholderText, handleSave, handleCancel, setTaskText, taskText } = props;
	const { t } = useTranslation();

	return (
		<Box className='comment-edit'>
			{showAvatar && <Avatar alt='User Avtar'>SG</Avatar>}
			<TextField
				id='addTaskTextField'
				value={taskText}
				autoFocus
				fullWidth
				onChange={(e) => setTaskText(e.target.value)}
				placeholder={placeholderText}
				InputProps={{
					startAdornment: (
						<InputAdornment position='start'>
							<AddIconSvg />
						</InputAdornment>
					),
				}}
			/>
			<Box className='add-cfr-actions'>
				{taskText &&
					<>
						<OKRButton
							className='add-cfr-cancel'
							icon={<CancelIcon />}
							handleClick={(e) => {
								e.preventDefault();
								e.stopPropagation();
								handleCancel();
							}}
						/>
						<OKRButton
							className='add-cfr-save'
							icon={<TickIcon />}
							handleClick={handleSave}
						/>
					</>
				}
			</Box>
		</Box>
	);
};
