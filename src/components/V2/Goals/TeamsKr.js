import React, { Fragment, Component, useState, useCallback } from 'react';
import '../../../../node_modules/@syncfusion/ej2-base/styles/material.css';
import '../../../../node_modules/@syncfusion/ej2-react-navigations/styles/material.css';
import '../../../../node_modules/@syncfusion/ej2-buttons/styles/material.css';
import { debounce } from 'lodash';
import noFound from '../../../images/no-found.svg';
import { TreeViewComponent } from '@syncfusion/ej2-react-navigations';
import { Box, Typography, InputBase, Button, TextField } from '@material-ui/core';
import DatePicker from '../../../components/Common/DatePicker';
import { getUserName, formatDate } from '../../../config/utils';
import { SearchIcon } from '../../../config/svg/CommonSvg';
import { ClickAwayListener } from '@material-ui/core';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import { TeamContributorDetail } from './KeyResult/TeamContributorDetail';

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
			treeKrData: {},
			selectedTeamIds: [],
			nextClicked: false,
			prevClicked: false,
			crTeams: [],
		};
		let treeObj;
	}
	componentDidMount() {}
	componentDidUpdate(prevP, prevS) {
		if (this.state.callAgain === true) {
			this.setState({ callAgain: false, treeKrData: {} });
			this.props.setTreeNodesData([]);
		} else {
			if (
				(prevS.nextClicked === true || prevS.prevClicked === true) &&
				this.props.treeNodesData &&
				this.props.treeNodesData.length > 0 &&
				this.treeObj
			) {
				let treeData = Object.assign([], this.props.treeNodesData);
				let expandedNodes = [];
				treeData.forEach((parentData) => {
					if (prevS.selectedTeamIds.indexOf(parentData.id.toString()) !== -1) {
						parentData.isChecked = true;
						parentData.hasForm = true;
					}
					parentData.children.forEach((childData) => {
						if (prevS.selectedTeamIds.indexOf(childData.id.toString()) !== -1) {
							childData.isChecked = true;
							childData.hasForm = true;
							expandedNodes.push(parentData.id.toString());
						}
					});
				});
				this.setState({ nextClicked: false, prevClicked: false });
				this.props.setTreeNodesData(treeData);
				this.treeObj.selectedNodes = prevS.selectedTeamIds;
				this.treeObj.expandAll(expandedNodes);
				this.treeObj.checkAll(prevS.selectedTeamIds);
			}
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
		this.setState({ s1: [], selectedTeamIds: [], callAgain: true, nextClicked: false, prevClicked: false });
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
				if (nodeData[0].canHaveForm && nodeDetails.isChecked === 'true') {
					nodeDetails.hasForm = true;
					nodeData[0].hasForm = true;
					nodeDetails.hasChildren = false;
				} else {
					nodeDetails.hasForm = false;
					nodeData[0].hasForm = false;
					nodeDetails.hasChildren = false;
					delete this.state.treeKrData[nodeDetails.id];
				}
				this.treeObj.refreshNode(nodeDetails.id, nodeData);
			}
		}
	};

	valueChanged = (NodeId, field, fieldType, value) => {
		if (fieldType === 'date') {
			value = formatDate(value);
		}
		let treeKrData = Object.assign({}, this.state.treeKrData);
		if (treeKrData[NodeId]) {
			treeKrData[NodeId][field] = value;
		} else {
			treeKrData[NodeId] = {};
			treeKrData[NodeId][field] = value;
		}
		this.state.treeKrData = treeKrData;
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

	onSaveContributorDetailClick = (event, krContributorDetail) => {
		this.props.setDataUpdated(true);
		this.handleClose();
		this.props.setSelectedTeams(this.state.crTeams);
		this.props.onSaveTeamContributorsDetailClick(event, krContributorDetail, this.state.crTeams);
		this.props.setIsSaveDisabled(false);
		this.setState({ nextClicked: false, prevClicked: false });
	};
	getSelectedNodes = (selectedT) => {
		let nodes = [];
		let parentArr = [];
		selectedT.forEach((nodeId) => {
			let treeData = this.treeObj.getTreeData(nodeId);
			if (treeData.length > 0) {
				if (treeData[0].isParent) {
					let mergedTreeData;
					if (this.state.treeKrData[treeData[0].id]) {
						mergedTreeData = {
							...treeData[0],
							...this.state.treeKrData[treeData[0].id],
						};
					} else {
						mergedTreeData = treeData[0];
					}
					parentArr.push(treeData[0].id);
					nodes.push(mergedTreeData);
				} else if (parentArr.indexOf(treeData[0].parentID) === -1) {
					let mergedTreeData;
					if (this.state.treeKrData[treeData[0].id]) {
						mergedTreeData = {
							...treeData[0],
							...this.state.treeKrData[treeData[0].id],
						};
					} else {
						mergedTreeData = treeData[0];
					}
					nodes.push(mergedTreeData);
				}
			}
		});
		return nodes;
	};
	handleCancel = () => {
		this.setState({ s1: [], selectedTeamIds: [], callAgain: true, nextClicked: false, prevClicked: false });
		this.handleClose();
	};
	handleNext = () => {
		const selectedT = this.treeObj.getAllCheckedNodes();
		this.props.setSelectedValues(selectedT);
		let nodes = this.getSelectedNodes(selectedT);
		/*nodes.forEach((nodeData) => {
			nodeData.teamId = nodeData.id;
			nodeData.goalObjectiveId = 0;
			nodeData.teamEmployees = [];
		});*/
		this.setState({ nextClicked: true, crTeams: nodes });
	};
	handleBack = () => {
		this.setState({ nextClicked: false, prevClicked: true });
	};

	render() {
		return (
			<Fragment>
				{this.props.open ? (
					this.state.nextClicked === false ? (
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
												{this.props.treeNodesData != null && this.props.treeNodesData.length > 0 ? (
													<Box>
														<div className='k-widget k-treeview contributor-details-list teams-list' id='custom-scroll'>
															<TreeViewComponent
																ref={(treeview) => {
																	this.treeObj = treeview;
																}}
																showCheckBox={true}
																fields={{
																	dataSource: this.props.treeNodesData,
																	id: 'id',
																	text: 'fullName',
																	child: 'children',
																}}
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
						</Box>
					) : (
						<Box>
							<Box className='contributor-details-popover'>
								<ClickAwayListener onClickAway={this.handleClose}>
									<Box className='contributors contibutor-score teams-data'>
										<Box className='tree-view-popover contributor-details-popover'>
											<TeamContributorDetail
												t={this.props.t}
												selectedContributorDetails={this.props.selectedContributorDetails}
												keyAttribute={this.props.keyAttribute}
												okrMasterData={this.props.okrMasterData}
												onHandleCancelClick={this.handleCancel}
												handleBack={this.handleBack}
												onSaveContributorDetailClick={this.onSaveContributorDetailClick}
											></TeamContributorDetail>
										</Box>
									</Box>
								</ClickAwayListener>
							</Box>
						</Box>
					)
				) : (
					''
				)}
			</Fragment>
		);
	}
}

export const PageFormSection = (props) => {
	const [startDate, setStartDate] = useState('');
	const [endDate, setEndDate] = useState('');
	const valueChanged = (value, field, type) => {
		if (field === 'startDate') {
			setStartDate(formatDate(value));
			props.valueChanged(props.data.id.toString(), field, type, value);
		} else if (field === 'dueDate') {
			setEndDate(formatDate(value));
			props.valueChanged(props.data.id.toString(), field, type, value);
		} else {
			debouncedSave(value, field, type);
		}
	};
	const debouncedSave = useCallback(
		debounce(async (value, field, type) => {
			props.valueChanged(props.data.id.toString(), field, type, value);
		}, 400),
		[]
	);
	return (
		<div className='team-expanded-form'>
			{props.data.isParent === true ? (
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
					value={props.treeKrData['startDate'] ? props.treeKrData['startDate'] : startDate ? startDate : ''}
					format='MMM d, yyyy'
					open={true}
					disableToolbar={false}
					module='key-attribute'
					handleDateChange={(date) => {
						valueChanged(date, 'startDate', 'date');
					}}
				/>
				<DatePicker
					id={'kr-due-date'}
					name={''}
					showLabel={true}
					format='MMM d, yyyy'
					open={true}
					disableToolbar={false}
					value={props.treeKrData['dueDate'] ? props.treeKrData['dueDate'] : endDate ? endDate : ''}
					handleDateChange={(date) => {
						valueChanged(date, 'dueDate', 'date');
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
						{kr.teamCount !== undefined ? <span className='secondary-text-span'>{kr.teamCount} Teams</span> : ''}
						{kr.membersCount !== undefined && kr.teamCount !== undefined ? (
							<span className='secondary-text-span'> | </span>
						) : (
							''
						)}
						{kr.membersCount !== undefined ? (
							<span className='secondary-text-span'>{kr.membersCount} Members</span>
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
