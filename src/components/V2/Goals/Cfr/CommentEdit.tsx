import * as React from 'react';
import { Avatar, Box, InputAdornment, TextField } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { AddIconSvg } from '../../../Admin/svg/CommonSvgIcon';

export const CommentEdit: React.FC<any> = (props) => {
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
		</Box>
	);
};
