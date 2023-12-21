import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Avatar, Box, InputAdornment, TextField, Typography } from '@material-ui/core';
import '../../../../styles/pages/performance-development/pip-view-mode.scss';

import { AddIconSvg } from '../../../../config/svg/CommonSvg';
import CkEditor from '../../../Common/CkEditor/CkEditor';
import { OKRButton } from '../../../Common/OKRButton';

export const ReviewerCommentForm = (props: any) => {
	const { t } = useTranslation();
	const [showEditor, setShowEditor] = React.useState<boolean>(false);
	return (
		<>
			{!showEditor && (
				<TextField
					id='add-comment-field'
					className='add-comment-field'
					value={''}
					fullWidth
					placeholder={t('Write a comment')}
					InputProps={{
						startAdornment: (
							<InputAdornment position='start'>
								<AddIconSvg />
							</InputAdornment>
						),
					}}
					onClick={(e) => {
						setShowEditor(true);
					}}
				/>
			)}
			{showEditor && (
				<>
					<Box className='reviewer-post-editor-box'>
						{' '}
						<Box className='editor-pane'>
							<Box className='cfr-control-section' id='rteImage'>
								<CkEditor
									{...props}
									enableTagging={true}
									focusOnLoad={true}
									placeholder={''}
									handleEditorChange={(value: string) => {}}
									//value={postText}
									//setImageList={setImageList}
									//imageList={imageList}
									uploadCase={'CONVERSATION'}
									uploadType={'3'}
									//removedPlugins={enableTaggingWithImage}
									uploadImage={true}
									showEmoticons={true}
									//globalSearchAPIWithTeam={searchCustomEmployee}
								/>
							</Box>
						</Box>
						<Box className='reviewer-post-action'>
							<OKRButton className='btn-link' text={t('cancelBtn')} />
							<OKRButton className='btn-primary' text={t('postLabel')} />
						</Box>
					</Box>
				</>
			)}
		</>
	);
};
