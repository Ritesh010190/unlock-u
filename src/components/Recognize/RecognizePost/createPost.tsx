import {
	Box,
	Avatar,
	FormControlLabel,
	Link,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Switch,
	Typography,
} from '@material-ui/core';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
	CommittedColoredIcon,
	FinalAssessmentIcon,
	ManagerAssessmentIcon,
	PerformanceIcon,
	SelfAssessmentIcon,
} from '../../../config/svg/AssessmentSvg';
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';
import { BottomArrowIcon } from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { getUserDetails } from '../../../config/utils';
import { saveRecognizePost } from '../../../action/recognize';
import { showLoader } from '../../../action/common';
import { Enums } from '../../../config/enums';
import CkEditor from '../../Common/CkEditor/CkEditor';
import { MultiSelect } from '../../Admin/CommonComponent/MultiSelect';
import { NoSearchRecord } from '../../Admin/CommonComponent/NoSearchRecord';
import { toolbarTaggingSettings } from '../../Admin/CommonComponent/SfEditor/SfEditorEnum';
import { enableTaggingWithImage } from '../../Common/CkEditor/CkEditorEnums';
import { searchEmployee } from '../../../action/search';
import { EmployeeSearch } from './EmployeeSearch';
import { RecognizePostBadges } from '../RecognizePostBadges/RecognizePostBadges';

export const CreatePost = (props: any) => {
	const [selectedUser, setSelectedUser] = React.useState<any>([]);
	const [postText, setPostText] = React.useState<any>('');

	const dispatch = useDispatch();
	let userDetail = getUserDetails();
	const { t } = useTranslation();

	const searchCustomEmployee = (searchStr: string, page: number, pageSize: number) => {
		return dispatch(searchEmployee(searchStr, page, pageSize));
	};
	const savePost = async () => {
		let data = {
			recognitionId: 0,
			receiverId: selectedUser[0].employeeId,
			message: postText,
			isAttachment: false,
			recognitionCategoryTypeId: 0,
			recognitionCategoryId: 0,
			recognitionImageRequests: [],
		};
		let response: any = await dispatch(saveRecognizePost(data));
		if (response.data.status === Enums.STATUS_SUCCESS) {
			dispatch(showLoader(false));
			props.getAllOrgRecognize();
		}
	};

	return (
		/* 	<Box className='recog-post-area'>
			<Box className='recog-post-left'></Box>
			<Box className='recog-create-post-wall'>
				<Box className='recog-user-info'>
					<Box className='user-img'>
						<Avatar />
					</Box>
				</Box>
				<Box className='recog-create-post'>
					<Box className='recog-user-search'>
						<EmployeeSearch
							{...props}
							searchCustomEmployee={searchCustomEmployee}
							selectedUser={selectedUser}
							setSelectedUser={setSelectedUser}
						/>
					</Box>
					<Box className='editior-pane'>
						<Box className='cfr-control-section' id='rteImage'>
							<CkEditor
								{...props}
								enableTagging={true}
								focusOnLoad={true}
								placeholder={''}
								handleEditorChange={(value: string) => {
									if (value && (value.trim() === '' || value.trim() === '<p></p>' || value.trim() === '<p><br></p>')) {
										//setIsTaskEdited(false);
									} else {
										//setIsTaskEdited(true);
										setPostText(value);
									}
									//setEditorText(value);
								}}
								value={postText}
								//setImageList={setImageList}
								//imageList={imageList}
								//uploadCase={uploadCase}
								removedPlugins={enableTaggingWithImage}
								uploadImage={false}
							/>
						</Box>
					</Box>
					<Box className='recog-add-post-action'>
						<OKRButton className='btn-link' text={'Cancel'} />
						<OKRButton className='btn-primary' text={'Post'} handleClick={savePost} />
					</Box>
				</Box>
			</Box>
		</Box>

 */

		<Box className='recog-create-post-wall'>
			<Box className='recog-user-info'>
				<Box className='user-img'>
					<Avatar />
				</Box>
			</Box>
			<Box className='recog-create-post'>
				<Box className='recog-user-search'>
					<EmployeeSearch
						{...props}
						searchCustomEmployee={searchCustomEmployee}
						selectedUser={selectedUser}
						setSelectedUser={setSelectedUser}
					/>
				</Box>
				<RecognizePostBadges />
				<Box className='editior-pane'>
					<Box className='cfr-control-section' id='rteImage'>
						<CkEditor
							{...props}
							enableTagging={true}
							focusOnLoad={true}
							placeholder={''}
							handleEditorChange={(value: string) => {
								if (value && (value.trim() === '' || value.trim() === '<p></p>' || value.trim() === '<p><br></p>')) {
									//setIsTaskEdited(false);
								} else {
									//setIsTaskEdited(true);
									setPostText(value);
								}
								//setEditorText(value);
							}}
							value={postText}
							//setImageList={setImageList}
							//imageList={imageList}
							//uploadCase={uploadCase}
							removedPlugins={enableTaggingWithImage}
							uploadImage={false}
						/>
					</Box>
				</Box>
				<Box className='recog-add-post-action'>
					<OKRButton className='btn-link' text={'Cancel'} />
					<OKRButton className='btn-primary' text={'Post'} handleClick={savePost} />
				</Box>
			</Box>
		</Box>
	);
};
