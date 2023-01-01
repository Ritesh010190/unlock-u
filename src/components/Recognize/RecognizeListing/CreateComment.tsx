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
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';
import { BottomArrowIcon, DeleteIcon, EditIcon } from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { getTime, getUserDetails, getUserName } from '../../../config/utils';
import { getCommentsList, saveCommentsPost, saveRecognizePost } from '../../../action/recognize';
import { showLoader } from '../../../action/common';
import { Enums } from '../../../config/enums';
import CkEditor from '../../Common/CkEditor/CkEditor';
import { enableTaggingWithImage } from '../../Common/CkEditor/CkEditorEnums';
import { searchEmployee } from '../../../action/search';
import { RecognizePostBadges } from '../RecognizePostBadges/RecognizePostBadges';
import { PopperMenu } from '../../Admin/CommonComponent/PopperMenu';
import { useSnackbar } from 'notistack';

export const CreateComment = (props: any) => {
	const [anchorEl, setAnchorEl] = useState(null);
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);
	const { t } = useTranslation();
	const [open, setOpen] = useState<boolean>(false);
	const [postText, setPostText] = React.useState<any>('');
	const dispatch = useDispatch();
	const { enqueueSnackbar } = useSnackbar();
	const [commentsListData, setCommentsListData] = useState<any[]>([]);
	const [pagingInfo, setPagingInfo] = useState<any>({
		pageIndex: 1,
		pageSize: 10,
		totalPages: 1,
		totalRecords: 0,
	});
	const [imageList, setImageList] = useState<any[]>([]); // test
	let userDetail = getUserDetails();

	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	useEffect(() => {
		getComments();
	}, []);

	const saveComment = async () => {
		if (postText) {
			let data: any = {
				commentDetailsId: 0,
				comments: postText,
				moduleDetailsId: props.recognitionId,
				recognitionImageRequests: [],
			};
			imageList.forEach((value: any) => {
				if (postText.includes(value.filePath)) {
					data.recognitionImageRequests.push({
						fileName: value.fileName,
						guidFileName: value.filePath.substring(value.filePath.lastIndexOf('/') + 1),
					});
				}
			});
			let response: any = await dispatch(saveCommentsPost(data));
			if (response.data.status === Enums.STATUS_SUCCESS) {
				dispatch(showLoader(false));
				getComments();
				setPostText('');
			}
		}
	};
	const getComments = async (pageIndex = 1, pageSize = 10) => {
		const response: any = await dispatch(
			getCommentsList(`moduleDetailsId=${props.recognitionId}&pageIndex=${pageIndex}&pageSize=${pageSize}`)
		);
		if (Boolean(response) && response.data.status === 200) {
			console.log(response.data);
			setPagingInfo(response.data.pagingInfo);
			if (response.data.pagingInfo?.pageIndex === 1) {
				setCommentsListData(response.data.entity.commentDetailResponses);
			} else {
				if (response.data.entity.commentDetailResponses) {
					setCommentsListData([...commentsListData, ...response.data.entity.commentDetailResponses]);
				} else if (response.data.entity.commentDetailResponses === null) {
					setCommentsListData([]);
				}
			}
		} else {
			enqueueSnackbar(t('someErrorOccurred'), {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};

	return (
		<>
			<Box>
				{' '}
				<Box className='editior-pane'>
					<Box className='cfr-control-section' id='rteImage'>
						<CkEditor
							{...props}
							enableTagging={true}
							focusOnLoad={true}
							placeholder={''}
							handleEditorChange={(value: string) => {
								if (value && (value.trim() === '' || value.trim() === '<p></p>' || value.trim() === '<p><br></p>')) {
									setPostText('');
								} else {
									//setIsTaskEdited(true);
									setPostText(value);
								}
								//setEditorText(value);
							}}
							value={postText}
							setImageList={setImageList}
							imageList={imageList}
							uploadCase={'CONVERSATION'}
							uploadType={'3'}
							removedPlugins={enableTaggingWithImage}
							uploadImage={true}
						/>
					</Box>
				</Box>
			</Box>
			<Box className='recog-add-post-action'>
				<OKRButton className='btn-link' text={'Cancel'} />
				<OKRButton className='btn-primary' text={'Post'} handleClick={saveComment} disabled={!postText} />
			</Box>
			{commentsListData.length > 0 &&
				commentsListData.map((commentsData: any) => {
					return (
						<Box className='recog-post-comment-list'>
							<Box className='recog-user-info'>
								<Box className='user-img'>
									{commentsData?.imagePath ? (
										<Avatar src={commentsData?.imagePath} />
									) : (
										<Avatar>
											{getUserName({
												fullName: '',
												firstName: commentsData?.firstName,
												lastName: commentsData?.lastName,
											})}
										</Avatar>
									)}
								</Box>
							</Box>
							<Box className='recog-post-box'>
								<Box className='recog-post-box-inner'>
									<Box className='recog-post-head'>
										<Box className='recog-post-head-left'>
											<Typography>{commentsData.fullName}</Typography>
											<Typography variant='h6' className='font-weight-normal'>
												{getTime(commentsData.createdOn)}
											</Typography>
										</Box>
										<Box className='recog-post-head-right'>
											{commentsData.employeeId === userDetail.employeeId && (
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
											)}
										</Box>
									</Box>
									<Box className='recog-post-content'>
										<Typography
											variant='h5'
											className='font-weight-normal'
											dangerouslySetInnerHTML={{ __html: commentsData.comments }}
										></Typography>
									</Box>
								</Box>
							</Box>
						</Box>
					);
				})}
			{pagingInfo?.totalPages > 1 && pagingInfo?.totalPages !== pagingInfo.pageIndex && (
				<List className='load-more-ul' disablePadding>
					<ListItem className='load-more'>
						<OKRButton
							handleClick={(e) => {
								getComments(pagingInfo.pageIndex + 1 || 1, 10);
							}}
							className={`load-more-btn btn-small-text`}
							text={t('viewMoreComments')}
						/>
					</ListItem>
				</List>
			)}
			{/* <OKRButton className='btn-small-text' text={t('viewMoreComments')} /> */}
		</>
	);
};
