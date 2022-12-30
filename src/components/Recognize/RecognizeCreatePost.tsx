import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Avatar, Box } from '@material-ui/core';
import '../../styles/pages/recognize/recognition.scss';
import { MultiSelect } from '../Admin/CommonComponent/MultiSelect';
import { NoSearchRecord } from '../Admin/CommonComponent/NoSearchRecord';
import CkEditor from '../Common/CkEditor/CkEditor';
import { enableTaggingWithImage } from '../Common/CkEditor/CkEditorEnums';
import { OKRButton } from '../Common/OKRButton';
import { RecognizePostBadges } from './RecognizePostBadges';

export const RecognizeCreatePost = (props: any) => {
	const { t } = useTranslation();
	const { editorText = '', setImageList, imageList, uploadCase } = props;

	const userNames = [
		'Oliver Hansen',
		'Van Henry',
		'April Tucker',
		'Ralph Hubbard',
		'Omar Alexander',
		'Carlos Abbott',
		'Miriam Wagner',
		'Bradley Wilkerson',
		'Virginia Andrews',
		'Kelly Snyder',
	];
	return (
		<Box className='recog-create-post-wall'>
			<Box className='recog-user-info'>
				<Box className='user-img'>
					<Avatar />
				</Box>
			</Box>
			<Box className='recog-create-post'>
				<Box className='recog-user-search'>
					<MultiSelect
						isMulti={false}
						optionsList={userNames}
						placeHolder={t('recognizePostPlaceholder')}
						noOptionsMessage={<NoSearchRecord />}
						closeMenuOnSelect={true}
						labelTemplate={'avatarLabel'}
						selectClassName={'select-search-dropdown select-search-icon'}
						selectClassNamePrefix={'react-select'}
					/>
				</Box>
				<RecognizePostBadges />
				<Box className='editior-pane'>
					<Box className='cfr-control-section' id='rteImage'>
						<CkEditor
							{...props}
							//enableTagging={true}
							focusOnLoad={true}
							//toolbarSettings={toolbarTaggingSettings}
							//placeholder={placeholderText}
							handleEditorChange={(value: string) => {}}
							//value={editorText}
							//setImageList={setImageList}
							//imageList={imageList}
							//uploadCase={uploadCase}
							removedPlugins={enableTaggingWithImage}
							//uploadImage={true}
						/>
					</Box>
				</Box>
				<Box className='recog-add-post-action'>
					<OKRButton className='btn-link' text={'Cancel'} />
					<OKRButton className='btn-primary' text={'Post'} />
				</Box>
			</Box>
		</Box>
	);
};
