import * as React from 'react';
import { Avatar, Box, InputAdornment, TextField } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { AddIconSvg } from '../../../Admin/svg/CommonSvgIcon';
import { OKRButton } from '../../../Common/OKRButton';
import { CancelIcon, TickIcon } from '../../../../config/svg/Action';
import { RichTextWithTagging } from '../../../Common/cfr/RichTextWithTagging';
import { useState, useEffect } from 'react';
import SfEditor from '../../../Admin/CommonComponent/SfEditor/SfEditor';
import { toolbarTaggingSettings } from '../../../Admin/CommonComponent/SfEditor/SfEditorEnum';

export const AddText: React.FC<any> = (props) => {
	const {
		showAvatar,
		placeholderText,
		handleSave,
		tabSelected,
		showEditor,
		handleCancel,
		setEditorText,
		editorText,
	} = props;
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
						value={editorText}
						autoFocus
						fullWidth
						placeholder={placeholderText}
						onChange={(e) => setEditorText(e.target.value)}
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

			{isEditorVisible && showEditor && (
				<Box className='cfr-editior-pane'>
					<Box className='cfr-control-section' id='rteImage'>
						<SfEditor
							{...props}
							enableTagging={true}
							toolbarSettings={toolbarTaggingSettings}
							placeholder={placeholderText}
							handleEditorChange={() => {}}
						/>
					</Box>
				</Box>
			)}
			<Box className='add-cfr-actions'>
				{editorText && (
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
						<OKRButton className='add-cfr-save' icon={<TickIcon />} handleClick={handleSave} />
					</>
				)}
			</Box>
		</Box>
	);
};
