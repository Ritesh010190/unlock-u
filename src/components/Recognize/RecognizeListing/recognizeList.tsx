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
import { BottomArrowIcon, DeleteIcon, EditIcon } from '../../../config/svg/CommonSvgIcon';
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
import { PopperMenu } from '../../Admin/CommonComponent/PopperMenu';
import { CommentIcon, LikeFilledIcon, LikeIcon } from '../../../config/svg/CommonSvg';

export const RecognizeList = (props: any) => {
	const [selectedUser, setSelectedUser] = React.useState<any>([]);
	const [postText, setPostText] = React.useState<any>('');
	const [anchorEl, setAnchorEl] = useState(null);
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);
	const dispatch = useDispatch();
	let userDetail = getUserDetails();
	const { t } = useTranslation();
	console.log(selectedUser);

	useEffect(() => {
		//getAllRecognizePost();
	}, []);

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
	const handleClose = () => {
		setAnchorEl(null);
	};

	return (
		<Box className='recog-post-area'>
							<Box className='my-post-filter-actions'>
								<Box className='my-post-switch'>
									<FormControlLabel
										control={<Switch name='isMyPostFilter' />}
										label={t('myPostsLevel')}
										labelPlacement='start'
									/>
								</Box>
							</Box>
							<Box className='recog-posts-list-area'>
								<Box className='recog-post-list'>
									<Box className='recog-user-info'>
										<Box className='user-img'>
											<Avatar />
										</Box>
									</Box>
									<Box className='recog-post-box'>
										<Box className='recog-post-box-inner'>
											<Box className='recog-post-head'>
												<Box className='recog-post-head-left'>
													<Typography>Cameron Williamson</Typography>
													<Typography variant='h6' className='font-weight-normal'>
														Yesterday 13:52
													</Typography>
												</Box>
												<Box className='recog-post-head-right'>
													<PopperMenu
														popperClassName={'popper-menu recog-post-popper-menu'}
														anchorEl={anchorEl}
														handleClose={handleClose}
														includeKebabMenu={true}
														menuClicked={popperMenuClicked}
														setPopperMenuClicked={setPopperMenuClicked}
														{...props}
														children={
															<>
																<ListItem>
																	<ListItemAvatar>
																		<EditIcon />
																	</ListItemAvatar>
																	<ListItemText primary={t('editLabel')} />
																</ListItem>

																<ListItem>
																	<ListItemAvatar>
																		<DeleteIcon />
																	</ListItemAvatar>
																	<ListItemText primary={t('delete')} />
																</ListItem>
															</>
														}
													/>
												</Box>
											</Box>
											<Box className='recog-post-content'>
												<Typography variant='h5' className='font-weight-normal'>
													I want to thank you for always being willing to go the extra mile to deliver impeccable work.
													You are always proactive, accountable for your work, and willing to support those around you
													when needed.
												</Typography>
											</Box>
											<Box className='recog-post-footer'>
												<Box className='recog-post-actions-left'>
													<OKRButton className='like-btn' icon={<LikeIcon />} />
													<OKRButton className='like-btn' icon={<LikeFilledIcon />} />
													<OKRButton className='comment-btn' icon={<CommentIcon />} text={t('commentLabel')} />
												</Box>
												<Box className='recog-post-actions-right'>
													<List disablePadding>
														<ListItem>
															<ListItemText primary={`7 ${t('likedLevel')}`} />
														</ListItem>
														<ListItem>
															<ListItemText primary={`10 ${t('commentsLabel')}`} />
														</ListItem>
													</List>
												</Box>
											</Box>
										</Box>
										<Box className='recog-post-note'>
											<Typography variant='h6' className='font-weight-normal'>
												Be the first to react
											</Typography>
										</Box>
									</Box>
								</Box>
						
		</Box>
		</Box>
	);
};
