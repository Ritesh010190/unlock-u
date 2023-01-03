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
	Collapse,
} from '@material-ui/core';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { DeleteIcon, EditIcon } from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { getTime, getUserDetails, getUserName } from '../../../config/utils';
import { deleteRecognizePost, getCommentsList, saveRecognizePost } from '../../../action/recognize';
import { showLoader } from '../../../action/common';
import { Enums } from '../../../config/enums';
import { searchEmployee } from '../../../action/search';
import { PopperMenu } from '../../Admin/CommonComponent/PopperMenu';
import { CommentIcon, LikeFilledIcon, LikeIcon } from '../../../config/svg/CommonSvg';
import { OKRPopper } from '../../Common/OKRPopper';
import rockStar from '../../../images/rockstar.svg';
import AlertDialog from '../../Common/Dialog';
import { useSnackbar } from 'notistack';
import { CreateComment } from './CreateComment';
import { CreatePost } from '../RecognizePost/createPost';
import noRecognitionPost from '../../../images/no-recognition-post.svg';

export const RecognizeList = (props: any) => {
	const [selectedUser, setSelectedUser] = React.useState<any>([]);
	const [postText, setPostText] = React.useState<any>('');
	const [anchorEl, setAnchorEl] = useState(null);
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);
	const dispatch = useDispatch();
	let userDetail = getUserDetails();
	const { t } = useTranslation();
	const [open, setOpen] = useState<boolean>(false);
	const [modalProps, setModalProps] = React.useState<any>({
		open: false,
		data: {},
	});
	const { enqueueSnackbar } = useSnackbar();

	const [checked, setChecked] = useState(false);
	const [commentRecognizationId, setCommentRecognizationId] = useState<number>(0);
	const [editRecognizationId, setEditRecognizationId] = useState<number>(0);
	const [recognizeListData, setRecognizeListData] = useState<any[]>([]);
	const { recognizePostResponse, recognizeBadgesMapping, recognizePagingInfo } = useSelector(
		(state: any) => state.recognizeReducer
	);

	useEffect(() => {
		if (recognizePagingInfo?.pageIndex === 1) {
			setRecognizeListData(recognizePostResponse);
		} else {
			if (recognizePostResponse) {
				setRecognizeListData([...recognizeListData, ...recognizePostResponse]);
			} else if (recognizePostResponse === null) {
				setRecognizeListData([]);
			}
		}
	}, [recognizePostResponse]);

	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	const handleCloseMenu = () => {
		setAnchorEl(null);
	};
	const handleChange = () => {
		setChecked((prev) => !prev);
	};

	const toggleMyPost = (event: any) => {
		props.getAllOrgRecognize(1, 10, event.target.checked);
	};
	const handleConfirmClick = async () => {
		let data = `recognitionId=${modalProps.data.recognitionId}`;
		const response: any = await dispatch(deleteRecognizePost(data));

		if (Boolean(response) && response.data.status === 200) {
			enqueueSnackbar(t('conversationDeleted'), {
				variant: 'success',
				autoHideDuration: 5000,
			});
			props.getAllOrgRecognize(1, 10, props.isMyPost);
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
	const handleDeleteRecognize = (handleDeleteRecognize: any) => {
		setModalProps({
			open: true,
			data: handleDeleteRecognize,
		});
		handleClose();
	};
	const handleEditRecognize = (editRecognize: any) => {
		setEditRecognizationId(editRecognize.recognitionId);
	};

	const getBadgeIcon = (item: any) => {
		if (
			item.recognitionCategoryId &&
			Object.keys(recognizeBadgesMapping).length > 0 &&
			recognizeBadgesMapping[item.recognitionCategoryId]
		) {
			return (
				<img
					className='post-with-badge'
					alt={recognizeBadgesMapping[item.recognitionCategoryId].name}
					src={recognizeBadgesMapping[item.recognitionCategoryId].imageFilePath}
				/>
			);
		}
		return <img className='post-with-badge' alt='Rockstar' src={rockStar} />;
	};

	const editSubmit = () => {
		props.getAllOrgRecognize();
		setEditRecognizationId(0);
	};

	const getComments = async (data: any) => {
		setCommentRecognizationId(data.recognitionId);
	};
	return (
		<>
			<Box className='my-post-filter-actions'>
				{props.canEdit && (
					<Box className='my-post-switch'>
						<FormControlLabel
							control={<Switch name='isMyPostFilter' onChange={toggleMyPost} />}
							label={t('myPostsLevel')}
							labelPlacement='start'
						/>
					</Box>
				)}
			</Box>
			<Box className='recog-posts-list-area'>
				{recognizeListData &&
					recognizeListData.length > 0 &&
					recognizeListData.map((recognizeData: any) =>
						editRecognizationId === recognizeData.recognitionId ? (
							<CreatePost getAllOrgRecognize={editSubmit} recognizeData={recognizeData} />
						) : (
							<Box className='recog-post-list'>
								<Box className='recog-user-info'>
									<Box className='user-img'>
										{recognizeData?.senderImagePath ? (
											<Avatar src={recognizeData?.senderImagePath} />
										) : (
											<Avatar>
												{getUserName({
													fullName: '',
													firstName: recognizeData?.senderFirstName,
													lastName: recognizeData?.senderLastName,
												})}
											</Avatar>
										)}
									</Box>
								</Box>
								<Box className='recog-post-box'>
									<Box className='recog-post-box-inner'>
										<Box className='recog-post-head'>
											<Box className='recog-post-head-left'>
												<Typography dangerouslySetInnerHTML={{ __html: recognizeData.headlines }}></Typography>
												<Typography variant='h6' className='font-weight-normal'>
													{getTime(recognizeData.createdOn)}
												</Typography>
											</Box>
											<Box className='recog-post-head-right'>
												{recognizeData.senderEmployeeId === userDetail.employeeId && (
													<PopperMenu
														popperClassName={'popper-menu recog-post-popper-menu'}
														anchorEl={anchorEl}
														handleClose={handleCloseMenu}
														includeKebabMenu={true}
														menuClicked={popperMenuClicked}
														setPopperMenuClicked={setPopperMenuClicked}
														{...props}
														children={
															<>
																<ListItem
																	onClick={() => {
																		handleEditRecognize(recognizeData);
																	}}
																>
																	<ListItemAvatar>
																		<EditIcon />
																	</ListItemAvatar>
																	<ListItemText primary={t('editLabel')} />
																</ListItem>

																<ListItem
																	onClick={() => {
																		handleDeleteRecognize(recognizeData);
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
										<Box className='recog-post-content long-text'>
											{getBadgeIcon(recognizeData)}
											<Typography
												variant='h5'
												className='font-weight-normal'
												dangerouslySetInnerHTML={{ __html: recognizeData.message }}
											></Typography>
										</Box>
										<Box className='recog-post-footer'>
											<Box className='recog-post-actions-left'>
												{!recognizeData.isLiked ? (
													<OKRButton className='like-btn' icon={<LikeIcon />} />
												) : (
													<OKRButton className='like-btn' icon={<LikeFilledIcon />} />
												)}
												<OKRButton
													className='comment-btn'
													icon={<CommentIcon />}
													text={t('commentLabel')}
													handleClick={() => {
														getComments(recognizeData);
													}}
												/>
											</Box>
											<Box className='recog-post-actions-right'>
												<List disablePadding>
													{recognizeData.isLiked && (
														<ListItem
															aria-owns={open ? 'mouse-over-popover' : undefined}
															aria-haspopup='true'
															onMouseOver={handleOpen}
															onMouseLeave={handleClose}
														>
															<ListItemText primary={`${recognizeData.totalLikeCount} ${t('likedLevel')}`} />
														</ListItem>
													)}
													<ListItem>
														<ListItemText primary={`${recognizeData.totalCommentCount} ${t('commentsLabel')}`} />
													</ListItem>
												</List>
												{open && (
													<OKRPopper
														{...props}
														children={
															<>
																<List>
																	<ListItem>
																		<Box className='user-info'>
																			<Box className='user-img'>
																				<Avatar className='avatar-default'>RS</Avatar>
																			</Box>
																			<Box className='user-info-details'>
																				<Typography>Ritesh Shrivastava</Typography>
																				<Typography variant='h6'>Designation</Typography>
																			</Box>
																		</Box>
																	</ListItem>
																	<ListItem>
																		<Box className='user-info'>
																			<Box className='user-img'>
																				<Avatar className='avatar-default'>AJ</Avatar>
																			</Box>
																			<Box className='user-info-details'>
																				<Typography>Aashish Juyal</Typography>
																				<Typography variant='h6'>Designation</Typography>
																			</Box>
																		</Box>
																	</ListItem>
																</List>
															</>
														}
														openPopper={open}
														anchorEl={anchorEl}
														setOpenPopper={setOpen}
														setAnchorEl={setAnchorEl}
														popperContainer={true}
														popperClassName={'recog-liked-by-dropdown'}
														popperPlacement={'bottom'}
														handlePopperClose={handleClose}
													/>
												)}
											</Box>
										</Box>
									</Box>
									{recognizeData.totalLikeCount.length === 0 && (
										<Box className='recog-post-note'>
											<Typography variant='h6' className='font-weight-normal'>
												Be the first to react
											</Typography>
										</Box>
									)}
									<Collapse
										className='recog-post-comments-trail'
										in={recognizeData.recognitionId === commentRecognizationId}
									>
										{recognizeData.recognitionId === commentRecognizationId && (
											<CreateComment recognitionId={recognizeData.recognitionId} />
										)}
									</Collapse>
								</Box>
							</Box>
						)
					)}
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
									I want to thank you for always being willing to go the extra mile to deliver impeccable work. You are
									always proactive, accountable for your work, and willing to support those around you when needed.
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
					</Box>
				</Box>
			</Box>

			{recognizePagingInfo?.totalPages > 1 && recognizePagingInfo?.totalPages !== props.pageIndex && (
				<List className='load-more-ul' disablePadding>
					<ListItem className='load-more'>
						<OKRButton
							handleClick={(e) => {
								props.getAllOrgRecognize(props.pageIndex + 1 || 1, 10, props.isMyPost);
							}}
							className={`load-more-btn`}
							text={t('loadMore')}
						/>
					</ListItem>
				</List>
			)}
			<Box className='welcome-content'>
				<Box textAlign='center'>
					<Typography variant='h2'>{t('noDataYetInTheOrg')}</Typography>
					<img width='352' alt={t('noDataYetInTheOrg')} src={noRecognitionPost} />
				</Box>
			</Box>
			<Box className='welcome-content'>
				<Box textAlign='center'>
					<Typography variant='h2'>{t('noDataForSelfView')}</Typography>
					<Typography>{t('noDataForSelfViewSubText')}</Typography>
					<img width='352' alt={t('noDataForSelfView')} src={noRecognitionPost} />
				</Box>
			</Box>
			<Box className='welcome-content'>
				<Box textAlign='center'>
					<Typography variant='h2'>{t('noDataForPeopleView')}</Typography>
					<img width='352' alt={t('noDataForPeopleView')} src={noRecognitionPost} />
				</Box>
			</Box>
			{modalProps.open && (
				<AlertDialog
					module='information'
					message={t('deletePost')}
					handleCloseModal={handleDialogCancelClick}
					modalOpen={modalProps.open}
				/>
			)}
		</>
	);
};
