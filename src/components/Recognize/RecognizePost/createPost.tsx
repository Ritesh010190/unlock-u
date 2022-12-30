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
import { getFinalRatingMasterData, saveEmployeesFinalRating } from '../../../action/perform';
import { showLoader } from '../../../action/common';
import { Enums } from '../../../config/enums';
import CkEditor from '../../Common/CkEditor/CkEditor';
import { MultiSelect } from '../../Admin/CommonComponent/MultiSelect';
import { NoSearchRecord } from '../../Admin/CommonComponent/NoSearchRecord';

export const CreatePost = (props: any) => {
	const { employeeAssessmentResponse } = props;
	const { userSelectedCycle, currentEngageTab, dashboardCurrentTab } = useSelector((state: any) => state.commonReducer);
	const { finalRatingMastreData, performanceCycle, employeeFinalRatingData } = useSelector(
		(state: any) => state.performReducer
	);
	const [finalRatingList, setFinalRatingList] = React.useState<any>([]);
	const dispatch = useDispatch();
	let userDetail = getUserDetails();
	const { t } = useTranslation();
	useEffect(() => {
		if (props.isFinalRating) {
			setOpen(true);
		}
	}, [props.isFinalRating]);

	useEffect(() => {
		if (props.isFinalRating && employeeFinalRatingData && employeeFinalRatingData.length) {
			setFinalRatingList(employeeFinalRatingData);
			dispatch(showLoader(false));
		}
	}, [employeeFinalRatingData]);

	useEffect(() => {
		if (props.isFinalRating && finalRatingMastreData && !finalRatingMastreData.length) {
			dispatch(getFinalRatingMasterData());
		}
	}, []);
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

	const [open, setOpen] = React.useState<Boolean>(false);
	const [openFinalRating, setOpenFinalRating] = React.useState<Boolean>(false);
	const [openSnapshot, setOpenSnapshot] = useState(false);
	const [selectedUser, setSelectedUser] = useState<any>(userDetail);
    
    useEffect(() => {
		//getAllRecognizePost();
	}, []);

	return (
		<Box className='recog-post-area'>
			<Box className='recog-post-left'></Box>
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
								// removedPlugins={enableTaggingWithImage}
								uploadImage={true}
							/>
						</Box>
					</Box>
					<Box className='recog-add-post-action'>
						<OKRButton className='btn-link' text={'Cancel'} />
						<OKRButton className='btn-primary' text={'Post'} />
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
