import React, { Fragment, Component } from 'react';
import '../../../../node_modules/@syncfusion/ej2-react-navigations/styles/material.css';
import '../../../../node_modules/@syncfusion/ej2-buttons/styles/material.css';
import noRecordFound from '../../../images/search-placeholder.svg';
import { TreeViewComponent } from '@syncfusion/ej2-react-navigations';
import { Avatar, Box, Typography, InputBase, Button, Chip, TextField, Menu, Tooltip } from '@material-ui/core';
import DatePicker from '../../../components/Common/DatePicker';
import { getUserName, getRandomBackgroundColor, getRandomColor } from '../../../config/utils';
import { SearchIcon, EditTreeIcon, CrossIconSvg } from '../../../config/svg/CommonSvg';
import { ClickAwayListener } from '@material-ui/core';
import CloseIcon from '@material-ui/icons/Close';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import AlertDialog from '../../Common/Dialog';
export default class TeamsOkr extends Component {
	constructor(props) {
		super(props);
		this.state = {
			greet: '',
			selectedTeamIds: [],
			fields: { dataSource: this.props.treeNodesData, id: 'id', text: 'fullname', child: 'children' },
			disableButton: false,
			anchorEl: null,
			selTeams: [],
			s1: this.props.selectedTeams,
			modalOpen: false,
			deleteNodeId: 0,
		};
		let treeObj;
		let checkAll;
	}
	componentDidMount() {}
	componentDidUpdate(prevP, prevS) {
		if (this.props.selectedTeams !== this.state.s1) {
			if (this.props.selectedTeams.length > 0) {
				let selIds = [];
				this.props.selectedTeams.forEach((element) => {
					selIds.push(element.id.toString());
				});
				this.setState({ s1: this.props.selectedTeams, selectedTeamIds: selIds });
				if (this.treeObj) {
					this.treeObj.selectedNodes = selIds;
					this.treeObj.checkedNodes = selIds;
				}
			} else {
				if (this.state.s1.length !== 0) {
					this.setState({ s1: [], selectedTeamIds: [] });
				}
			}
		}
	}
	handleClose = () => {
		this.props.setOpen(false);
		this.setState({ s1: [], selectedTeamIds: [] });
	};
	onSearchData = (searchString) => {
		this.props.searchNode(searchString);
	};
	selectAllChanged = (e, checked) => {
		if (checked === true) {
			this.setState({ selectedTeamIds: this.getIds(this.treeObj.getTreeData()) });
			this.treeObj.checkAll();
		} else {
			this.setState({ selectedTeamIds: [] });
			this.treeObj.uncheckAll();
		}
	};
	getIds = (nodesData) => {
		let nodes = [];
		nodesData.forEach((node) => {
			nodes.push(node.id.toString());
			if (node.children && node.children.length > 0) {
				this.getIds(node.children);
			}
		});
		return nodes;
	};
	nodeClicked = (args) => {
		let nodeDetails = this.treeObj.getNode(args.node);
		let selectedNode = [];
		nodeDetails.teamId = nodeDetails.id;
		nodeDetails.fullname = nodeDetails.text;
		nodeDetails.goalObjectiveId = 0;
		nodeDetails.teamEmployees = [];
		selectedNode.push(nodeDetails);
		this.props.setSelectedTeams(selectedNode);
		this.props.setShowChips(true);
		this.handleClose();
		this.props.setSelectedValues(selectedNode);
		/*if (args.event.target.classList.contains('e-frame') || args.event.target.classList.contains('e-icons')) {
			this.nodeChecked(nodeDetails, nodeDetails.isChecked === 'true' || nodeDetails.isChecked === true ? true : false);
		} else {
			this.nodeChecked(nodeDetails, nodeDetails.isChecked === 'true' ? false : true);
			if (nodeDetails.isChecked === 'true') {
				this.treeObj.uncheckAll();
			} else {
				this.treeObj.checkedNodes = [nodeDetails.id];
			}
		}*/
	};
	nodeChecked = (data, isChecked) => {
		//this.state.selectedTeamIds = this.state.selectedTeamIds.filter((v, i, a) => a.indexOf(v) === i);
		this.state.selectedTeamIds = [data.id];
		/*if (isChecked === true) {
			this.state.selectedTeamIds.push(data.id);
		} else {
			const index = this.state.selectedTeamIds.indexOf(data.id, 0);
			if (index > -1) {
				this.state.selectedTeamIds.splice(index, 1);
			}
		}*/
		if (this.state.selectedTeamIds?.length > 0) {
			if (this.state.selectedTeamIds.length === this.props.totalCount) {
				this.checkAll.checked = true;
				this.checkAll.indeterminate = false;
			} else {
				this.checkAll.checked = false;
				this.checkAll.indeterminate = true;
			}
		} else {
			this.checkAll.indeterminate = false;
			this.checkAll.checked = false;
		}
	};

	nodeTemplate = (data) => {
		return <UserInfo userInfo={data} chartProps={this.props} />;
	};

	handleSave = () => {
		this.props.setDataUpdated(true);
		this.handleClose();
		const selectedT = this.treeObj.getAllCheckedNodes();
		this.props.setSelectedValues(selectedT);
		let nodes = this.getSelectedNodes(selectedT);
		nodes.forEach((nodeData) => {
			nodeData.teamId = nodeData.id;
			nodeData.goalObjectiveId = 0;
			nodeData.teamEmployees = [];
		});
		this.props.setSelectedTeams(nodes);
		if (nodes.length > 0) {
			this.props.setShowChips(true);
		} else {
			this.props.setShowChips(false);
		}
		this.props.setIsSaveDisabled(false);
	};
	getSelectedNodes = (selectedT) => {
		let nodes = [];
		selectedT.forEach((nodeId) => {
			let treeData = this.treeObj.getTreeData(nodeId);
			if (treeData.length > 0) {
				nodes.push(treeData[0]);
			}
		});
		return nodes;
	};
	handleCloseModal = (e, action) => {
		if (action === 1) {
			let filterTeams = [];
			this.props.selectedTeams.forEach((data) => {
				if (data.id !== this.state.deleteNodeId) {
					filterTeams.push(data);
				}
			});
			this.props.setDeletedNodes(filterTeams);
			//this.props.setIsSaveDisabled(true);
		}
		this.setState({ modalOpen: false, deleteNodeId: 0 });
	};
	handleDelete = (nodeId) => {
		this.setState({ modalOpen: true, deleteNodeId: nodeId, anchorEl: null });
	};
	handleClick = (event) => {
		this.setState({ anchorEl: event.currentTarget });
		this.state.anchorEl = event.currentTarget;
	};
	handleClose1 = () => {
		this.setState({ anchorEl: null });
		this.state.anchorEl = null;
	};
	handleCancel = () => {
		this.setState({ s1: [], selectedTeamIds: [] });
		this.handleClose();
	};

	getColor = (id, key) => {
		const getSelected =
			this.props.treeNodesData &&
			this.props.treeNodesData.filter((item) => {
				return item.id === parseInt(id);
			});
		return getSelected && getSelected.length > 0 && getSelected[0][key];
	};

	render() {
		return (
			<Fragment>
				{this.props.open ? (
					<Box className='contributor-details-popover teamPopover'>
						<ClickAwayListener onClickAway={this.handleClose}>
							<Box className='contributors contibutor-score teams-data'>
								<Box className='tree-view-popover contributor-details-popover'>
									<div className='search-btn'>
										<div className='search-icon'>
											<SearchIcon />
										</div>
										<InputBase
											placeholder={'Search Team'}
											className='search-area'
											autoFocus={true}
											onChange={(e) => this.onSearchData(e)}
										/>
									</div>
									{this.props.treeNodesData != null && this.props.treeNodesData.length > 0 ? (
										<Box>
											<div className='select-all disp-none'>
												<CheckBoxComponent
													ref={(treeview) => {
														this.checkAll = treeview;
													}}
													label={
														this.state.selectedTeamIds.length !== 0 &&
														this.state.selectedTeamIds.length === this.props.totalCount
															? 'Reset All'
															: 'Select All'
													}
													onChange={(e) => {
														this.selectAllChanged(e, e.target.checked);
													}}
													indeterminate={
														this.state.selectedTeamIds.length !== 0 &&
														this.state.selectedTeamIds.length !== this.props.totalCount
													}
													checked={
														this.state.selectedTeamIds.length !== 0 &&
														this.state.selectedTeamIds.length === this.props.totalCount
													}
												/>
											</div>
											<div className='k-widget k-treeview contributor-details-list teams-list' id='custom-scroll'>
												<TreeViewComponent
													ref={(treeview) => {
														this.treeObj = treeview;
													}}
													showCheckBox={false}
													fields={{
														dataSource: this.props.treeNodesData,
														id: 'id',
														text: 'fullname',
														child: 'children',
													}}
													nodeTemplate={this.nodeTemplate.bind(this)}
													nodeClicked={this.nodeClicked.bind(this)}
													allowMultiSelection={false}
												/>
											</div>
											<div className='teams-okr-btns disp-none'>
												<Button className='cancelBtnClass button-blue-text' color='primary' onClick={this.handleCancel}>
													Cancel
												</Button>
												<Button
													disabled={this.state.disableButton}
													className='button-blue-filled'
													color='primary'
													onClick={this.handleSave}
												>
													Save
												</Button>
											</div>
										</Box>
									) : this.props.teamsLoading ? (
										<div className='teams-loader'>
											<span>Loading...</span>
										</div>
									) : (
										<Box className='search-no-record owner-search' display='flex' justifyContent='center'>
											<Box className='no-record-message' textAlign='center'>
												<Typography variant='h2' component='h2'>
													{this.props.t('CommonOOPS')}
												</Typography>
												<Typography variant='h3' component='h3'>
													{this.props.t('globalSearchNoRecord')}
												</Typography>
												<img alt={this.props.t('globalSearchNoRecord')} src={noRecordFound} />
											</Box>
										</Box>
									)}
								</Box>
							</Box>
						</ClickAwayListener>
					</Box>
				) : (
					<span></span>
				)}

				{this.props.showChips && this.props.selectedTeams.length > 0 ? (
					<Box>
						<Box className='teams-chips'>
							{this.props.selectedTeams.map((element, index) => {
								if (index < 4) {
									if (!this.props.editEnabled) {
										return (
											<>
												{getRandomColor(this.getColor(element.id, 'colorCode')) !== '' && (
													<Tooltip title={element.fullname} arrow>
														<Chip
															label={element.fullname}
															className={`selected-t1 assigned-${index} `}
															onDelete={() => {
																this.handleDelete(element.id);
															}}
															deleteIcon={<CloseIcon />}
															title={element.fullname}
															style={{
																backgroundColor: getRandomBackgroundColor(
																	this.getColor(element.id, 'backGroundColorCode')
																),
																color: getRandomColor(this.getColor(element.id, 'colorCode')),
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
							{this.props.selectedTeams.length > 4 ? (
								<Box>
									<span className='plus-more-icon' onClick={this.handleClick}>
										+{this.props.selectedTeams.length - 4}{' '}
									</span>
								</Box>
							) : (
								''
							)}
							{
								<Menu
									id='simple-menu'
									className='assigned-list'
									anchorEl={this.state.anchorEl}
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
									open={Boolean(this.state.anchorEl)}
									onClose={this.handleClose1}
								>
									{this.props.selectedTeams.map((element, index) => {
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
													{this.props.editEnabled ? (
														<span></span>
													) : (
														<span
															className='delete-icon'
															onClick={() => {
																this.handleDelete(element.id);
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
							{this.props.editEnabled ? (
								<span></span>
							) : this.props.selectedTeams.length > 0 ? (
								<Tooltip arrow title={'Edit'}>
									<span className='edit-tree' onClick={this.props.callTreeNodes}>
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
				)}

				{this.state.modalOpen && (
					<AlertDialog
						module='organization'
						message={this.props.t('deleteTeamMemberAlertMessage')}
						handleCloseModal={this.handleCloseModal}
						modalOpen={this.state.modalOpen}
					/>
				)}
			</Fragment>
		);
	}
}

export const UserInfo = (props) => {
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
