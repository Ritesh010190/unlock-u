import React, { Fragment, Component } from 'react';
import '../../../../node_modules/@syncfusion/ej2-base/styles/material.css';
import '../../../../node_modules/@syncfusion/ej2-react-navigations/styles/material.css';
import '../../../../node_modules/@syncfusion/ej2-buttons/styles/material.css';
import noFound from '../../../images/no-found.svg';
import {
	TreeViewComponent,
	AccordionComponent,
	AccordionItemDirective,
	AccordionItemsDirective,
} from '@syncfusion/ej2-react-navigations';
import {
	Avatar,
	Box,
	ListItemText,
	Typography,
	ListItemAvatar,
	InputBase,
	Button,
	Chip,
	TextField,
	Menu,
} from '@material-ui/core';
import DatePicker from '../../../components/Common/DatePicker';
import { getUserName } from '../../../config/utils';
import { SearchIcon, EditTreeIcon, CrossIconSvg } from '../../../config/svg/CommonSvg';
import { enableRipple } from '@syncfusion/ej2-base';
import { ClickAwayListener } from '@material-ui/core';
import CloseIcon from '@material-ui/icons/Close';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import AlertDialog from '../../Common/Dialog';

enableRipple(true);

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
		if (args.event.target.classList.contains('e-frame') || args.event.target.classList.contains('e-icons')) {
			this.nodeChecked(nodeDetails, nodeDetails.isChecked === 'true' || nodeDetails.isChecked === true ? true : false);
		} else {
			let nodeData = this.treeObj.getTreeData(nodeDetails.id);
			if (nodeData[0].canHaveForm && nodeDetails.isChecked == 'false') {
				nodeDetails.hasForm = true;
				nodeData[0].hasForm = true;
			} else {
				nodeDetails.hasForm = false;
				nodeData[0].hasForm = false;
			}
			this.treeObj.refreshNode(nodeDetails.id, nodeData);
			this.nodeChecked(nodeDetails, nodeDetails.isChecked == 'true' ? false : true);
			if (nodeDetails.isChecked == 'true') {
				this.treeObj.uncheckAll([nodeDetails.id]);
			} else {
				this.treeObj.checkAll([nodeDetails.id]);
			}
		}
	};
	nodeChecked = (data, isChecked) => {
		this.state.selectedTeamIds = this.state.selectedTeamIds.filter((v, i, a) => a.indexOf(v) === i);
		if (isChecked === true) {
			this.state.selectedTeamIds.push(data.id);
		} else {
			const index = this.state.selectedTeamIds.indexOf(data.id, 0);
			if (index > -1) {
				this.state.selectedTeamIds.splice(index, 1);
			}
		}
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
		if (data.canHaveForm) {
			return (
				<div>
					<div className='header'>
						<UserInfo userInfo={data} chartProps={this.props} />
					</div>
					{data.hasForm && (
						<div className='child'>
							{' '}
							<PageFormSection data={data} />
						</div>
					)}
				</div>
			);
			return (
				<AccordionComponent>
					<AccordionItemsDirective>
						<AccordionItemDirective
							header={(e) => {
								return <UserInfo userInfo={data} />;
							}}
							content={(e) => {
								return <PageFormSection data={data} />;
							}}
						/>
					</AccordionItemsDirective>
				</AccordionComponent>
			);
		} else {
			return <UserInfo userInfo={data} chartProps={this.props} />;
		}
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
				if (data.id != this.state.deleteNodeId) {
					filterTeams.push(data);
				}
			});
			this.props.setSelectedTeams(filterTeams);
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
											<div className='select-all'>
												<CheckBoxComponent
													ref={(treeview) => {
														this.checkAll = treeview;
													}}
													label={
														this.state.selectedTeamIds.length != 0 &&
														this.state.selectedTeamIds.length === this.props.totalCount
															? 'Reset All'
															: 'Select All'
													}
													onChange={(e) => {
														this.selectAllChanged(e, e.target.checked);
													}}
													indeterminate={
														this.state.selectedTeamIds.length != 0 &&
														this.state.selectedTeamIds.length !== this.props.totalCount
													}
													checked={
														this.state.selectedTeamIds.length != 0 &&
														this.state.selectedTeamIds.length === this.props.totalCount
													}
												/>
											</div>
											<div className='k-widget k-treeview contributor-details-list teams-list' id='custom-scroll'>
												<TreeViewComponent
													ref={(treeview) => {
														this.treeObj = treeview;
													}}
													showCheckBox={true}
													fields={{
														dataSource: this.props.treeNodesData,
														id: 'id',
														text: 'fullname',
														child: 'children',
													}}
													nodeTemplate={this.nodeTemplate.bind(this)}
													nodeClicked={this.nodeClicked.bind(this)}
												/>
											</div>

											<div className='teams-okr-btns'>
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
										<div className='no-teams'>
											<Box display='flex' justifyContent='center'>
												<Box className='no-record-message' textAlign='center'>
													<Typography variant='h1' component='h2'>
														{this.props.t('CommonOOPS')}
													</Typography>
													<Typography>{this.props.t('noTeamFound')}</Typography>
													<img alt={this.props.t('globalSearchNoRecord')} src={noFound} />
												</Box>
											</Box>
										</div>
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
											<Chip
												label={element.fullname}
												className={`selected-t1 assigned-${index} `}
												onDelete={() => {
													this.handleDelete(element.id);
												}}
												deleteIcon={<CloseIcon />}
												title={element.fullname}
											/>
										);
									} else {
										return <Chip label={element.fullname} className={`selected-t1 assigned-${index} `} />;
									}
								}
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
															<Avatar className='avatar-default small-avatar'>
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
									})}
								</Menu>
							}
							{this.props.editEnabled ? (
								<span></span>
							) : this.props.selectedTeams.length > 0 ? (
								<span className='edit-tree' onClick={this.props.callTreeNodes}>
									<EditTreeIcon />
								</span>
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

export const PageFormSection = (props) => {
	return (
		<div className='pageForm disp-none'>
			<Box className='date-settings'>
				<DatePicker
					id={'kr-start-date'}
					name={''}
					showLabel={false}
					// minDate={keyAttribute.startDate ? keyAttribute.startDate : keyData.startDate || objectiveStartDate}
					// maxDate={new Date(keyAttribute.dueDate ? keyAttribute.dueDate : keyData.dueDate || new Date())}

					format='MMM d, yyyy'
					open={true}
					disableToolbar={false}
					module='key-attribute'
				/>
				<DatePicker
					id={'kr-due-date'}
					name={''}
					showLabel={true}
					format='MMM d, yyyy'
					open={true}
					disableToolbar={false}
				/>
			</Box>
			<Box display='flex'>
				<TextField className='current-value' label={'Current'} placeholder={'selectedCurrency'} fullWidth />
				<Box className='matrics-field-seprator' component='span'>
					{'/'}
				</Box>
				<TextField className='target-value' label={'Target'} placeholder={'selectedCurrency'} fullWidth />
			</Box>
		</div>
	);
};

export const UserInfo = (props) => {
	let kr = props.userInfo;
	let index = parseInt(kr.id) % 4;
	let avatarIndex = parseInt(kr.id) % 9;
	return (
		<div className='teams-listing'>
			<div className='MuiListItemAvatar-root'>
				{kr && kr.imagePath ? (
					<div className='MuiAvatar-root MuiAvatar-circle avatar-default'>
						<img alt={`${kr.fullname}`} src={kr.imagePath} className='MuiAvatar-img' />
					</div>
				) : (
					<div
						className={`MuiAvatar-root MuiAvatar-circle avatar-default MuiAvatar-colorDefault avatarColor-${avatarIndex} `}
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
				<div className={`MuiListItemText-root contributor-name MuiListItemText-multiline colorTextSecondary-${index} `}>
					<span className='MuiTypography-root MuiListItemText-primary MuiTypography-body1 MuiTypography-displayBlock'>
						{kr.fullname}
					</span>
					{props.chartProps.chartType === 'okr' || (props.chartProps.chartType === 'kr' && kr.isParent) ? (
						<p className='MuiTypography-root MuiListItemText-secondary MuiTypography-body2 MuiTypography-colorTextSecondary MuiTypography-displayBlock'>
							{kr.secondaryText}
						</p>
					) : (
						''
					)}
				</div>
				{props.chartProps.chartType === 'okr' || (props.chartProps.chartType === 'kr' && kr.isParent) ? (
					<p className='MuiTypography-root MuiTypography-body2'>
						{kr.teamCount != undefined ? <span className='secondary-text-span'>{kr.teamCount} Teams</span> : ''}
						{kr.membersCount != undefined && kr.teamCount != undefined ? (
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
					<p className='MuiTypography-root MuiTypography-body2'>
						{kr.secondaryText ? <span className='secondary-text-span'>{kr.secondaryText}</span> : ''}
					</p>
				)}
			</div>
		</div>
	);
};
