import React, { Fragment, useEffect, useRef, useState } from 'react';
import noRecordFound from '../../../images/search-placeholder.svg';
import { NativeTooltip as Tooltip } from '../utils/NativeMui';
import { getUserName, getRandomBackgroundColor, getRandomColor } from '../../../config/utils';
import { EditTreeIcon } from '../../../config/svg/CommonSvg';
import { useClickAway } from '../hooks/useClickAway';
import AlertDialog from '../common/GoalsDialog';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import { getLocalStorageItem } from '../../../services/StorageService';
import { NoSearchRecord } from '../../Admin/CommonComponent/NoSearchRecord';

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
		anchorElCallouts,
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

	const clickAwayRef = useClickAway<HTMLDivElement>(handleClose);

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
				<div className=' teamPopover'>
					<div ref={clickAwayRef}>
						<div ref={inputRefOkrDescription} className='contributors contibutor-score teams-data'>
							<div className='tree-view-popover'>
								{treeNodesData !== null && treeNodesData.length > 0 ? (
									<div>
										<div className='k-treeview' id='custom-scroll'>
											{props.myTeams && props.myTeams.length > 0 && (
												<p className='team-tag-popover'>{t('myTeamsLabel')}</p>
											)}
											{treeNodesData.map((item: any) => (
												<Fragment>
													{item.isMyTeam && (
														<div
															className={`teamsRow ${
																selectedTeams.length > 0 && selectedTeams[0].id === item.id ? 'e-active' : ''
															} `}
															onClick={() => {
																nodeClicked(item);
															}}
															id={`team-list-row-${item.id}`}
														>
															{item.membersCount === undefined || parseInt(item.membersCount) === 0 ? (
																<Tooltip arrow title={t('teamsZeroMember')}>
																	<div>
																		<UserInfo userInfo={item} chartProps={props} />
																	</div>
																</Tooltip>
															) : (
																<UserInfo userInfo={item} chartProps={props} />
															)}
														</div>
													)}
												</Fragment>
											))}
											{otherTeams && otherTeams.length > 0 && (
												<Fragment>
													<p className='team-tag-popover'>Other Team(s)</p>
													{treeNodesData.map((item: any) => (
														<Fragment>
															{!item.isMyTeam && (
																<div
																	className={`teamsRow ${
																		selectedTeams.length > 0 && selectedTeams[0].id == item.id ? 'e-active' : ''
																	} `}
																	onClick={() => {
																		nodeClicked(item);
																	}}
																	id={`team-list-row-${item.id}`}
																>
																	{item.membersCount === undefined || parseInt(item.membersCount) === 0 ? (
																		<Tooltip arrow title={t('teamsZeroMember')}>
																			<div>
																				<UserInfo userInfo={item} chartProps={props} />
																			</div>
																		</Tooltip>
																	) : (
																		<UserInfo userInfo={item} chartProps={props} />
																	)}
																</div>
															)}
														</Fragment>
													))}
												</Fragment>
											)}
										</div>
									</div>
								) : teamsLoading ? (
									<div className='teams-loader'>
										<span>{t('loading')}</span>
									</div>
								) : teamDetails && teamDetails.length === 0 ? (
									<div className='search-no-record-global owner-search flex justify-center'>
										<div className='no-record-message text-center'>
											<h2>{t('NoRecord')}</h2>
											<p>{t('allDone')}</p>
											<AnimatedIcon
												className='no-record-img'
												width='250'
												type='image/svg+xml'
												alt={t('globalSearchNoRecord')}
												imagePath={noRecordFound}
											/>
										</div>
									</div>
								) : (
									<NoSearchRecord />
								)}
							</div>
						</div>
					</div>
				</div>
			) : (
				<span></span>
			)}
			{showChips && selectedTeams.length > 0 ? (
				<Fragment>
					<div className='user-team-wrap'>
						{selectedTeams.map((element: any, index: any) => {
							let selectedTags = (
								<div className='user-info user-team-info'>
									<div id={`team-avatar-${element.id}`} className='user-img'>
										{element && element.imagePath ? (
											<img
												className='avatar-default rounded-full'
												alt={`${element.fullname}`}
												src={element.imagePath}
											/>
										) : (
											<span
												className='avatar-default rounded-full'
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
											</span>
										)}
									</div>
									<div className='user-info-details'>
										<h4 id={`team-fullname-${element.id}`}>{element.fullname}</h4>
										<h6 id={`team-count-${element.id}`}>
											{element.teamMembersCount !== undefined && element.teamMembersCount !== 0 ? (
												<span className='secondary-text-span'>{element.teamMembersCount} Members</span>
											) : element.membersCount !== undefined && element.membersCount !== 0 ? (
												<span className='secondary-text-span'>{element.membersCount} Members</span>
											) : (
												<span className='secondary-text-span no-member'>No Member</span>
											)}
										</h6>
									</div>
								</div>
							);
							if (index < 4) {
								if (editEnabled) {
									return (
										<>
											{selectedTags}
											{editEnabled && selectedTeams.length > 0 ? (
												<Tooltip
													arrow
													title={!getLocalStorageItem('showCallouts') || anchorElCallouts === null ? 'Edit' : ''}
												>
													<span className='edit-tree' id='eidt-team-tree' onClick={callTreeNodes}>
														<EditTreeIcon />
													</span>
												</Tooltip>
											) : (
												<span></span>
											)}
										</>
									);
								} else {
									return selectedTags;
								}
							}
						})}
					</div>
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
		<div className='user-team-wrap'>
			<div className='user-info user-team-info'>
				<div id={`team-img-${kr.id}`} className='user-img'>
					{kr && kr.imagePath ? (
						<img className='rounded-full' alt={`${kr.fullname}`} src={kr.imagePath} />
					) : (
						<span
							className='rounded-full'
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
						</span>
					)}
				</div>

				<div className='user-info-details'>
					<h4 id={`team-name-${kr.id}`}>{kr.fullname}</h4>
					<h6 id={`team-member-${kr.id}`} className='secondary-text-div'>
						{kr.teamCount !== undefined ? <span className='secondary-text-span'>{kr.teamCount} Teams(s)</span> : ''}
						{kr.membersCount !== undefined && kr.teamCount !== undefined ? (
							<span className='secondary-text-span'> | </span>
						) : (
							''
						)}
						{kr.membersCount !== undefined && kr.membersCount !== 0 ? (
							<span className='secondary-text-span'>{kr.membersCount} Member(s)</span>
						) : (
							<span className='secondary-text-span'>No Member</span>
						)}
					</h6>
					{kr.secondaryText && (
						<p
							className='team-text-span'
							style={{
								backgroundColor: getRandomBackgroundColor(kr.parentTeamBackGroundColorCode),
								color: getRandomColor(kr.parentTeamColorCode),
							}}
							id={`team-parent-${kr.id}`}
						>
							{kr.secondaryText}
						</p>
					)}
				</div>
			</div>
		</div>
	);
};
