import * as React from 'react';
import { Avatar, Box, InputAdornment, TextField } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { AddIconSvg } from '../../../Admin/svg/CommonSvgIcon';
import { OKRButton } from '../../../Common/OKRButton';
import { CancelIcon, TickIcon } from '../../../../config/svg/Action';
import { RichTextWithTagging } from '../../../Common/cfr/RichTextWithTagging';
import { useState, useEffect } from 'react';

export const AddText: React.FC<any> = (props) => {
	const { showAvatar, placeholderText, tabSelected, showEditor } = props;
	const { t } = useTranslation();
	const [isEditorVisible, setIsEditorVisible] = useState<any>(false);
	useEffect(() => {
		setIsEditorVisible(false);
	}, [tabSelected]);
	return (
		<Box className={`add-cfr-text ${isEditorVisible && showEditor ? 'editor-visible' : ''}`}>
			{(!isEditorVisible || !showEditor) && (
				<>
					{showAvatar && <Avatar alt='User Avtar'>SG</Avatar>}
					<TextField
						id='cfr-add-field'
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
						onClick={(e) => {
							setIsEditorVisible(true);
						}}
					/>
				</>
			)}
			{isEditorVisible && showEditor && <RichTextWithTagging {...props} placeholder={placeholderText} />}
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
