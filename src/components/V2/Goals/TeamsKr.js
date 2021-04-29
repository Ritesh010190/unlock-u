import React, { Fragment, Component, useState } from 'react';
import '../../../../node_modules/@syncfusion/ej2-base/styles/material.css';
import '../../../../node_modules/@syncfusion/ej2-react-navigations/styles/material.css';
import '../../../../node_modules/@syncfusion/ej2-buttons/styles/material.css';
import noFound from '../../../images/no-found.svg';
import { TreeViewComponent } from '@syncfusion/ej2-react-navigations';
import { Avatar, Box, Typography, InputBase, Button, Chip, TextField, Menu } from '@material-ui/core';
import DatePicker from '../../../components/Common/DatePicker';
import { getUserName, formatDate } from '../../../config/utils';
import { SearchIcon, EditTreeIcon, CrossIconSvg } from '../../../config/svg/CommonSvg';
import { ClickAwayListener } from '@material-ui/core';
import CloseIcon from '@material-ui/icons/Close';
import AlertDialog from '../../Common/Dialog';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';

//enableRipple(true);

export default class TeamsOkr extends Component {
	constructor(props) {
		super(props);
		this.state = {
			greet: '',
			fields: { dataSource: this.props.treeNodesData, id: 'id', text: 'fullName', child: 'children' },
			disableButton: false,
			anchorEl: null,
			selTeams: [],
			s1: this.props.selectedTeams,
			modalOpen: false,
			deleteNodeId: 0,
			treeKrData: {},
			selectedTeamIds: [],
			nextClicked: false,
		};
		let treeObj;
	}
	componentDidMount() {}
	componentDidUpdate(prevP, prevS) {
		if (prevP.treeNodesData && !this.state.fields.dataSource) {
			this.setState({ fields: { dataSource: prevP.treeNodesData, id: 'id', text: 'fullName', child: 'children' } });
		}
		if (prevS.nextClicked === true && this.props.treeNodesData && this.props.treeNodesData.length > 0 && this.treeObj) {
			let treeData = Object.assign([], this.props.treeNodesData);
			treeData.forEach((parentData) => {
				if (prevS.selectedTeamIds.indexOf(parentData.id.toString()) !== -1) {
					parentData.isChecked = true;
					parentData.hasForm = true;
				}
				parentData.children.forEach((childData) => {
					if (prevS.selectedTeamIds.indexOf(childData.id.toString()) !== -1) {
						childData.isChecked = true;
						childData.hasForm = true;
					}
				});
			});
			this.treeObj.selectedNodes = prevS.selectedTeamIds;
			this.treeObj.checkAll(prevS.selectedTeamIds);
			this.setState({
				fields: { dataSource: treeData, id: 'id', text: 'fullName', child: 'children' },
				selectedTeamIds: prevS.selectedTeamIds,
			});
		}
	}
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
	};
	handleClose = () => {
		this.setState({ s1: [], selectedTeamIds: [] });
		this.props.setOpen(false);
	};
	onSearchData = (searchString) => {
		this.props.searchNode(searchString);
	};
	nodeClicked = (args) => {
		let nodeDetails = this.treeObj.getNode(args.node);
		let nodeData = this.treeObj.getTreeData(nodeDetails.id);
		if (!args.event.target.classList.contains('e-ripple')) {
			if (args.event.target.classList.contains('e-frame') || args.event.target.classList.contains('e-check')) {
				this.nodeChecked(
					nodeDetails,
					nodeDetails.isChecked === 'true' || nodeDetails.isChecked === true ? true : false
				);
				if (nodeData[0].canHaveForm && nodeDetails.isChecked == 'true') {
					nodeDetails.hasForm = true;
					nodeData[0].hasForm = true;
				} else {
					nodeDetails.hasForm = false;
					nodeData[0].hasForm = false;
				}
				this.treeObj.refreshNode(nodeDetails.id, nodeData);
			} else {
				if (nodeDetails.isChecked == 'true') {
					//this.treeObj.uncheckAll([nodeDetails.id]);
				} else {
					//this.treeObj.checkAll([nodeDetails.id]);
				}
			}
		}
	};

	valueChanged = (NodeId, field, fieldType, value) => {
		if (fieldType === 'date') {
			value = formatDate(value);
		}
		if (this.state.treeKrData[NodeId]) {
			this.state.treeKrData[NodeId][field] = value;
		} else {
			this.state.treeKrData[NodeId] = {};
			this.state.treeKrData[NodeId][field] = value;
		}
	};

	nodeTemplate = (data) => {
		if (data.canHaveForm) {
			return (
				<div>
					<div className='header'>
						<UserInfo userInfo={data} chartProps={this.props} />
					</div>
					{(data.hasForm || this.state.selectedTeamIds.indexOf(data.id) !== -1) && (
						<div className='child'>
							{' '}
							<PageFormSection
								data={data}
								treeKrData={this.state.treeKrData[data.id.toString()] ? this.state.treeKrData[data.id.toString()] : []}
								valueChanged={this.valueChanged}
							/>
						</div>
					)}
				</div>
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
	handleNext = () => {
		this.setState({ nextClicked: true });
	};
	handlePrev = () => {
		this.setState({ nextClicked: false });
	};

	render() {
		return (
			<Fragment>
				{this.state.nextClicked === false ? (
					<Box>
						{this.props.open ? (
							<Box className='contributor-details-popover'>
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
											{this.state.fields.dataSource != null && this.state.fields.dataSource.length > 0 ? (
												<Box>
													<div className='k-widget k-treeview contributor-details-list teams-list' id='custom-scroll'>
														<TreeViewComponent
															ref={(treeview) => {
																this.treeObj = treeview;
															}}
															showCheckBox={true}
															fields={this.state.fields}
															nodeTemplate={this.nodeTemplate.bind(this)}
															nodeClicked={this.nodeClicked.bind(this)}
														/>
													</div>

													<div className='teams-okr-btns'>
														<Button
															className='cancelBtnClass button-blue-text'
															color='primary'
															onClick={this.handleCancel}
														>
															Cancel
														</Button>
														<Button
															disabled={this.state.disableButton}
															className='button-blue-filled'
															color='primary'
															onClick={this.handleNext}
														>
															Next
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
														label={element.fullName}
														className={`selected-t1 assigned-${index} `}
														onDelete={() => {
															this.handleDelete(element.id);
														}}
														deleteIcon={<CloseIcon />}
														title={element.fullName}
													/>
												);
											} else {
												return <Chip label={element.fullName} className={`selected-t1 assigned-${index} `} />;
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
												horizontal: 'left',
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
																		alt={`${element.fullName}`}
																		src={element.imagePath}
																	/>
																) : (
																	<Avatar className='avatar-default small-avatar'>
																		{getUserName({
																			firstName: '',
																			lastName: '',
																			fullName: element.fullName,
																		})}
																	</Avatar>
																)}
																<span className='text-name'>{element.fullName}</span>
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
					</Box>
				) : (
					<Box>
						<Box className='contributor-details-popover'>
							<ClickAwayListener onClickAway={this.handleClose}>
								<span onClick={this.handlePrev}>Prev</span>
							</ClickAwayListener>
						</Box>
					</Box>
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
	const [startDate, setStartDate] = useState('');
	const [endDate, setEndDate] = useState('');
	const valueChanged = (value, field, type) => {
		props.valueChanged(props.data.id.toString(), field, type, value);
		if (field === 'krStartDate') {
			setStartDate(formatDate(value));
		}
		if (field === 'krDueDate') {
			setEndDate(formatDate(value));
		}
	};
	return (
		<div className='team-expanded-form disp-none'>
			{props.data.isParent == true ? (
				<UserAvatarGroup
					contributorDetails={props.data.children}
					avatarClassName='contributor-people-img'
					avatarGroupClassName='contributor-user-avatar'
				/>
			) : (
				''
			)}
			<Box className='assign-target-title'>
				<Typography>Assign a Target</Typography>
			</Box>
			<Box className='date-settings'>
				<DatePicker
					id={'kr-start-date'}
					name={''}
					showLabel={false}
					value={props.treeKrData['krStartDate'] ? props.treeKrData['krStartDate'] : startDate ? startDate : ''}
					format='MMM d, yyyy'
					open={true}
					disableToolbar={false}
					module='key-attribute'
					handleDateChange={(date) => {
						valueChanged(date, 'krStartDate', 'date');
					}}
				/>
				<DatePicker
					id={'kr-due-date'}
					name={''}
					showLabel={true}
					format='MMM d, yyyy'
					open={true}
					disableToolbar={false}
					value={props.treeKrData['krDueDate'] ? props.treeKrData['krDueDate'] : endDate ? endDate : ''}
					handleDateChange={(date) => {
						valueChanged(date, 'krDueDate', 'date');
					}}
				/>
			</Box>
			<Box className='kr-metrics-fileds'>
				<Box display='flex'>
					<TextField
						className='current-value'
						label={'Current'}
						placeholder={'Current'}
						defaultValue={props.treeKrData['currentValue'] ? props.treeKrData['currentValue'] : ''}
						fullWidth
						onChange={(e) => {
							valueChanged(e.target.value, 'currentValue', 'text');
						}}
					/>
					<Box className='matrics-field-seprator' component='span'>
						{'/'}
					</Box>
					<TextField
						className='target-value'
						label={'Target'}
						placeholder={'Target'}
						defaultValue={props.treeKrData['targetValue'] ? props.treeKrData['targetValue'] : ''}
						fullWidth
						onChange={(e) => {
							valueChanged(e.target.value, 'targetValue', 'text');
						}}
					/>
				</Box>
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
						<img alt={`${kr.fullName}`} src={kr.imagePath} className='MuiAvatar-img' />
					</div>
				) : (
					<div
						className={`MuiAvatar-root MuiAvatar-circle avatar-default MuiAvatar-colorDefault avatarColor-${avatarIndex} `}
					>
						{getUserName({
							firstName: '',
							lastName: '',
							fullName: kr.fullName,
						})}
					</div>
				)}
			</div>
			<div className='contributor-info'>
				<div className={`MuiListItemText-root contributor-name MuiListItemText-multiline colorTextSecondary-${index} `}>
					<span className='MuiTypography-root MuiListItemText-primary MuiTypography-body1 MuiTypography-displayBlock'>
						{kr.fullName}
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
						{kr.membersCount != undefined ? <span className='secondary-text-span'>{kr.membersCount} Members</span> : ''}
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
