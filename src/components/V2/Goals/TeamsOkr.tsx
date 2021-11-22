import React, { Fragment, useEffect, useRef, useState } from 'react';
import noRecordFound from '../../../images/search-placeholder.svg';
import { Avatar, Box, Typography, Chip, Menu, Tooltip, ListItemAvatar, ListItemText } from '@material-ui/core';
import { getUserName, getRandomBackgroundColor, getRandomColor, getReadTimer } from '../../../config/utils';
import { EditTreeIcon, CrossIconSvg } from '../../../config/svg/CommonSvg';
import { ClickAwayListener } from '@material-ui/core';
import CloseIcon from '@material-ui/icons/Close';
import AlertDialog from '../../Common/Dialog';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import { getLocalStorageItem } from '../../../services/StorageService';

export const TeamsOkr: React.FC<any> = (props) => {
	const {
		treeNodesData,
		open,
		teamsLoading,
		t,
		setOpen,
		setShowChips,
		setSelectedTeams,
		showChips,
		selectedTeams,
		editEnabled,
		callTreeNodes,
		setDeletedNodes,
		teamDetails,
		setCallOut,
		anchorElCallouts,
		setAnchorElCallouts,
		otherTeams,
	} = props;

	const [modalProps, setModalProps] = useState<any>({
		modalOpen: false,
		deleteNodeId: 0,
		anchorEl: null,
	});

	const handleClose = () => {
		setOpen(false);
	};
	const nodeClicked = (args: any) => {
		let nodeDetails: any = Object.assign({}, args);
		let selectedNode = [];
		nodeDetails.teamId = args.id;
		nodeDetails.fullname = args.fullname;
		nodeDetails.goalObjectiveId = 0;
		nodeDetails.teamEmployees = [];
		nodeDetails.teamEmployees = [];
		nodeDetails.leaderDesignation = args.leaderDesignation;
		nodeDetails.leaderFirstName = args.leaderFirstName;
		nodeDetails.leaderImagePath = args.leaderImagePath;
		nodeDetails.leaderLastName = args.leaderLastName;

		selectedNode.push(nodeDetails);
		setSelectedTeams(selectedNode);
		setShowChips(true);
		handleClose();
	};

	const handleDelete = (nodeId: any) => {
		setModalProps({ modalOpen: true, deleteNodeId: nodeId, anchorEl: null });
	};

	const handleClick = (event: any) => {
		setModalProps({ ...setModalProps, anchorEl: event.currentTarget });
	};

	const handleClose1 = () => {
		setModalProps({ ...setModalProps, anchorEl: null });
	};

	const handleCloseModal = (e: any, action: any) => {
		if (action === 1) {
			let filterTeams: any[] = [];
			selectedTeams.forEach((data: any) => {
				if (data.id !== modalProps.deleteNodeId) {
					filterTeams.push(data);
				}
			});
			setDeletedNodes(filterTeams);
		}
		setModalProps({ modalOpen: false, deleteNodeId: 0, anchorEl: null });
	};
	//callout popup
	const [showCallouts, setShowCallouts] = useState<boolean>(false);
	useEffect(() => {
		if (getLocalStorageItem('showCallouts')) {
			setShowCallouts(true);
		}
	}, [props.onboardingCount]);
	const inputRefOkrDescription: any = useRef();
	/*useEffect(() => {
		if (open) {
			setAnchorElCallouts && setAnchorElCallouts(inputRefOkrDescription.current);
			setCallOut &&
				setCallOut({
					open: true,
					timer: getReadTimer(t('teamListGuidedText')),
					text: `${t('teamListGuidedText')}`,
					placement: 'left-start',
					classname: 'middle-md',
				});
		} else {
			setAnchorElCallouts && setAnchorElCallouts(null);
			setCallOut &&
				setCallOut({
					open: false,
					timer: 0,
					text: '',
					placement: '',
					classname: '',
				});
		}
	}, [open]);*/
	return (
		<Fragment>
			{open ? (
				<Box className=' teamPopover'>
					<ClickAwayListener onClickAway={handleClose}>
						<Typography
							component='div'
							ref={inputRefOkrDescription}
							className='contributors contibutor-score teams-data'
						>
							<Box className='tree-view-popover contributor-details-popover'>
								{treeNodesData !== null && treeNodesData.length > 0 ? (
									<Box>
										<div
											className='k-widget k-treeview contributor-details-list teams-list teamsDropdown'
											id='custom-scroll'
										>
											{props.myTeams && props.myTeams.length > 0 &&
												<p className='team-tag-popover'>My Team(s)</p>
											}
											{treeNodesData.map((item: any) => (
												<Fragment>
													{item.isMyTeam && (
														<Box
															className={`teamsRow ${
																selectedTeams.length > 0 && selectedTeams[0].id === item.id ? 'e-active' : ''
															} `}
															onClick={() => {
																nodeClicked(item);
															}}
														>
															<UserInfo userInfo={item} chartProps={props} />
														</Box>
													)}
												</Fragment>
											))}
											{otherTeams && otherTeams.length > 0 && (
												<Fragment>
													<p className='team-tag-popover'>Other Team(s)</p>
													{treeNodesData.map((item: any) => (
														<Fragment>
															{!item.isMyTeam && (
																<Box
																	className={`teamsRow ${
																		selectedTeams.length > 0 && selectedTeams[0].id == item.id ? 'e-active' : ''
																	} `}
																	onClick={() => {
																		nodeClicked(item);
																	}}
																>
																	<UserInfo userInfo={item} chartProps={props} />
																</Box>
															)}
														</Fragment>
													))}
												</Fragment>
											)}
										</div>
									</Box>
								) : teamsLoading ? (
									<div className='teams-loader'>
										<span>Loading...</span>
									</div>
								) : teamDetails && teamDetails.length === 0 ? (
									<Box className='search-no-record owner-search' display='flex' justifyContent='center'>
										<Box className='no-record-message' textAlign='center'>
											<Typography variant='h2' component='h2'>
												{t('NoRecord')}
											</Typography>
											<Typography variant='h3' component='h3'>
												{t('allDone')}
											</Typography>
											<AnimatedIcon
												className='no-record-img'
												width='250'
												type='image/svg+xml'
												alt={t('globalSearchNoRecord')}
												imagePath={noRecordFound}
											/>
										</Box>
									</Box>
								) : (
									<Box className='search-no-record owner-search' display='flex' justifyContent='center'>
										<Box className='no-record-message' textAlign='center'>
											<Typography variant='h2' component='h2'>
												{t('CommonOOPS')}
											</Typography>
											<Typography variant='h3' component='h3'>
												{t('globalSearchNoRecord')}
											</Typography>
											<img alt={t('globalSearchNoRecord')} src={noRecordFound} />
										</Box>
									</Box>
								)}
							</Box>
						</Typography>
					</ClickAwayListener>
				</Box>
			) : (
				<span></span>
			)}

			{showChips && selectedTeams.length > 0 ? (
				<Fragment>
					<Box className='teams-listing'>
						{selectedTeams.map((element: any, index: any) => {
							if (index < 4) {
								if (editEnabled) {
									return (
										<>
											<ListItemAvatar>
												{element && element.imagePath ? (
													<Avatar
														className='avatar-default'
														alt={`${element.firstName} ${element.lastName}`}
														src={element.imagePath}
													/>
												) : (
													<Avatar
														className='avatar-default'
														style={{
															backgroundColor: getRandomBackgroundColor(element?.backGroundColorCode),
															color: getRandomColor(element?.colorCode),
														}}
													>
														{getUserName({
															firstName: '',
															lastName: '',
															fullName: element.fullname,
														})}
													</Avatar>
												)}
											</ListItemAvatar>
											<Box className='contributor-info'>
												<ListItemText className='contributor-name' primary={`${element.fullname}`} />
												<Typography variant='body2'>
													{element.teamMembersCount !== undefined ? (
														<span className='secondary-text-span'>{element.teamMembersCount} Members</span>
													) : (
														''
													)}
												</Typography>
											</Box>
										</>
									);
								}
							}
						})}
					</Box>
					<Box>
						<Box className='teams-chips'>
							{selectedTeams.map((element: any, index: any) => {
								if (index < 4) {
									if (editEnabled) {
										return (
											<>
												<Tooltip
													title={
														!getLocalStorageItem('showCallouts') ||
														getLocalStorageItem('hideCallouts') ||
														anchorElCallouts === null
															? element.fullname
															: ''
													}
													arrow
												>
													<Chip
														label={element.fullname}
														className={`selected-t1 assigned-${index} `}
														onDelete={() => {
															handleDelete(element.id);
														}}
														deleteIcon={<CloseIcon />}
														title={element.fullname}
														style={{
															backgroundColor: getRandomBackgroundColor(element.backGroundColorCode),
															color: getRandomColor(element.colorCode),
														}}
													/>
												</Tooltip>
											</>
										);
									} else {
										return (
											<Chip
												label={element.fullname}
												style={{
													backgroundColor: getRandomBackgroundColor(element?.backGroundColorCode),
													color: getRandomColor(element?.colorCode),
												}}
												className={`selected-t1 assigned-${index} `}
											/>
										);
									}
								}
								return '';
							})}
							{selectedTeams.length > 4 ? (
								<Box>
									<span className='plus-more-icon' onClick={handleClick}>
										+{selectedTeams.length - 4}{' '}
									</span>
								</Box>
							) : (
								''
							)}
							{
								<Menu
									id='simple-menu'
									className='assigned-list'
									anchorEl={modalProps?.anchorEl}
									elevation={0}
									getContentAnchorEl={null}
									anchorOrigin={{
										vertical: 'bottom',
										horizontal: 'left',
									}}
									transformOrigin={{
										vertical: 'top',
										horizontal: 'right',
									}}
									keepMounted
									open={Boolean(modalProps?.anchorEl)}
									onClose={handleClose1}
								>
									{selectedTeams.map((element: any, index: any) => {
										if (index >= 4) {
											return (
												<div className={`selected-t1-menu assigned-${index} `}>
													<span className='userText'>
														{element && element.imagePath ? (
															<Avatar
																className='avatar-default small-avatar'
																alt={`${element.fullname}`}
																src={element.imagePath}
															/>
														) : (
															<Avatar
																className='avatar-default small-avatar'
																style={{
																	backgroundColor: getRandomBackgroundColor(element?.backGroundColorCode),
																	color: getRandomColor(element?.colorCode),
																}}
															>
																{getUserName({
																	firstName: '',
																	lastName: '',
																	fullName: element.fullname,
																})}
															</Avatar>
														)}
														<span className='text-name'>{element.fullname}</span>
													</span>
													{editEnabled ? (
														<span
															className='delete-icon'
															onClick={() => {
																handleDelete(element.id);
															}}
														>
															{' '}
															<CrossIconSvg />
														</span>
													) : (
														<span></span>
													)}
												</div>
											);
										}
										return '';
									})}
								</Menu>
							}
							{editEnabled && selectedTeams.length > 0 ? (
								<Tooltip
									arrow
									title={
										!getLocalStorageItem('showCallouts') ||
										getLocalStorageItem('hideCallouts') ||
										anchorElCallouts === null
											? 'Edit'
											: ''
									}
								>
									<span className='edit-tree' onClick={callTreeNodes}>
										<EditTreeIcon />
									</span>
								</Tooltip>
							) : (
								<span></span>
							)}
						</Box>
					</Box>
				</Fragment>
			) : (
				<span></span>
			)}

			{modalProps.modalOpen && (
				<AlertDialog
					module='organization'
					message={t('deleteTeamMemberAlertMessage')}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.modalOpen}
				/>
			)}
		</Fragment>
	);
};

export const UserInfo = (props: any) => {
	let kr = props.userInfo;
	return (
		<Box className='teams-listing'>
			<ListItemAvatar>
				{kr && kr.imagePath ? (
					<Avatar alt={`${kr.fullname}`} src={kr.imagePath} />
				) : (
					<Avatar
						style={{
							backgroundColor: getRandomBackgroundColor(kr.backGroundColorCode),
							color: getRandomColor(kr.colorCode),
						}}
					>
						{getUserName({
							firstName: '',
							lastName: '',
							fullName: kr.fullname,
						})}
					</Avatar>
				)}
			</ListItemAvatar>
			<Box className='contributor-info'>
				<Typography variant='body1'>{kr.fullname}</Typography>
				<Typography className='secondary-text-div' variant='body2'>
					{kr.teamCount !== undefined ? <span className='secondary-text-span'>{kr.teamCount} Teams(s)</span> : ''}
					{kr.membersCount !== undefined && kr.teamCount !== undefined ? (
						<span className='secondary-text-span'> | </span>
					) : (
						''
					)}
					{kr.membersCount !== undefined ? (
						<span className='secondary-text-span'>{kr.membersCount} Member(s)</span>
					) : (
						''
					)}
				</Typography>
				{kr.secondaryText && (
					<Typography
						className='team-text-span'
						variant='body2'
						style={{
							backgroundColor: getRandomBackgroundColor(kr.parentTeamBackGroundColorCode),
							color: getRandomColor(kr.parentTeamColorCode),
						}}
					>
						{kr.secondaryText}
					</Typography>
				)}
			</Box>
		</Box>
	);
};
