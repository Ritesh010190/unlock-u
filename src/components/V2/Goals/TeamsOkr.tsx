import React, { Fragment, useState } from 'react';
import noRecordFound from '../../../images/search-placeholder.svg';
import { Avatar, Box, Typography, Chip, Menu, Tooltip } from '@material-ui/core';
import { getUserName, getRandomBackgroundColor, getRandomColor } from '../../../config/utils';
import { EditTreeIcon, CrossIconSvg } from '../../../config/svg/CommonSvg';
import { ClickAwayListener } from '@material-ui/core';
import CloseIcon from '@material-ui/icons/Close';
import AlertDialog from '../../Common/Dialog';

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
	} = props;

	const [modalProps, setModalProps] = useState<any>({
		modalOpen: false,
		deleteNodeId:0,
		anchorEl:null
	});

	const handleClose = () => {
		setOpen(false);
		//this.setState({ s1: [], selectedTeamIds: [] });
	};
	const nodeClicked = (args:any) => {
		let nodeDetails: any = Object.assign({}, args);
		let selectedNode = [];
		nodeDetails.teamId = args.id;
		nodeDetails.fullname = args.fullname;
		nodeDetails.goalObjectiveId = 0;
		nodeDetails.teamEmployees = [];
		selectedNode.push(nodeDetails);
		setSelectedTeams(selectedNode);
		setShowChips(true);
		handleClose();
	}

	const handleDelete = (nodeId:any) => {
		setModalProps({ modalOpen: true, deleteNodeId: nodeId, anchorEl: null });
	};
	
	const handleClick = (event:any) => {
		setModalProps({ ...setModalProps, anchorEl: event.currentTarget });
	};

	const handleClose1 = () => {
		setModalProps({ ...setModalProps, anchorEl: null });
	};

	const getColor = (id:any, key:any) => {
		const getSelected =
			treeNodesData &&
			treeNodesData.filter((item:any) => {
				return item.id === parseInt(id);
			});
		return getSelected && getSelected.length > 0 && getSelected[0][key];
	};

	const handleCloseModal = (e:any, action:any) => {
		if (action === 1) {
			let filterTeams:any[] = [];
			selectedTeams.forEach((data:any) => {
				if (data.id !== modalProps.deleteNodeId) {
					filterTeams.push(data);
				}
			});
			setDeletedNodes(filterTeams);
		}
		setModalProps({ modalOpen: false, deleteNodeId: 0, anchorEl: null });
	};

	return <Fragment>
			{
				open ? (
					<Box className='contributor-details-popover teamPopover'>
						<ClickAwayListener onClickAway={handleClose}>
							<Box className='contributors contibutor-score teams-data'>
								<Box className='tree-view-popover contributor-details-popover'>
									{treeNodesData != null && treeNodesData.length > 0 ? (
										<Box>
											<div className='k-widget k-treeview contributor-details-list teams-list' id='custom-scroll'>
											{
												treeNodesData.map((item: any) =>
													<Box onClick={()=>{nodeClicked(item)}}>
														<UserInfo userInfo={item} chartProps={props}/>
													</Box>
												)
											}
											</div>
										</Box>
									) : teamsLoading ? (
										<div className='teams-loader'>
											<span>Loading...</span>
										</div>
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
							</Box>
						</ClickAwayListener>
					</Box>
				) : (
					<span></span>
				)
			}

			{
				showChips && selectedTeams.length > 0 ? (
					<Box>
						<Box className='teams-chips'>
							{selectedTeams.map((element:any, index:any) => {
								if (index < 4) {
									if (!editEnabled) {
										return (
											<>
												{getRandomColor(getColor(element.id, 'colorCode')) !== '' && (
													<Tooltip title={element.fullname} arrow>
														<Chip
															label={element.fullname}
															className={`selected-t1 assigned-${index} `}
															onDelete={() => {
																handleDelete(element.id);
															}}
															deleteIcon={<CloseIcon />}
															title={element.fullname}
															style={{
																backgroundColor: getRandomBackgroundColor(
																	getColor(element.id, 'backGroundColorCode')
																),
																color: getRandomColor(getColor(element.id, 'colorCode')),
															}}
														/>
													</Tooltip>
												)}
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
									{selectedTeams.map((element:any, index:any) => {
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
														<span></span>
													) : (
														<span
															className='delete-icon'
															onClick={() => {
																handleDelete(element.id);
															}}
														>
															{' '}
															<CrossIconSvg />
														</span>
													)}
												</div>
											);
										}
										return '';
									})}
								</Menu>
							}
							{editEnabled ? (
								<span></span>
							) : selectedTeams.length > 0 ? (
								<Tooltip arrow title={'Edit'}>
									<span className='edit-tree' onClick={callTreeNodes}>
										<EditTreeIcon />
									</span>
								</Tooltip>
							) : (
								<span></span>
							)}
						</Box> 
					</Box>
				) : (
					<span></span>
				)
			}

			{modalProps.modalOpen && (
					<AlertDialog
						module='organization'
						message={t('deleteTeamMemberAlertMessage')}
						handleCloseModal={handleCloseModal}
						modalOpen={modalProps.modalOpen}
					/>
				)}

		</Fragment>
}

export const UserInfo = (props: any) => {
	let kr = props.userInfo;
	return (
		<div className='teams-listing'>
			<div className='MuiListItemAvatar-root'>
				{kr && kr.imagePath ? (
					<div className='MuiAvatar-root MuiAvatar-circle avatar-default'>
						<img alt={`${kr.fullname}`} src={kr.imagePath} className='MuiAvatar-img' />
					</div>
				) : (
					<div
						className={`MuiAvatar-root MuiAvatar-circle avatar-default MuiAvatar-colorDefault`}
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
					</div>
				)}
			</div>
			<div className='contributor-info'>
				<div className={`MuiListItemText-root contributor-name MuiListItemText-multiline`}>
					<span className='MuiTypography-root MuiListItemText-primary MuiTypography-body1 MuiTypography-displayBlock'>
						{kr.fullname}
					</span>
					{props.chartProps.chartType === 'okr' || (props.chartProps.chartType === 'kr' && kr.isParent) ? (
						<p
							className='MuiTypography-root MuiListItemText-secondary MuiTypography-body2 MuiTypography-colorTextSecondary MuiTypography-displayBlock'
							style={{
								backgroundColor: getRandomBackgroundColor(kr.parentTeamBackGroundColorCode),
								color: getRandomColor(kr.parentTeamColorCode),
							}}
						>
							{kr.secondaryText}
						</p>
					) : (
						''
					)}
				</div>
				{props.chartProps.chartType === 'okr' || (props.chartProps.chartType === 'kr' && kr.isParent) ? (
					<p className='MuiTypography-root MuiTypography-body2'>
						{kr.teamCount !== undefined ? <span className='secondary-text-span'>{kr.teamCount} Teams(s)</span> : ''}
						{kr.membersCount !== undefined && kr.teamCount !== undefined ? (
							<span className='secondary-text-span'> | </span>
						) : (
							''
						)}
						{kr.membersCount != undefined ? (
							<span className='secondary-text-span'>{kr.membersCount} Member(s)</span>
						) : (
							''
						)}
					</p>
				) : (
					<p
						className='MuiTypography-root MuiTypography-body2'
						style={{
							backgroundColor: getRandomBackgroundColor(kr.parentTeamBackGroundColorCode),
							color: getRandomColor(kr.parentTeamColorCode),
						}}
					>
						{kr.secondaryText ? <span className='secondary-text-span'>{kr.secondaryText}</span> : ''}
					</p>
				)}
			</div>
		</div>
	);
};