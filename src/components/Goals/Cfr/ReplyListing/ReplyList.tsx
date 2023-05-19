import { Box, Avatar, List, ListItem, ListItemAvatar, ListItemText, Typography, Tooltip } from '@material-ui/core';
import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { DeleteIcon, EditIcon } from '../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { getTime, getUserDetails, getUserName } from '../../../../config/utils';
import {
	deleteCommentsPost,
	getCommentsList,
	getConversationReplyList,
	getLikesList,
	likeRecognization,
} from '../../../../action/recognize';
import { PopperMenu } from '../../../Admin/CommonComponent/PopperMenu';
import { useSnackbar } from 'notistack';
import { CreateReply } from './CreateReply';
import AlertDialog from '../../../Common/Dialog';
import { getLocalStorageItem } from '../../../../services/StorageService';
import { AnimatedIcon } from '../../../Common/AnimatedIcon';
import LikeImg from '../../../../images/Like.svg';
import { ReadMore } from '../ReadMore';
import { KebabIcon } from '../../../../config/svg/CommonSvg';
import { Enums } from '../../../../config/enums';
import { likeConversation } from '../../../../action/cfr';

export const ReplyList = (props: any) => {
	const {
		conversationId,
		commentsData,
		updateCount,
		showReplyBox,
		setShowReplyBox,
		setReplyHighlight,
		replyHighlight,
		getSourceId,
		setShowDialog,
		setIsTaskEdited,
		isTaskEdited,
	} = props;
	const [anchorEl, setAnchorEl] = useState(null);
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);
	const { t } = useTranslation();
	const [open, setOpen] = useState<boolean>(false);
	const [openLike, setOpenLike] = useState<boolean>(false);
	const [apiLoading, setApiLoading] = useState<boolean>(false);
	const [editedConversation, setEditedConversation] = useState<any>({});
	const [conversationAction, setconversationAction] = useState<any>('');
	const [openDeleteDialog, setOpenDeleteDialog] = React.useState<boolean>(false);

	const [postText, setPostText] = React.useState<any>('');
	const dispatch = useDispatch();
	const { enqueueSnackbar } = useSnackbar();
	const [replyListData, setReplyListData] = useState<any[]>([]);
	const [replyUser, setReplyUser] = useState<any>(commentsData);
	const [likedId, setLikedId] = useState<number>(0);

	const [pagingInfo, setPagingInfo] = useState<any>({
		pageIndex: 1,
		pageSize: 5,
		totalPages: 1,
		totalRecords: 0,
	});
	const loggedInUserDetail = getUserDetails();
	const [likeAnimation, setLikeAnimation] = useState<number>(0);
	const [editCommentId, setEditEditId] = useState<number>(0);
	const [likeData, setLikeData] = useState<any[]>([]);
	const [savedId, setSavedId] = useState(0);
	const [clickedData, setClickedData] = useState<any>({});

	let userDetail = getUserDetails();

	useEffect(() => {
		if (replyHighlight) {
			getReplies(1, 99999);
			setReplyHighlight(false);
		} else {
			getReplies();
		}
	}, []);

	const getReplies = async (pageIndex = 1, pageSize = 5) => {
		setEditEditId(0);
		setApiLoading(true);
		const response: any = await dispatch(
			getConversationReplyList(`conversationId=${conversationId}&pageIndex=${pageIndex}&pageSize=${pageSize}`)
		);
		if (Boolean(response) && response.data.status === 200) {
			setPagingInfo(response.data.pagingInfo ? response.data.pagingInfo : pagingInfo);
			if (response.data.pagingInfo?.pageIndex === 1) {
				setReplyListData(response.data.entityList);
			} else {
				if (response.data.entityList && response.data.pagingInfo?.pageIndex > 1) {
					setReplyListData([...replyListData, ...response.data.entityList]);
				} else if (response.data.entityList === null || response.data.entityList.length === 0) {
					setReplyListData([]);
				}
			}

			//comment highlight
			let recognitionCommentHighlight: any = getLocalStorageItem('recognitionCommentHighlight');

			if (Boolean(recognitionCommentHighlight)) {
				recognitionCommentHighlight = JSON.parse(recognitionCommentHighlight);
				setSavedId(recognitionCommentHighlight.replyDetailsId);
				const selectedEl = document.getElementById(`${'commentPost-' + recognitionCommentHighlight.replyDetailsId}`);
				if (selectedEl) {
					selectedEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
				}
			}
			setApiLoading(false);
			if (showReplyBox) {
				scrollTo('create-reply-box');
				//setShowReplyBox(false);
			}

			setTimeout(() => {
				setSavedId(0);
			}, 7000);
		} else {
			setApiLoading(false);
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
		setOpenDeleteDialog(!openDeleteDialog);
		setEditedConversation({});
		setconversationAction('');
	};
	const handleConfirmClick = async () => {
		let data = `conversationId=${editedConversation.conversationId}`;
		const deleteTaskResponse = await props.deleteConversation(data);
		if (Boolean(deleteTaskResponse) && deleteTaskResponse.data.status === 200) {
			updateCount(props.conversationId, false, 'comment');
			getReplies(1, pagingInfo.pageIndex * 5);
		} else {
			enqueueSnackbar(t('someErrorOccurred'), {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};

	const likeReplyList = async (conversation: any, like: any) => {
		setLikeAnimation(conversation.conversationId);
		let payload = {
			conversationId: conversation.conversationId,
			employeeId: loggedInUserDetail.employeeId,
			isActive: !conversation.isLiked,
			ModuleDetailsId: conversation.conversationId,
			ModuleId: 1,
		};
		let response: any = await dispatch(likeConversation(payload));
		if (response.data.status === Enums.STATUS_SUCCESS) {
			let counter = like ? 1 : -1;
			let replyListDataCopy = replyListData.map((listData: any) => listData);
			const index = replyListDataCopy.findIndex(
				(listData: any) => conversation.conversationId === listData.conversationId
			);
			if (index > -1) {
				replyListDataCopy[index].isLiked = like;
				replyListDataCopy[index].totalLikeCount += counter;
				if (like) {
					replyListDataCopy[index].conversationReactions.push({
						fullName: loggedInUserDetail.firstName + ' ' + loggedInUserDetail.lastName,
						employeeId: loggedInUserDetail.employeeId,
					});
				} else {
					var indexC = replyListDataCopy[index].conversationReactions.findIndex(
						(x: any) => x.employeeId === loggedInUserDetail.employeeId
					);
					if (indexC !== -1) {
						replyListDataCopy[index].conversationReactions.splice(indexC, 1);
					}
				}
			}
			setReplyListData(replyListDataCopy);
		} else {
			enqueueSnackbar(response?.data?.messageList.message, {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};

	const handleOpen = async (event: any, item: any) => {
		console.log('infdnfd');
		setAnchorEl(event.currentTarget);
		setOpenLike(true);
		setLikedId(item.conversationId);
	};
	const handleClose = () => {
		setOpenLike(false);
		setAnchorEl(null);
		setLikeData([]);
		setLikedId(0);
	};

	const scrollTo = (elementId: string) => {
		setTimeout(function () {
			let element = document.getElementById(elementId);
			let topPos = element?.offsetTop;
			topPos = topPos ? topPos - 100 : 0;
			if (element) {
				element.scrollIntoView({ behavior: 'smooth' });
				window.scroll({ top: topPos, behavior: 'smooth' });
			}
		}, 300);
	};

	const handleClick = (event: any, data: any) => {
		if (isTaskEdited === true) {
			setShowDialog(true);
		} else {
			setAnchorEl(anchorEl ? null : event.currentTarget);
			setOpen(true);
			setClickedData(data);
		}
	};

	const handleMenuClose = () => {
		setAnchorEl(null);
		setOpen(false);
		setClickedData({});
	};

	const editConversation = (conversation: any) => {
		handleMenuClose();
		setTimeout(function () {
			setEditedConversation(conversation);
		}, 200);
	};

	const handleDeleteConversation = (conversation: any) => {
		setEditedConversation(conversation);
		setOpenDeleteDialog(!openDeleteDialog);
		handleMenuClose();
		setconversationAction('delete');
	};

	return (
		<>
			{replyListData.length > 0 &&
				replyListData.map((item: any) => {
					return (
						<>
							<Box className='comment-section'>
								<Box className='cfr-list-inner'>
									<Box className='cfr-list-content'>
										<Typography className='author-name'>{item.fullName}</Typography>
										<Box className='timestamp'>
											<Typography variant='body2'>{getTime(item.createdOn)}</Typography>{' '}
											{item.isEdited ? <Typography variant='body2'>{t('editedLabel')}</Typography> : <></>}
										</Box>
										<Box className='collapse-content'>
											{editCommentId && item.conversationId === editCommentId /*&&
									conversationAction !== 'delete'*/ ? (
												<> Edit </>
											) : (
												<ReadMore {...props} text={item.description} isHtmlContent={true} />
											)}
										</Box>
									</Box>
									{loggedInUserDetail.employeeId === item.createdBy && (
										<OKRButton
											title={t('moreOptions')}
											className={`menu-btn ${
												open && clickedData.conversationId === item.conversationId ? 'active' : ''
											}`}
											handleClick={(e: any) => {
												handleClick(e, item);
											}}
											icon={<KebabIcon />}
										/>
									)}
								</Box>
								<Box className='cfr-reply-action'>
									<Box className='cfr-reply-btm-left'>
										{!item.isLiked ? (
											<OKRButton
												className='like-btn'
												handleClick={() => {
													likeReplyList(item, true);
												}}
												title={
													item.conversationReactions.length > 0 ? (
														<List disablePadding>
															{item.conversationReactions.map((element: any) => {
																return <ListItem>{element.fullName}</ListItem>;
															})}
														</List>
													) : undefined
												}
												text={t('likeLevel')}
											/>
										) : (
											<Box className='like-filled-btn'>
												<OKRButton
													className={`like-btn ${likeAnimation === item.conversationId ? 'btn-anim' : ''}`}
													icon={
														<>
															{likeAnimation === item.conversationId && (
																<AnimatedIcon
																	className='like-animation-img'
																	width='60'
																	type='image/svg+xml'
																	alt='No user'
																	imagePath={LikeImg}
																/>
															)}
														</>
													}
													title={
														item.conversationReactions.length > 0 ? (
															<List disablePadding>
																{item.conversationReactions.map((element: any) => {
																	return <ListItem>{element.fullName}</ListItem>;
																})}
															</List>
														) : undefined
													}
													text={<span className='remove-img'>{t('likedLevel1')}</span>}
													handleClick={() => {
														likeReplyList(item, false);
														setLikeAnimation(0);
													}}
												/>
											</Box>
										)}

										<OKRButton
											className='reply-btn'
											text={t('reply')}
											handleClick={() => {
												if (item.employeeId === loggedInUserDetail.employeeId) {
													setReplyUser(null);
												} else {
													setReplyUser(item);
													scrollTo('create-reply-box');
													//setShowReplyBox(true);
												}
											}}
										/>
									</Box>
									<Box className='cfr-reply-btm-right'>
										<List disablePadding>
											{
												<ListItem
													aria-owns={open ? 'mouse-over-popover' : undefined}
													aria-haspopup='true'
													onMouseEnter={(e: any) => {
														item.totalLikeCount > 0 && handleOpen(e, item);
													}}
													onMouseLeave={handleClose}
													className={item.totalLikeCount > 0 ? 'active' : ''}
												>
													<ListItemText
														className={item.totalLikeCount > 0 ? 'like-popup' : ''}
														primary={`${item.totalLikeCount} ${item.totalLikeCount > 1 ? t('likedLevel') : t('likeLevel')}`}
													/>
													
													{openLike && item.conversationId === likedId && (
														<Box>
															<PopperMenu
																{...props}
																children={
																	<>
																		{item?.conversationReactions?.length > 0 &&
																			item.conversationReactions.map((likeList: any) => {
																				return (
																					<ListItem>
																						<Box className='user-info'>
																							<Box className='user-img'>
																								{likeList?.imagePath ? (
																									<Avatar src={likeList?.imagePath} />
																								) : (
																									<Avatar>
																										{getUserName({
																											fullName: '',
																											firstName: likeList?.firstName,
																											lastName: likeList?.lastName,
																										})}
																									</Avatar>
																								)}
																							</Box>
																							<Box className='user-info-details'>
																								{likeList?.fullName?.length > 30 ? (
																									<Tooltip title={likeList.fullName} arrow>
																										<Typography variant='subtitle2'>
																											{likeList?.fullName.substring(0, 30)}
																											...
																										</Typography>
																									</Tooltip>
																								) : (
																									<Typography>{likeList.fullName}</Typography>
																								)}

																								{likeList?.emailId?.length > 28 ? (
																									<Tooltip title={likeList.emailId} arrow>
																										<Typography variant='subtitle2'>
																											{likeList?.emailId.substring(0, 28)}
																											...
																										</Typography>
																									</Tooltip>
																								) : (
																									<Typography variant='subtitle2'>{likeList?.emailId}</Typography>
																								)}
																							</Box>
																						</Box>
																					</ListItem>
																				);
																			})}
																	</>
																}
																popperClassName={'conversation-drawer-like recog-liked-by-dropdown'}
																anchorEl={anchorEl}
																handleClose={handleClose}
																popperPlacement={'bottom'}
																open={openLike}
															/>
														</Box>
													)}
												</ListItem>
											}
										</List>
									</Box>
								</Box>
							</Box>
							{/* <Box className='comment-section'>
							<Box className='recog-comment-top'>
								<Box className='recog-user-info'>
									<Box className='user-img'>
										{replyData?.imagePath ? (
											<Avatar src={replyData?.imagePath} />
										) : (
											<Avatar>
												{getUserName({
													fullName: '',
													firstName: replyData?.firstName,
													lastName: replyData?.lastName,
												})}
											</Avatar>
										)}
									</Box>
								</Box>
								<Box className='recog-post-box'>
									<Box
										className={`${
											savedId === replyData.conversationId ? 'recog-post-box-inner highlight' : 'recog-post-box-inner'
										}`}
									>
										<Box className='recog-post-head'>
											<Box className='recog-post-head-left'>
												<Typography>{replyData.fullName}</Typography>
												<Typography variant='h6' className='font-weight-normal'>
													{replyData.updatedOn ? getTime(replyData.updatedOn) : getTime(replyData.createdOn)}{' '}
													{replyData.isEdited ? `(${t('editedLabel')})` : ''}
												</Typography>
											</Box>
											<Box className='recog-post-head-right'>
												
											</Box>
										</Box>
										<Box className='recog-post-content long-text' id={`${'commentPost-' + replyData.conversationId}`}>
											<Typography
												variant='h5'
												className='font-weight-normal'
												dangerouslySetInnerHTML={{ __html: replyData.description }}
											></Typography>
										</Box>
									</Box>
								</Box>
							</Box>
							<Box className='recog-comment-btm'>
								<Box className='recog-comment-btm-left'>
									{!replyData.isLiked ? (
										<OKRButton
											className='like-btn'
											handleClick={() => {
												likeReplyList(replyData, true);
											}}
											text={t('likeLevel')}
										/>
									) : (
										<Box className='like-filled-btn'>
											<OKRButton
												className={`like-btn ${likeAnimation === replyData.conversationId ? 'btn-anim' : ''}`}
												icon={
													<>
														{likeAnimation === replyData.conversationId && (
															<AnimatedIcon
																className='like-animation-img'
																width='60'
																type='image/svg+xml'
																alt='No user'
																imagePath={LikeImg}
															/>
														)}
													</>
												}
												text={<span className='remove-img'>{t('likedLevel1')}</span>}
												handleClick={() => {
													likeReplyList(replyData, false);
													setLikeAnimation(0);
												}}
											/>
										</Box>
									)}
									<OKRButton
										className='reply-btn'
										text={t('reply')}
										handleClick={() => {
											if (replyData.employeeId === loggedInUserDetail.employeeId) {
												setReplyUser(null);
											} else {
												setReplyUser(replyData);
												scrollTo('create-reply-box');
												//setShowReplyBox(true);
											}
										}}
									/>
								</Box>
								<Box className='recog-comment-btm-right'>
									<List disablePadding>
										{
											<ListItem
												aria-owns={open ? 'mouse-over-popover' : undefined}
												aria-haspopup='true'
												onMouseEnter={(e: any) => {
													replyData.totalLikeCount > 0 && handleOpen(e, replyData);
												}}
												onMouseLeave={handleClose}
												className={replyData.totalLikeCount > 0 ? 'active' : ''}
											>
												<ListItemText
													className={replyData.totalLikeCount > 0 ? 'like-popup' : ''}
													primary={`${replyData.totalLikeCount} ${
														replyData.totalLikeCount > 1 ? t('likedLevel') : t('likeLevel')
													}`}
												/>
												{open && replyData.conversationId === likedId && (
													<Box>
														<PopperMenu
															{...props}
															children={
																<>
																	{likeData.length > 0 &&
																		likeData.map((likeList: any) => {
																			return (
																				<ListItem>
																					<Box className='user-info'>
																						<Box className='user-img'>
																							{likeList?.imagePath ? (
																								<Avatar src={likeList?.imagePath} />
																							) : (
																								<Avatar>
																									{getUserName({
																										fullName: '',
																										firstName: likeList?.firstName,
																										lastName: likeList?.lastName,
																									})}
																								</Avatar>
																							)}
																						</Box>
																						<Box className='user-info-details'>
																							{likeList.fullName.length > 30 ? (
																								<Tooltip title={likeList.fullName} arrow>
																									<Typography variant='subtitle2'>
																										{likeList.fullName.substring(0, 30)}
																										...
																									</Typography>
																								</Tooltip>
																							) : (
																								<Typography>{likeList.fullName}</Typography>
																							)}

																							{likeList.emailId.length > 28 ? (
																								<Tooltip title={likeList.emailId} arrow>
																									<Typography variant='subtitle2'>
																										{likeList.emailId.substring(0, 28)}
																										...
																									</Typography>
																								</Tooltip>
																							) : (
																								<Typography variant='subtitle2'>{likeList.emailId}</Typography>
																							)}
																						</Box>
																					</Box>
																				</ListItem>
																			);
																		})}
																</>
															}
															popperClassName={'recog-liked-by-dropdown'}
															anchorEl={anchorEl}
															handleClose={handleClose}
															popperPlacement={'bottom'}
															open={open}
														/>
													</Box>
												)}
											</ListItem>
										}
									</List>
								</Box>
							</Box>
						</Box> */}
						</>
					);
				})}

			<PopperMenu
				anchorEl={anchorEl}
				open={open}
				handleClose={handleClose}
				popperClassName={'popper-menu popper-menu-type2 popper-cfr-menu'}
				{...props}
				children={
					<>
						<ListItem
							onClick={() => {
								editConversation(clickedData);
							}}
						>
							<ListItemAvatar>
								<EditIcon />
							</ListItemAvatar>

							<ListItemText primary={t('editCommentLabel')} />
						</ListItem>
						<ListItem
							onClick={() => {
								handleDeleteConversation(clickedData);
							}}
						>
							<ListItemAvatar>
								<DeleteIcon />
							</ListItemAvatar>
							<ListItemText primary={t('delete')} />
						</ListItem>
					</>
				}
			></PopperMenu>
			{editCommentId === 0 && !apiLoading && (
				<>
					<Box className='cfr-reply-list-info'>
						<Box className='cfr-reply-list-content'>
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

							<Box className='comment-section'>
								<CreateReply
									getReplies={getReplies}
									conversationId={props.conversationId}
									replyUser={replyUser}
									updateCount={updateCount}
									replyPageIndex={pagingInfo.pageIndex}
									getSourceId={getSourceId}
								/>
							</Box>
						</Box>
					</Box>
				</>
			)}

			<Box className='load-more-area'>
				{pagingInfo?.totalPages > 1 && pagingInfo?.totalPages !== pagingInfo.pageIndex && (
					<Box className='load-more'>
						<OKRButton
							handleClick={(e) => {
								getReplies(pagingInfo.pageIndex + 1 || 1, 5);
							}}
							className={`load-more-btn btn-small-text`}
							text={t('viewMoreReply')}
						/>
					</Box>
				)}
				<Box className='view-less'>
					<OKRButton
						handleClick={() => {
							props.setReplyCommentId(0);
						}}
						className={`load-more-btn btn-small-text`}
						text={t('hideReply')}
					/>
				</Box>
			</Box>

			{openDeleteDialog && (
				<AlertDialog
					module='information'
					message={t('deleteConversationPrompt')}
					handleCloseModal={handleDialogCancelClick}
					modalOpen={openDeleteDialog}
				/>
			)}
		</>
	);
};
