import * as React from 'react';
import { Avatar, Box, InputAdornment, TextField } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { AddIconSvg } from '../../../Admin/svg/CommonSvgIcon';
import { OKRButton } from '../../../Common/OKRButton';
import { CancelIcon, TickIcon } from '../../../../config/svg/Action';

export const AddText: React.FC<any> = (props) => {
	const { showAvatar, placeholderText } = props;
	const { t } = useTranslation();

	return (
		<Box className='comment-edit'>
			{showAvatar && <Avatar alt='User Avtar'>SG</Avatar>}
			<TextField
				id='comment-text-field'
				value={''}
				autoFocus
				fullWidth
				placeholder={placeholderText}
				InputProps={{
					startAdornment: (
						<InputAdornment position='start'>
							<AddIconSvg />
						</InputAdornment>
					),
				}}
				onChange={(e) => {
					//handleChange(e);
				}}
			/>
			<Box className='add-cfr-actions'>
				<OKRButton
					className='add-cfr-cancel'
					icon={<CancelIcon />}
					handleClick={(e) => {
						e.preventDefault();
						e.stopPropagation();
					}}
				/>
				<OKRButton
					className='add-cfr-save'
					icon={<TickIcon />}
					handleClick={(e) => {
						e.preventDefault();
						e.stopPropagation();
					}}
				/>
			</Box>
		</Box>
	);
};
