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
	ListItemIcon,
} from '@material-ui/core';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';
import { BottomArrowIcon, DeleteIcon, EditIcon } from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { getTime, getUserDetails, getUserName } from '../../../config/utils';
import { deleteCommentsPost, getCommentsList, saveCommentsPost, saveRecognizePost } from '../../../action/recognize';
import { showLoader } from '../../../action/common';
import { Enums } from '../../../config/enums';
import CkEditor from '../../Common/CkEditor/CkEditor';
import { enableTaggingWithImage } from '../../Common/CkEditor/CkEditorEnums';
import { searchEmployee } from '../../../action/search';
import { RecognizePostBadges } from '../RecognizePostBadges/RecognizePostBadges';
import { PopperMenu } from '../../Admin/CommonComponent/PopperMenu';
import { useSnackbar } from 'notistack';
import { CreateCommentForm } from './CreateCommentForm';
import AlertDialog from '../../Common/Dialog';
import { getLocalStorageItem } from '../../../services/StorageService';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import LikeImg from '../../../images/Like.svg';
import { ReplyArrow } from '../../../config/svg/ArrowSvg';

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
	const loggedInUserDetail = getUserDetails();

	const [editCommentId, setEditEditId] = useState<number>(0);
	const [modalProps, setModalProps] = React.useState<any>({
		open: false,
		data: {},
	});
	let userDetail = getUserDetails();

	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	useEffect(() => {
		if (props.savedId > 0) {
			getComments(1, 99999);
		} else {
			getComments();
		}
	}, []);

	const getComments = async (pageIndex = 1, pageSize = 10) => {
		setEditEditId(0);
		const response: any = await dispatch(
			getCommentsList(`moduleDetailsId=${props.recognitionId}&pageIndex=${pageIndex}&pageSize=${pageSize}&moduleId=1`)
		);
		if (Boolean(response) && response.data.status === 200) {
			setPagingInfo(response.data.pagingInfo);
			if (response.data.pagingInfo?.pageIndex === 1) {
				setCommentsListData(response.data.entity.commentDetailResponses);
			} else {
				if (response.data.entity.commentDetailResponses && response.data.pagingInfo?.pageIndex > 1) {
					setCommentsListData([...commentsListData, ...response.data.entity.commentDetailResponses]);
				} else if (
					response.data.entity.commentDetailResponses === null ||
					response.data.entity.commentDetailResponses.length === 0
				) {
					setCommentsListData([]);
				}
			}

			//comment highlight
			let recognitionCommentHighlight: any = getLocalStorageItem('recognitionCommentHighlight');
			if (Boolean(recognitionCommentHighlight)) {
				recognitionCommentHighlight = JSON.parse(recognitionCommentHighlight);
				const selectedEl = document.getElementById(`${'commentPost-' + recognitionCommentHighlight.commentDetailsId}`);
				if (selectedEl) {
					selectedEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
				}
			}
		} else {
			enqueueSnackbar(t('someErrorOccurred'), {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};
	const handleDialogCancelClick = (e: any, type: any) => {
		if (type === 1) {
			handleConfirmClick();
		}
		setModalProps({
			open: false,
			data: {},
		});
	};
	const handleDeleteComment = (handleDeleteComment: any) => {
		setModalProps({
			open: true,
			data: handleDeleteComment,
		});
		handleClose();
	};
	const handleConfirmClick = async () => {
		let data = `commentDetailsId=${modalProps.data.commentDetailsId}`;
		const response: any = await dispatch(deleteCommentsPost(data));

		if (Boolean(response) && response.data.status === 200) {
			enqueueSnackbar(response?.data?.messageList?.messageSuccess, {
				variant: 'success',
				autoHideDuration: 5000,
			});
			props.getAllOrgRecognize(1, 10, props.isMyPost);
			getComments();
		} else {
			enqueueSnackbar(t('someErrorOccurred'), {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};
	const handleEditComment = (editCommentId: any) => {
		setEditEditId(editCommentId.commentDetailsId);
	};
	return (
		<>
			{editCommentId === 0 && (
				<Box className='recog-post-comment-list'>
					<Box className='recog-comment-top'>
						<Box className='recog-user-info'>
							<Box className='user-img'>
								{loggedInUserDetail && loggedInUserDetail.imagePath ? (
									<Avatar
										className='avatar-default'
										alt={`${loggedInUserDetail.firstName} ${loggedInUserDetail.lastName}`}
										src={loggedInUserDetail.imagePath}
									/>
								) : (
									<Avatar className='avatar-default'>
										{getUserName({
											firstName: loggedInUserDetail.firstName,
											lastName: loggedInUserDetail.lastName,
											fullName: loggedInUserDetail.fullname,
										})}
									</Avatar>
								)}
							</Box>
						</Box>
						<CreateCommentForm
							getComments={getComments}
							recognitionId={props.recognitionId}
							getAllOrgRecognize={props.getAllOrgRecognize}
							isMyPost={props.isMyPost}
						/>
					</Box>
				</Box>
			)}
			{commentsListData.length > 0 &&
				commentsListData.map((commentsData: any) => {
					return commentsData.commentDetailsId === editCommentId ? (
						<Box className='recog-post-comment-list'>
							<Box className='recog-comment-top'>
								<Box className='recog-user-info'>
									<Box className='user-img'>
										{commentsData && commentsData.imagePath ? (
											<Avatar
												className='avatar-default'
												alt={`${commentsData.firstName} ${commentsData.lastName}`}
												src={commentsData.imagePath}
											/>
										) : (
											<Avatar className='avatar-default'>
												{getUserName({
													firstName: commentsData.firstName,
													lastName: commentsData.lastName,
													fullName: commentsData.fullname,
												})}
											</Avatar>
										)}
									</Box>
								</Box>
								<CreateCommentForm
									getComments={getComments}
									commentsData={commentsData}
									recognitionId={props.recognitionId}
									getAllOrgRecognize={props.getAllOrgRecognize}
									isMyPost={props.isMyPost}
								/>
							</Box>
						</Box>
					) : (
						<Box className='recog-post-comment-list'>
							<Box className='recog-comment-top'>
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
									<Box
										className={`${
											props.savedId === commentsData.commentDetailsId
												? 'recog-post-box-inner highlight'
												: 'recog-post-box-inner'
										}`}
									>
										<Box className='recog-post-head'>
											<Box className='recog-post-head-left'>
												<Typography>{commentsData.fullName}</Typography>
												<Typography variant='h6' className='font-weight-normal'>
													{commentsData.updatedOn ? getTime(commentsData.updatedOn) : getTime(commentsData.createdOn)}{' '}
													{commentsData.isEdited ? `(${t('editedLabel')})` : ''}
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
																<ListItem
																	onClick={() => {
																		handleEditComment(commentsData);
																	}}
																>
																	<ListItemAvatar>
																		<EditIcon />
																	</ListItemAvatar>
																	<ListItemText primary={t('editLabel')} />
																</ListItem>

																<ListItem
																	onClick={() => {
																		handleDeleteComment(commentsData);
																	}}
																>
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
										<Box
											className='recog-post-content long-text'
											id={`${'commentPost-' + commentsData.commentDetailsId}`}
										>
											<Typography
												variant='h5'
												className='font-weight-normal'
												dangerouslySetInnerHTML={{ __html: commentsData.comments }}
											></Typography>
										</Box>
									</Box>
								</Box>
							</Box>
							<Box className='recog-comment-btm'>
								<Box className='recog-comment-btm-left'>
									<OKRButton
										className='like-btn btn-anim'
										icon={
											<AnimatedIcon
												className='like-animation-img'
												width='60'
												type='image/svg+xml'
												alt='No user'
												imagePath={LikeImg}
											/>
										}
										text={t('likeLevel')}
									/>
									<OKRButton className='reply-btn' text={t('reply')} />
								</Box>
								<Box className='recog-comment-btm-right'>
									<List disablePadding>
										<ListItem>
											<ListItemText primary={`6 ${t('likedLevel')}`} />
										</ListItem>

										<ListItem>
											<ListItemText primary={`5 ${t('Replies')}`} />
										</ListItem>
									</List>
								</Box>
							</Box>
							<Box className='recog-replies-trail'>
								<Box className='no-of-replies'>
									<OKRButton className='no-of-replies-btn' icon={<ReplyArrow />} text={`5 ${t('Replies')}`} />
								</Box>
								<Box className='recog-reply-list'>
									<Box className='recog-comment-top'>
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
											<Box
												className={`${
													props.savedId === commentsData.commentDetailsId
														? 'recog-post-box-inner highlight'
														: 'recog-post-box-inner'
												}`}
											>
												<Box className='recog-post-head'>
													<Box className='recog-post-head-left'>
														<Typography>{commentsData.fullName}</Typography>
														<Typography variant='h6' className='font-weight-normal'>
															{commentsData.updatedOn
																? getTime(commentsData.updatedOn)
																: getTime(commentsData.createdOn)}{' '}
															{commentsData.isEdited ? `(${t('editedLabel')})` : ''}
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
																		<ListItem
																			onClick={() => {
																				handleEditComment(commentsData);
																			}}
																		>
																			<ListItemAvatar>
																				<EditIcon />
																			</ListItemAvatar>
																			<ListItemText primary={t('editLabel')} />
																		</ListItem>

																		<ListItem
																			onClick={() => {
																				handleDeleteComment(commentsData);
																			}}
																		>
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
												<Box
													className='recog-post-content long-text'
													id={`${'commentPost-' + commentsData.commentDetailsId}`}
												>
													<Typography
														variant='h5'
														className='font-weight-normal'
														dangerouslySetInnerHTML={{ __html: commentsData.comments }}
													></Typography>
												</Box>
											</Box>
										</Box>
									</Box>
									<Box className='recog-comment-btm'>
										<Box className='recog-comment-btm-left'>
											<OKRButton
												className='like-btn btn-anim'
												icon={
													<AnimatedIcon
														className='like-animation-img'
														width='60'
														type='image/svg+xml'
														alt='Like'
														imagePath={LikeImg}
													/>
												}
												text={t('likeLevel')}
											/>
											<OKRButton className='reply-btn' text={t('reply')} />
										</Box>
										<Box className='recog-comment-btm-right'>
											<List disablePadding>
												<ListItem>
													<ListItemText primary={`6 ${t('likedLevel')}`} />
												</ListItem>
											</List>
										</Box>
									</Box>
								</Box>
								<Box className='recog-reply-list'>
									<Box className='recog-comment-top'>
										<Box className='recog-user-info'>
											<Box className='user-img'>
												{commentsData && commentsData.imagePath ? (
													<Avatar
														className='avatar-default'
														alt={`${commentsData.firstName} ${commentsData.lastName}`}
														src={commentsData.imagePath}
													/>
												) : (
													<Avatar className='avatar-default'>
														{getUserName({
															firstName: commentsData.firstName,
															lastName: commentsData.lastName,
															fullName: commentsData.fullname,
														})}
													</Avatar>
												)}
											</Box>
										</Box>
										<CreateCommentForm
											getComments={getComments}
											commentsData={commentsData}
											recognitionId={props.recognitionId}
											getAllOrgRecognize={props.getAllOrgRecognize}
											isMyPost={props.isMyPost}
										/>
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
			{modalProps.open && (
				<AlertDialog
					module='information'
					message={t('commentDelete')}
					handleCloseModal={handleDialogCancelClick}
					modalOpen={modalProps.open}
				/>
			)}
			{/* <OKRButton className='btn-small-text' text={t('viewMoreComments')} /> */}
		</>
	);
};
