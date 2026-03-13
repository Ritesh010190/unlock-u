import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CfrNoRecord } from '../CfrNoRecord';
import ConversationImg from '../../../../images/no-found-conversation.svg';
import { NativeChip as Chip, NativeTooltip as Tooltip } from '../../utils/NativeMui';
import { OKRButton } from '../../common/GoalsButton';
import { CommentIcon, KebabIcon, LikeFilledIcon, LikeIcon } from '../../../../config/svg/CommonSvg';
import { PopperMenu } from '../../common/GoalsPopperMenu';
import { DeleteIcon, EditIcon } from '../../../../config/svg/CommonSvgIcon';
import { ReadMore } from '../ReadMore';
import { AddText } from '../AddText';
import { useSnackbar } from 'notistack';
import { Enums } from '../../../../config/enums';
import {
	getCurrentUserDetails,
	getRandomBackgroundColor,
	getRandomColor,
	getTime,
	getUserDetails,
	getUserName,
	GAevent,
	isTrialVersion,
} from '../../../../config/utils';
import { EditConversations } from './EditConversations';
import AlertDialog from '../../common/GoalsDialog';
import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from '../../../../services/StorageService';
import { CreateComment } from '../../../Recognize/RecognizeListing/CreateComment';
import CkEditor from '../../../Common/CkEditor/CkEditor';
import { AnimatedIcon } from '../../../Common/AnimatedIcon';
import LikeImg from '../../../../images/Like.svg';
import { ReplyList } from '../ReplyListing/ReplyList';
import { ReplyArrow } from '../../../../config/svg/ArrowSvg';

export const Conversations: React.FC<any> = (props) => {
	const {
		tabSelected,
		okr,
		type,
		kr,
		conversationCount,
		setConversationCount,
		setLoader,
		// setIsCfrUpdated,
		setIsTaskEdited,
		isTaskEdited,
		isPastCycle,
		setUnsavedCfrProps,
		setHideBox,
		hideBox,
		userTagged,
		setUserTaggged,
		useStaticData = false,
		userListingData = [],
		highlightedConversation = 0,
	} = props;
	const [anchorEl, setAnchorEl] = useState(null);
	const [open, setOpen] = useState<boolean>(false);
	const [showEditor, setShowEditor] = useState(false);
	const [savedId, setSavedId] = useState(0);
	const [conversationContent, setConversationContent] = React.useState<string>('');
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const [clickedData, setClickedData] = useState<any>({});
	const [editedConversation, setEditedConversation] = useState<any>({});
	const [openDeleteDialog, setOpenDeleteDialog] = React.useState<boolean>(false);
	const [conversationAction, setconversationAction] = useState<any>('');
	const [imageList, setImageList] = useState<any[]>([]);
	const currentUser = getCurrentUserDetails();
	const loggedInUserDetail = getUserDetails();
	const [pageIndex, setPageIndex] = useState(1);
	const [showLoadMore, setShowLoadMore] = useState(false);
	const [listData, setListData] = useState<any[]>([]);
	const [disableBtn, setDisableBtn] = useState<boolean>(false);
	const [listPending, setListPending] = useState<boolean>(true);
	const [conversationReplyId, setConversationReplyId] = useState<number>(0);
	const [showReplyBox, setShowReplyBox] = useState<boolean>(false);
	let userDetail = getUserDetails();
	const [replyHighlight, setReplyHighlight] = useState(false);
	const [replyUser, setReplyUser] = useState<any>(null);
	const [likeAnimation, setLikeAnimation] = useState<number>(0);
	const [modalProps, setModalProps] = useState<any>({ open: false, event: {} });

	React.useEffect(() => {
		if (userTagged && userTagged.employeeId) {
			let userId = userTagged.firstName + '' + userTagged.lastName;
			setConversationContent(
				'<p><a class="mention tagged-name" data-mention="@' +
					userId +
					'" data-user-id="' +
					userTagged.employeeId +
					'" rel="' +
					userTagged.employeeId +
					'">@' +
					userId +
					'</a></p>'
			);
			setUserTaggged({});
			setShowEditor(true);
		}
	}, [userTagged]);
	useEffect(() => {
		if (highlightedConversation) {
			setSavedId(highlightedConversation);
			setTimeout(() => {
				setSavedId(0);
			}, 5000);
		}
	}, [highlightedConversation]);
	React.useEffect(() => {
		setListPending(true);
		getConversation();
	}, []);

	React.useEffect(() => {
		if (props.getConversationStatus === 'success') {
			setConversationCount(props.conversationList.pagingInfo ? props.conversationList.pagingInfo.totalRecords : 0);
			setPageIndex(props.conversationList.pagingInfo ? props.conversationList.pagingInfo.pageIndex : 1);
			if (
				props.conversationList.pagingInfo?.totalPages > 1 &&
				props.conversationList.pagingInfo?.totalPages > props.conversationList.pagingInfo?.pageIndex
			) {
				setShowLoadMore(true);
			} else {
				setShowLoadMore(false);
			}

			if (props.conversationList.pagingInfo?.pageIndex === 1) {
				setListData(props.conversationList.entityList);
				let conversationHighlight: any = getLocalStorageItem('conversationHighlight');
				if (Boolean(conversationHighlight)) {
					conversationHighlight = JSON.parse(conversationHighlight);
					if (conversationHighlight.conversationsReplyId > 0) {
						setReplyHighlight(true);
						setConversationReplyId(parseInt(conversationHighlight.conversationId));
					} else if (conversationHighlight.conversationId > 0) {
						setSavedId(parseInt(conversationHighlight.conversationId));
						setTimeout(() => {
							setSavedId(0);
							removeLocalStorageItem('conversationHighlight');
						}, 7000);
					}
				}
				setTimeout(() => {
					removeLocalStorageItem('isNoteRedirection');
					console.log('');
				}, 7000);
			} else {
				if (props.conversationList.entityList) {
					setListData([...listData, ...props.conversationList.entityList]);
				} else if (props.conversationList.entityList === null) {
					setListData([]);
				}
			}
			listPending && setListPending(false);
			setLoader(false);
			setIsTaskEdited(false);
		} else {
			// if (props.getConversationStatus === 'failed') {
			// 	getConversation();
			// 	setLoader(true);
			// }

			if (props.getConversationStatus === 'pending') {
				setLoader(true);
			}
		}
	}, [props.getConversationStatus]);

	React.useEffect(() => {
		if (showEditor === true) {
			setEditedConversation({});
		}
	}, [showEditor]);

	React.useEffect(() => {
		if (hideBox) {
			setHideBox(false);
			setShowReplyBox(false);
			setEditedConversation({});
			setClickedData({});
		}
	}, [hideBox]);

	const getSourceId = () => {
		let sourceId = 0;
		if (type === 1) {
			sourceId = okr.source ? okr.source : okr.goalObjectiveId;
		} else if (type === 2) {
			sourceId = kr.source ? kr.source : kr.goalKeyId;
		} else if (type === 3) {
			sourceId = kr.source ? kr.source : kr.goalKeyId;
		} else if (type === 4) {
			sourceId = kr.source ? kr.source : kr.taskId;
		} else if (type === 5) {
			sourceId = kr.source ? kr.source : kr.goalKeyId;
		}
		return sourceId;
	};

	const getConversation = (page = 1) => {
		let data = '';
		let sourceId = getSourceId();
		if (type === 1) {
			data = `goalTypeId=1&pageSize=10&pageIndex=${page}&goalSourceId=${sourceId}`;
		} else if (type === 2) {
			data = `goalTypeId=2&pageSize=10&pageIndex=${page}&goalSourceId=${sourceId}`;
		} else if (type === 3) {
			data = `goalTypeId=2&pageSize=10&pageIndex=${page}&goalSourceId=${sourceId}`;
		} else if (type === 4) {
			data = `goalTypeId=4&pageSize=10&pageIndex=${page}&goalSourceId=${sourceId}`;
		} else if (type === 5) {
			data = `goalTypeId=2&pageSize=10&pageIndex=${page}&goalSourceId=${sourceId}`;
		}
		props.getConversation(data);
	};

	const canEditOrModify = () => {
		if (currentUser) {
			return false;
		}
		return true;
	};

	const handleClick = (event: any, data: any) => {
		if (isTaskEdited) {
			setModalProps({ open: true, event: event });
		} else {
			setModalProps({ open: false, event: {} });
			setAnchorEl(anchorEl ? null : event.currentTarget);
			setOpen(true);
			setClickedData(data);
		}
	};

	const handleClose = () => {
		setAnchorEl(null);
		setOpen(false);
		setClickedData({});
	};

	const createConversation = (content = '', editedImageList = []) => {
		let payLoad: any = {
			description: conversationContent,
			goalTypeId: type !== 4 ? (type === 1 ? 1 : 2) : type,
			goalId: type === 1 ? okr.goalObjectiveId : type === 4 ? getSourceId() : kr.goalKeyId,
			assignedFiles: [],
			employeeTags: [],
			type: type !== 4 ? 1 : type,
			goalSourceId: getSourceId(),
		};
		if (type === 3) {
			//payLoad.id = 456;
		}
		if (editedConversation.conversationId) {
			payLoad = {
				description: content,
				conversationId: editedConversation.conversationId,
				assignedFiles: [],
				employeeTags: [],
				isActive: true,
				type: editedConversation.type,
				goalSourceId: getSourceId(),
			};
			saveConversation(payLoad, editedImageList);
		} else {
			isTrialVersion() && GAevent('ConversationSubmit', 'Clicked tick in Conversations to submit', 'Clicked on tick');
			saveConversation(payLoad, imageList);
		}
	};
	const saveConversation = async (payload: any, images: any[]) => {
		if (
			payload.description.trim() === '' ||
			payload.description.trim() === '<p></p>' ||
			payload.description.trim() === '<p><br></p>'
		) {
			return false;
		}
		const elem = document.createElement('span');
		elem.innerHTML = payload.description;
		let tagged = elem.getElementsByClassName('tagged-name');
		for (let i = 0; i < tagged.length; i++) {
			let employeeId: any = tagged[i].getAttribute('rel');
			if (employeeId) {
				let searchType = 1;
				if (employeeId.includes('_teamId')) {
					searchType = 2;
					employeeId = employeeId.replace('_teamId', '');
				}
				payload.employeeTags.push({
					id: parseInt(employeeId),
					searchType: searchType,
				});
			}
		}

		let imageData = elem.getElementsByTagName('img');
		images.forEach((value: any) => {
			if (payload.description.includes(value.filePath)) {
				payload.assignedFiles.push({
					storageFileName: value.filePath.substring(value.filePath.lastIndexOf('/') + 1),
					fileName: value.fileName,
					filePath: value.filePath,
				});
			}
		});
		let response: any = {};
		if (editedConversation.conversationId) {
			response = await props.UpdateConversation(payload);
		} else {
			response = await props.addConversation(payload);
		}
		if (response.data.status === Enums.STATUS_SUCCESS) {
			// setIsCfrUpdated(true);
			if (!editedConversation.conversationId) {
				setSavedId(response.data?.entity?.conversationId);
				setTimeout(function () {
					setSavedId(0);
				}, 5000);
			}
			setEditedConversation({});
			//if (!editedConversation.conversationId) {
			// enqueueSnackbar(response?.data?.messageList?.messageSuccess, {
			// 	variant: 'success',
			// 	autoHideDuration: 5000,
			// });
			//}
			getConversation();
			hideAddEditor();
			setDisableBtn(false);
		} else {
			enqueueSnackbar(response?.data?.messageList.message, {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};

	const updateCount = async (itemId: any, add: boolean, updateColumn = '', commentCount = 0) => {
		let counter = add ? 1 : -1;
		let commentsListDataCopy = listData.map((listData: any) => listData);
		const index = commentsListDataCopy.findIndex((listData: any) => itemId === listData.conversationId);
		if (index > -1) {
			if (updateColumn === 'like') {
				commentsListDataCopy[index].isLiked = add;
				commentsListDataCopy[index].totalLikes += counter;
			} else {
				if (commentsListDataCopy[index].totalReplies === 0 && counter > 0) {
					commentsListDataCopy[index].replyFirstName = userDetail.firstName;
					commentsListDataCopy[index].replyLastName = userDetail.lastName;
					commentsListDataCopy[index].replyFullName = userDetail.firstName + ' ' + userDetail.lastName;
					commentsListDataCopy[index].replyImagePath = userDetail.imagePath;
				} else if (commentsListDataCopy[index].totalReplies === 1 && counter < 0) {
					commentsListDataCopy[index].replyFirstName = null;
					commentsListDataCopy[index].replyLastName = null;
					commentsListDataCopy[index].replyFullName = null;
					commentsListDataCopy[index].replyImagePath = null;
				}
				commentsListDataCopy[index].totalReplies = commentCount;
			}
		}
		setListData(commentsListDataCopy);
	};

	const scrollTo = (elementId: string) => {
		setTimeout(function () {
			const selectedEl = document.getElementById(`${elementId}`);
			if (selectedEl) {
				selectedEl.scrollIntoView({ behavior: 'smooth', block: 'end', inline: 'end' });
			}
		}, 300);
	};
	const hideAddEditor = () => {
		setConversationContent('');
		setShowEditor(false);
	};
	const editConversation = (conversation: any) => {
		handleClose();
		hideAddEditor();
		setTimeout(function () {
			setEditedConversation(conversation);
		}, 200);
	};
	const handleDeleteConversation = (conversation: any) => {
		setEditedConversation(conversation);
		setOpenDeleteDialog(!openDeleteDialog);
		handleClose();
		setconversationAction('delete');
		hideAddEditor();
	};

	const likeConversationClicked = async (conversation: any) => {
		setLikeAnimation(conversation.conversationId);
		let payload = {
			conversationId: conversation.conversationId,
			employeeId: loggedInUserDetail.employeeId,
			isActive: !conversation.isLiked,
			ModuleDetailsId: conversation.conversationId,
			ModuleId: type === 4 ? 7 : 1,
		};
		let response = await props.likeConversation(payload);
		if (response.data.status === Enums.STATUS_SUCCESS) {
			var index = listData.findIndex((x: any) => x.conversationId === conversation.conversationId);
			let itemAttributes = listData[index];
			if (payload.isActive) {
				itemAttributes = {
					...itemAttributes,
					totalLikeCount: itemAttributes.totalLikeCount + 1,
					isLiked: true,
				};
				itemAttributes.conversationReactions.push({
					fullName: loggedInUserDetail.firstName + ' ' + loggedInUserDetail.lastName,
					employeeId: loggedInUserDetail.employeeId,
					imagePath: loggedInUserDetail.imagePath,
					emailId: loggedInUserDetail.emailId,
				});
			} else {
				itemAttributes = {
					...itemAttributes,
					totalLikeCount: itemAttributes.totalLikeCount - 1,
					isLiked: false,
				};
				var indexC = itemAttributes.conversationReactions.findIndex(
					(x: any) => x.employeeId === loggedInUserDetail.employeeId
				);
				if (indexC !== -1) {
					itemAttributes.conversationReactions.splice(indexC, 1);
				}
			}
			setListData([
				...listData.slice(0, index),
				Object.assign({}, listData[index], itemAttributes),
				...listData.slice(index + 1),
			]);
		} else {
			enqueueSnackbar(response?.data?.messageList.message, {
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
			//setIsCfrUpdated(true);
			// enqueueSnackbar(t('conversationDeleted'), {
			// 	variant: 'success',
			// 	autoHideDuration: 5000,
			// });
			getConversation();
		} else {
			enqueueSnackbar(t('someErrorOccurred'), {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};
	const setReplyListId = async (data: any, showReplyBox = false) => {
		if (conversationReplyId !== 0 && conversationReplyId === data.conversationId) {
			setConversationReplyId(0);
		} else {
			setConversationReplyId(data.conversationId);
		}
		setShowReplyBox(showReplyBox);
		setPrefilledUser(data);
	};

	const setPrefilledUser = (data: any) => {
		if (loggedInUserDetail.employeeId !== data.createdBy) {
			setReplyUser(data);
		} else {
			setReplyUser(null);
		}
	};

	const [likeAnchorEl, setLikeAnchorEl] = useState(null);
	const [openLike, setOpenLike] = useState<boolean>(false);
	const [likedId, setLikedId] = useState<number>(0);

	const handleLikePopperOpen = async (event: any, item: any) => {
		setLikeAnchorEl(event.currentTarget);
		setOpenLike(true);
		setLikedId(item.conversationId);
	};
	const handleLikePopperClose = () => {
		setLikeAnchorEl(null);
		setOpenLike(false);
		setLikedId(0);
	};

	const handleCloseModal = (event: any, type: number) => {
		setModalProps({ open: false, event: {} });
		if (type === 1) {
			setShowReplyBox(false);
			setIsTaskEdited(false);
		}
	};
	return (
		<>
			<div className='cfr-tab-inner-head'>
				{/* {!isPastCycle ? ( */}
				<AddText
					{...props}
					tabSelected={tabSelected}
					showEditor={showEditor}
					setShowEditor={setShowEditor}
					setImageList={setImageList}
					imageList={imageList}
					showAvatar={true}
					avatarUserDetails={loggedInUserDetail}
					userListingData={userListingData}
					useStaticData={useStaticData}
					placeholderText={
						canEditOrModify() ? t('conversationPlaceholdarText') : t('conversationPeoplePlaceholdarText')
					}
					setEditorText={setConversationContent}
					editorText={conversationContent}
					handleSave={createConversation}
					handleCancel={() => {
						setConversationContent('');
						setEditedConversation({});
					}}
					errorMessage={t('conversationsRequired')}
					showHelpText={false}
					disableBtn={disableBtn}
					setDisableBtn={setDisableBtn}
					uploadCase={'CONVERSATION'}
					isAdded={true}
					isTaskEdited={isTaskEdited}
					setIsTaskEdited={setIsTaskEdited}
					setUnsavedCfrProps={setUnsavedCfrProps}
				/>
				{/* // ) : (
				// 	<div className='task-help-text'>
				// 		<p className='helper-text'>{t('conversationsNotPermitted')}</p>
				// 	</div>
				// )} */}
				<div className='count-head'>
					<p className='text-sm'>
						{conversationCount} {t('commentsLabel')}
					</p>
				</div>
			</div>
			<div className={`tab-panel-inner ${listData && listData.length > 0 ? ' ' : 'no-record-available'}`}>
				{listPending ? (
					<div className='text-center'>
						<p>{t('loading')}</p>
					</div>
				) : (
					<>
						{listData && listData.length > 0 ? (
							<>
								<ul className='cfr-list comment-list'>
									{listData.map((item: any, index: any) => (
										<li
											id={`${'recogConversationPost-' + item.conversationId}`}
											className={`${savedId === item.conversationId ? 'highlight' : ''}`}
										>
											<div className='conversation-list-content'>
												{item.imagePath ? (
													<img className='user-avtar rounded-full' src={item.imagePath} alt='' />
												) : (
													<span
														className='user-avtar rounded-full'
														style={{
															backgroundColor: getRandomBackgroundColor(item.backGroundColorCode),
															color: getRandomColor(item.colorCode),
														}}
													>
														{getUserName(item)}
													</span>
												)}
												<div className='comment-section'>
													<div className='cfr-list-inner'>
														<div className='cfr-list-content'>
															<p className='author-name'>{item.fullName}</p>
															<div className='timestamp'>
																<p className='text-sm'>{getTime(item.createdOn)}</p>{' '}
																{item.isEdited ? <p className='text-sm'>{t('editedLabel')}</p> : <></>}
															</div>
															<div className='collapse-content'>
																{editedConversation.conversationId &&
																item.conversationId === editedConversation.conversationId &&
																conversationAction !== 'delete' ? (
																	<EditConversations
																		{...props}
																		canEditOrModify={canEditOrModify}
																		createConversation={createConversation}
																		description={item.description}
																		editedConversation={editedConversation}
																		setEditedConversation={setEditedConversation}
																		isTaskEdited={isTaskEdited}
																		setIsTaskEdited={setIsTaskEdited}
																		setUnsavedCfrProps={setUnsavedCfrProps}
																		userListingData={userListingData}
																		useStaticData={useStaticData}
																	/>
																) : (
																	<ReadMore {...props} text={item.description} isHtmlContent={true} />
																)}
															</div>
															{editedConversation.conversationId &&
															item.conversationId === editedConversation.conversationId &&
															conversationAction !== 'delete' ? (
																<></>
															) : item.type === 2 ? (
																<Chip className={'progress-notes'} label={t('progressNoteLabel')} />
															) : (
																<></>
															)}
														</div>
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
													</div>
													<div className='cfr-reply-action'>
														<div className='cfr-reply-btm-left'>
															{/* <OKRButton
																className={`like-border-btn ${item.isLiked ? 'active' : ''}`}
																text={item.totalLikeCount ? item.totalLikeCount : ' 0'}
																handleClick={(e: any) => {
																	!isPastCycle && likeConversationClicked(item);
																}}
																icon={item.isLiked ? <LikeFilledIcon /> : <LikeIcon />}
																title={
																	item.conversationReactions.length > 0 ? (
																		<ul>
																			{item.conversationReactions.map((element: any) => {
																				return <li>{element.fullName}</li>;
																			})}
																		</ul>
																	) : undefined
																}
																tooltipClassName={'tooltip-html'}
																disableRipple={isPastCycle}
															/> */}
															{!item.isLiked ? (
																<OKRButton
																	className='like-border-btn'
																	icon={<LikeIcon />}
																	//text={item.totalLikeCount ? item.totalLikeCount : ' 0'}
																	handleClick={(e: any) => {
																		likeConversationClicked(item);
																	}}
																	tooltipClassName={'tooltip-html'}
																/>
															) : (
																<div className='like-filled-btn'>
																	<OKRButton
																		className={`like-border-btn ${
																			likeAnimation === item.conversationId ? 'btn-anim' : ''
																		}`}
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
																				<LikeFilledIcon />
																			</>
																		}
																		//text={<span className='remove-img'></span>}
																		handleClick={(e: any) => {
																			likeConversationClicked(item);
																		}}
																		tooltipClassName={'tooltip-html'}
																	/>
																</div>
															)}
															<OKRButton
																className='comment-border-btn'
																icon={<CommentIcon />}
																text={t('reply')}
																handleClick={() => {
																	setShowReplyBox(true);
																	setConversationReplyId(item.conversationId);
																	setPrefilledUser(item);

																	setTimeout(() => {
																		const selectedEl = document.getElementById(`create-reply-box`);
																		if (selectedEl) {
																			selectedEl.scrollIntoView({
																				behavior: 'smooth',
																				block: 'nearest',
																				inline: 'start',
																			});
																		}
																	}, 500);
																}}
															/>
														</div>
														<div className='cfr-reply-btm-right'>
															<ul>
																{item.totalLikeCount > 0 && (
																	<li
																		aria-owns={open ? 'mouse-over-popover' : undefined}
																		aria-haspopup='true'
																		onMouseEnter={(e: any) => {
																			item.totalLikeCount > 0 && handleLikePopperOpen(e, item);
																		}}
																		onMouseLeave={handleLikePopperClose}
																		className={item.totalLikeCount > 0 ? 'active' : ''}
																	>
																		<span className={item.totalLikeCount > 0 ? 'like-popup' : ''}>{`${
																			item.totalLikeCount
																		} ${item.totalLikeCount > 1 ? t('likedLevel') : t('likeLevel')}`}</span>

																		{openLike && item.conversationId === likedId && (
																			<div>
																				<PopperMenu
																					{...props}
																					children={
																						<>
																							{item?.conversationReactions?.length > 0 &&
																								item.conversationReactions.map((likeList: any) => {
																									return (
																										<li>
																											<div className='user-info'>
																												<div className='user-img'>
																													{likeList?.imagePath ? (
																														<img
																															className='rounded-full'
																															src={likeList?.imagePath}
																															alt=''
																														/>
																													) : (
																														<span className='rounded-full'>
																															{getUserName({
																																fullName: '',
																																firstName: likeList?.firstName,
																																lastName: likeList?.lastName,
																															})}
																														</span>
																													)}
																												</div>
																												<div className='user-info-details'>
																													{likeList?.fullName?.length > 30 ? (
																														<Tooltip title={likeList.fullName} arrow>
																															<h6 className='text-sm font-medium'>
																																{likeList?.fullName.substring(0, 30)}
																																...
																															</h6>
																														</Tooltip>
																													) : (
																														<p>{likeList.fullName}</p>
																													)}

																													{likeList?.emailId?.length > 28 ? (
																														<Tooltip title={likeList.emailId} arrow>
																															<h6 className='text-sm font-medium'>
																																{likeList?.emailId.substring(0, 28)}
																																...
																															</h6>
																														</Tooltip>
																													) : (
																														<h6 className='text-sm font-medium'>{likeList?.emailId}</h6>
																													)}
																												</div>
																											</div>
																										</li>
																									);
																								})}
																						</>
																					}
																					popperClassName={'conversation-drawer-like recog-liked-by-dropdown'}
																					anchorEl={likeAnchorEl}
																					handleClose={handleLikePopperClose}
																					popperPlacement={'bottom'}
																					open={openLike}
																				/>
																			</div>
																		)}
																	</li>
																)}
																{item.totalReplies > 0 && (
																	<li className={item.totalReplies > 0 ? 'active' : ''}>
																		<span
																			onClick={() => {
																				setReplyListId(item, false);
																			}}
																		>{`${item.totalReplies} ${
																			item.totalReplies > 1 ? t('Replies') : t('reply')
																		}`}</span>
																	</li>
																)}
															</ul>
														</div>
													</div>
												</div>
											</div>
											<div className='cfr-replies-trail'>
												<div className='no-of-replies'>
													{item.totalReplies === 1 ? (
														<>
															<OKRButton
																className='no-of-replies-btn'
																icon={<ReplyArrow />}
																text={
																	<>
																		{item?.replyImagePath ? (
																			<img className='rounded-full' src={item?.replyImagePath} alt='' />
																		) : (
																			<span className='rounded-full'>
																				{getUserName({
																					fullName: '',
																					firstName: item?.replyFirstName,
																					lastName: item?.replyLastName,
																				})}
																			</span>
																		)}
																		{item.replyFullName} {t('Replied')}
																	</>
																}
																handleClick={() => {
																	setReplyListId(item);
																}}
															/>
														</>
													) : item.totalReplies > 1 ? (
														<>
															<OKRButton
																className='no-of-replies-btn'
																icon={<ReplyArrow />}
																text={`${item.totalReplies} ${t('Replies')}`}
																handleClick={() => {
																	setReplyListId(item);
																}}
															/>
														</>
													) : (
														<></>
													)}
												</div>
											</div>
											{conversationReplyId === item.conversationId ? (
												<ReplyList
													setReplyCommentId={setConversationReplyId}
													conversationId={item.conversationId}
													commentsData={item.employeeId !== loggedInUserDetail.employeeId ? item : null}
													updateCount={updateCount}
													showReplyBox={showReplyBox}
													setShowReplyBox={setShowReplyBox}
													replyHighlight={replyHighlight}
													setReplyHighlight={setReplyHighlight}
													getSourceId={getSourceId}
													setUnsavedCfrProps={setUnsavedCfrProps}
													setIsTaskEdited={setIsTaskEdited}
													isTaskEdited={isTaskEdited}
													scrollTo={scrollTo}
													replyUser={replyUser}
													setReplyUser={setReplyUser}
													setPrefilledUser={setPrefilledUser}
													setModalProps={setModalProps}
													setHideBox={setHideBox}
													hideBox={hideBox}
													replyType={type === 4 ? 5 : 3}
												/>
											) : (
												<></>
											)}
										</li>
									))}
								</ul>
								{showLoadMore && (
									<ul className='load-more-ul'>
										<li className='load-more'>
											<OKRButton
												handleClick={(e) => {
													getConversation(pageIndex + 1 || 1);
												}}
												className={`load-more-btn`}
												text={t('loadMore')}
											/>
										</li>
									</ul>
								)}
							</>
						) : (
							<CfrNoRecord
								{...props}
								noRecordHead={t('noConversationHead')}
								noRecordMsg={t('noConversationMsg')}
								noRecordImg={ConversationImg}
							/>
						)}
					</>
				)}
				<PopperMenu
					anchorEl={anchorEl}
					open={open}
					handleClose={handleClose}
					popperClassName={'popper-menu popper-menu-type2 popper-cfr-menu'}
					{...props}
					children={
						<>
							<li
								onClick={() => {
									editConversation(clickedData);
								}}
							>
								<div>
									<EditIcon />
								</div>

								<span>{t('editLabel')}</span>
							</li>
							<li
								onClick={() => {
									handleDeleteConversation(clickedData);
								}}
							>
								<div>
									<DeleteIcon />
								</div>
								<span>{t('delete')}</span>
							</li>
						</>
					}
				></PopperMenu>
			</div>

			{modalProps.open && (
				<AlertDialog message={t('unSavedItemAlert')} handleCloseModal={handleCloseModal} modalOpen={modalProps.open} />
			)}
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
