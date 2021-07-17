import React, { Fragment, Component, useState, useCallback } from 'react';
import '../../../../node_modules/@syncfusion/ej2-react-navigations/styles/material.css';
import '../../../../node_modules/@syncfusion/ej2-buttons/styles/material.css';
import { debounce, throttle } from 'lodash';
import noRecordFound from '../../../images/search-placeholder.svg';
import { TreeViewComponent } from '@syncfusion/ej2-react-navigations';
import { Box, Typography, InputBase, Button, TextField, InputAdornment } from '@material-ui/core';
import DatePicker from '../../../components/Common/DatePicker';
import { getUserName, formatDate, getRandomBackgroundColor, getRandomColor } from '../../../config/utils';
import { SearchIcon } from '../../../config/svg/CommonSvg';
import { BooleanIcon, CurrencyIcon, NumbersIcon, PercentageIcon } from '../../../config/svg/MyGoalSvg';
import { ClickAwayListener } from '@material-ui/core';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import { TeamContributorDetail } from './KeyResult/TeamContributorDetail';
import { Enums } from '../../../config/enums';
import moment from 'moment';
import AlertDialog from '../../Common/Dialog';
import { NumberFormatComponent } from '../../Common/NumberFormat';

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
			modalOpen: false,
			selectedTeamIds: [],
			nextClicked: false,
			prevClicked: false,
			crTeams: [],
			metricId: '5',
			disabledNodes: [],
			modalProps: { open: false, message: '', data: null },
		};
		let treeObj;
		this.handleInputThrottled = throttle(this.handleInput, 700);
	}
	componentDidMount() {}
	componentDidUpdate(prevP, prevS) {
		if (
			this.props.selectedMetricDetail.selectedMetric.metricId &&
			this.state.metricId != this.props.selectedMetricDetail.selectedMetric.metricId
		) {
			this.setState({ metricId: this.props.selectedMetricDetail.selectedMetric.metricId });
		}
		if (this.state.callAgain === true) {
			this.setState({ callAgain: false });
		} else {
			if (
				this.state.disabledNodes.length === 0 &&
				this.props.treeNodesData &&
				this.props.treeNodesData.length > 0 &&
				this.treeObj &&
				this.props.disabledNodes.length > 0
			) {
				this.setState({ disabledNodes: this.props.disabledNodes });
				//this.treeObj.disableNodes(this.props.disabledNodes);
			}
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
					} else {
						parentData.isChecked = false;
						parentData.hasForm = false;
					}
					parentData.children.forEach((childData) => {
						if (prevS.selectedTeamIds.indexOf(childData.id.toString()) !== -1) {
							childData.isChecked = true;
							childData.hasForm = true;
							expandedNodes.push(parentData.id.toString());
							treeData.expanded = true;
						} else {
							childData.isChecked = false;
							childData.hasForm = false;
						}
					});
				});
				this.setState({ nextClicked: false, prevClicked: false });
				this.props.setTreeNodesData(treeData);
				this.treeObj.selectedNodes = prevS.selectedTeamIds;
				this.treeObj.expandAll(expandedNodes);
				this.treeObj.checkAll(prevS.selectedTeamIds);
			}
			if (
				this.props.treeNodesData &&
				this.props.treeNodesData.length > 0 &&
				this.treeObj &&
				this.props.selectedValues.length > 0 &&
				this.state.selectedTeamIds.length === 0
			) {
				this.setState({ selectedTeamIds: this.props.selectedValues });
			}
		}
	}
	setModalProps(val) {
		this.setState({ modalProps: val });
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
		this.setState({ selectedTeamIds: [], callAgain: true, nextClicked: false, prevClicked: false });
		this.props.setOpen(false);
	};
	handleInput = (searchString) => {
		let filteredData = [];
		let objData = Object.assign([], this.props.completeOrgData);
		let treeData1 = [];
		//if (this.treeObj) {
		let treeData = this.props.treeNodesData;
		let element;
		if (treeData && treeData.length > 0) {
			element = Object.assign({}, treeData[0]);
		} else {
			element = Object.assign({}, this.props.completeOrgData[0]);
		}
		let childData = [];
		if (this.props.completeOrgData && this.props.completeOrgData.length > 0) {
			let hasParent = false;
			if (this.state.selectedTeamIds.indexOf(this.props.completeOrgData[0].id.toString()) !== -1) {
				element.expanded = true;
				element.isChecked = true;
				this.props.completeOrgData[0].expanded = true;
				this.props.completeOrgData[0].isChecked = true;
				hasParent = true;
			}
			this.props.completeOrgData[0].children.forEach((child, key) => {
				let childIndex = -1;
				if (element.children) {
					childIndex = element.children.findIndex((child1) => child.id == child1.id);
				}
				if (childIndex > -1) {
					childData.push(element.children[childIndex]);
					element.expanded = true;
				} else {
					childData.push(child);
				}
				if (this.state.selectedTeamIds.indexOf(childData[key].id.toString()) !== -1) {
					childData[key].isChecked = true;
					childData[key].hasForm = true;
				} else {
					childData[key].isChecked = false;
					childData[key].hasForm = false;
				}
			});
			if (hasParent === false) {
				element.expanded = true;
				element.isChecked = false;
			}
			element.children = childData;
			objData[0] = element;
			treeData1.push(element);
		}
		//}
		if (searchString.length >= 3) {
			let teamData = objData[0];
			let dataToAdd = {};
			if (teamData.fullName.toLowerCase().indexOf(searchString.toLowerCase()) > -1) {
				dataToAdd = teamData;
			} else if (teamData.children && teamData.children.length > 0) {
				let childToAdd = [];
				teamData.children.forEach((childData) => {
					if (childData.fullName.toLowerCase().indexOf(searchString.toLowerCase()) > -1) {
						childToAdd.push(childData);
					}
				});
				if (childToAdd.length > 0) {
					dataToAdd = Object.assign(dataToAdd, teamData);
					dataToAdd.expanded = true;
					dataToAdd.children = childToAdd;
				}
			}
			if (Object.keys(dataToAdd).length > 0) {
				filteredData.push(dataToAdd);
			}
			this.props.setTreeNodesData(filteredData);
		} else {
			this.props.setTreeNodesData(treeData1);
			if (treeData1.length > 0) {
				//this.treeObj.refreshNode(objData[0].id);
			}
		}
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
				}
				if (nodeData[0].parentID) {
					let refreshParent = false;
					//this.treeObj.uncheckAll([nodeData[0].parentID]);
					if (nodeData[0].canHaveForm && nodeDetails.isChecked === 'true') {
						//this.treeObj.checkAll([nodeDetails.id]);
					} else {
						const index = this.state.selectedTeamIds.indexOf(nodeData[0].parentID.toString(), 0);
						if (index > -1) {
							refreshParent = true;
							this.state.selectedTeamIds.splice(index, 1);
							//this.treeObj.uncheckAll([nodeData[0].parentID]);
						}
					}
					this.treeObj.refreshNode(nodeDetails.id, nodeData);
					if (refreshParent === true) {
						let parentNodeData = this.treeObj.getTreeData(nodeData[0].parentID);
						parentNodeData[0].isChecked = false;
						parentNodeData[0].hasForm = false;
						this.treeObj.refreshNode(nodeData[0].parentID, parentNodeData);
					}
				} else {
					this.treeObj.refreshNode(nodeDetails.id, nodeData);
					let childList = [];
					if (nodeData[0].children) {
						nodeData[0].children.forEach((child) => {
							childList.push(child.id);
						});
					}
					if (nodeData[0].canHaveForm && nodeDetails.isChecked === 'true') {
						this.treeObj.checkAll(childList);
						childList.push(nodeDetails.id);
						this.state.selectedTeamIds = childList;
						//this.treeObj.disableNodes(childList);
					} else {
						this.treeObj.uncheckAll(childList);
						this.state.selectedTeamIds = [];
					}
				}
			}
		}
	};

	checkNumber = (value, oldValue) => {
		const regexp = /^[0-9\b]+$/;
		const regexpWithDecimal = /^(\d*\.)?\d+$/;
		if (
			this.props.selectedMetricDetail.selectedMetric.metricId &&
			this.props.selectedMetricDetail.selectedMetric.metricId === 2
		) {
			// this is for decimal
			if (value === '' || regexpWithDecimal.test(value)) {
				return parseFloat(!Boolean(value) ? 0 : value);
			} else {
				return oldValue;
			}
		} else {
			// this is for number only
			if (value === '' || regexp.test(value)) {
				return parseInt(!Boolean(value) ? 0 : value);
			} else {
				return oldValue;
			}
		}
	};
	getDateDifference = (date, otherDate, keyName) => {
		const datesDifferenceInDays = moment(new Date(otherDate || new Date())).isAfter(
			new Date(formatDate(date) || new Date()),
			'days'
		);
		const daysDiff = moment(new Date(formatDate(date) || new Date())).diff(
			moment(new Date(otherDate || new Date())),
			'days'
		);
		return keyName === 'dueDate' ? (daysDiff > 0 ? date : '') : datesDifferenceInDays ? date : '';
	};
	getValidField(field, fieldType, value, nodeData) {
		let treeData = Object.assign([], nodeData);
		if (fieldType === 'date') {
			let otherKey = 'dueDate';
			let errorMsg = 'Start date should be greater than due date';
			if (field === 'dueDate') {
				otherKey = 'startDate';
				errorMsg = 'Due date should not be lesser than start date';
			}
			if (treeData[0][otherKey]) {
				treeData[0][field] = this.getDateDifference(value, treeData[0][otherKey], field);
			} else {
				treeData[0][field] = value;
			}
			if (treeData[0][field] === '') {
				if (treeData[0]['invalid']) {
					treeData[0]['invalid'][field] = errorMsg;
				} else {
					treeData[0]['invalid'] = {};
					treeData[0]['invalid'][field] = errorMsg;
				}
			} else if (treeData[0]['invalid']) {
				delete treeData[0]['invalid'][field];
			}
		} else {
			treeData[0][field] = this.checkNumber(value, treeData[0][field]);
			// if (!treeData[0][field] || (treeData[0][field] && treeData[0][field].toString().trim() === '')) {
			// 	if (treeData[0]['invalid']) {
			// 		treeData[0]['invalid'][field] = 'This field is required';
			// 	} else {
			// 		treeData[0]['invalid'] = {};
			// 		treeData[0]['invalid'][field] = 'This field is required';
			// 	}
			// } else {
			// 	if (treeData[0]['invalid']) {
			// 		delete treeData[0]['invalid'][field];
			// 	}
			// }
			if (
				treeData[0]['targetValue'] &&
				treeData[0]['startValue'] &&
				treeData[0]['targetValue'] == treeData[0]['startValue']
			) {
				if (treeData[0]['invalid']) {
					treeData[0]['invalid']['targetValue'] = 'Current and Target value is same';
				} else {
					treeData[0]['invalid'] = { targetValue: 'Current and Target value is same' };
				}
			} else if (
				treeData[0]['targetValue'] &&
				treeData[0]['startValue'] &&
				treeData[0]['targetValue'] != treeData[0]['startValue'] &&
				treeData[0]['invalid']
			) {
				delete treeData[0]['invalid']['targetValue'];
			}
		}
		return treeData;
	}
	valueChanged = (NodeId, field, fieldType, value) => {
		let treeData = this.treeObj.getTreeData(NodeId);
		if (fieldType === 'date') {
			value = formatDate(value);
		}
		treeData = this.getValidField(field, fieldType, value, treeData);
		if (treeData[0]['invalid'] && Object.keys(treeData[0]['invalid']).length > 0) {
			//this.state.disableButton = true;
		} else {
			//this.state.disableButton = false;
		}
		this.treeObj.refreshNode(NodeId, treeData);
		this.props.setTreeNodesData(this.treeObj.getTreeData());
	};
	resetForm = (NodeId) => {
		let treeData = this.treeObj.getTreeData(NodeId);
		treeData[0]['dueDate'] = this.props.keyAttribute.dueDate
			? this.props.keyAttribute.dueDate
			: this.props.keyData.dueDate;
		treeData[0]['startDate'] = this.props.keyAttribute.startDate
			? this.props.keyAttribute.startDate
			: this.props.keyData.startDate;
		treeData[0]['startValue'] = this.props.keyAttribute.startValue
			? this.props.keyAttribute.startValue
			: this.props.keyData.startValue;
		treeData[0]['targetValue'] = this.props.keyAttribute.targetValue
			? this.props.keyAttribute.targetValue
			: this.props.keyData.targetValue;
		delete treeData[0]['invalid'];
		this.treeObj.refreshNode(NodeId, treeData);
		this.props.setTreeNodesData(this.treeObj.getTreeData());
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
								keyAttribute={this.props.keyAttribute}
								selectedMetricDetail={this.props.selectedMetricDetail}
								data={data}
								valueChanged={this.valueChanged}
								resetForm={this.resetForm}
								getCurrencyIcon={this.props.getCurrencyIcon}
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
		let missingContributor = [];
		let selectedT = [];
		if (this.props.selectedValues.length > 0) {
			this.props.selectedValues.forEach((selectedVal) => {
				let exists = false;
				this.state.crTeams.forEach((existingTeam) => {
					if (existingTeam.id === selectedVal) {
						exists = true;
					}
				});
				if (!exists) {
					missingContributor.push(selectedVal);
				}
			});
		}
		this.state.crTeams.forEach((existingTeam) => {
			selectedT.push(existingTeam.id);
		});
		if (missingContributor.length > 0) {
			this.setModalProps({
				open: true,
				message: this.props.t('deleteContributorFromTeam'),
				data: {
					missingContributor: missingContributor,
					selectedT: selectedT,
					event: event,
					krContributorDetail: krContributorDetail,
				},
			});
		} else {
			this.props.setSelectedValues(selectedT);
			this.props.setDataUpdated(true);
			this.handleClose();
			this.props.onSaveTeamContributorsDetailClick(event, krContributorDetail, this.state.crTeams);
			this.props.setIsSaveDisabled(false);
			this.setState({ nextClicked: false, prevClicked: false });
		}
	};
	getSelectedNodes = (selectedT) => {
		let nodes = [];
		let parentArr = [];
		let parentTreeData = {};
		selectedT.forEach((nodeId) => {
			let treeData = this.treeObj.getTreeData(nodeId);
			if (treeData.length > 0) {
				if (treeData[0].isParent) {
					parentTreeData[treeData[0].id] = treeData[0];
					treeData[0].children.forEach((child) => {
						if (parentArr.indexOf(child.id) === -1) {
							child['dueDate'] = treeData[0]['dueDate'] != '' ? treeData[0]['dueDate'] : child['dueDate'];
							child['startDate'] = treeData[0]['startDate'] != '' ? treeData[0]['startDate'] : child['startDate'];
							if (treeData[0]['startValue']) {
								child['startValue'] = treeData[0]['startValue'];
							}
							if (treeData[0]['targetValue']) {
								child['targetValue'] = treeData[0]['targetValue'];
							}
							nodes.push(child);
							parentArr.push(child.id);
						}
					});
				} else if (parentArr.indexOf(treeData[0].id) === -1) {
					let parentID = treeData[0].parentID;
					if (treeData[0].parentID && parentTreeData[parentID]) {
						treeData[0]['dueDate'] =
							treeData[0]['dueDate'] != '' ? treeData[0]['dueDate'] : parentTreeData[parentID]['dueDate'];
						treeData[0]['startDate'] =
							treeData[0]['startDate'] != '' ? treeData[0]['startDate'] : parentTreeData[parentID]['startDate'];
						if (parentTreeData[parentID]['startValue'] && !treeData[0]['startValue']) {
							treeData[0]['startValue'] = parentTreeData[parentID]['startValue'];
						}
						if (parentTreeData[parentID]['targetValue'] && !treeData[0]['targetValue']) {
							treeData[0]['targetValue'] = parentTreeData[parentID]['targetValue'];
						}
					}
					parentArr.push(treeData[0].id);
					nodes.push(treeData[0]);
				}
			}
		});
		return nodes;
	};

	handleCancel = () => {
		this.setState({ selectedTeamIds: [], callAgain: true, nextClicked: false, prevClicked: false });
		this.handleClose();
	};

	handleNext = async () => {
		await this.handleInput('');
		const selectedT = this.treeObj.getAllCheckedNodes();
		let nodes = this.getSelectedNodes(selectedT);
		let selectedIDs = nodes.map((field) => field.id);
		this.setState({ nextClicked: true, crTeams: nodes, selectedTeamIds: selectedIDs });
	};

	handleBack = () => {
		this.setState({ nextClicked: false, prevClicked: true });
	};
	deleteContributorFromKR = async (contributor) => {
		await this.props.deleteContributor(contributor, false);
	};
	handleCloseModal = (e, action) => {
		if (action === 1) {
			this.setModalProps({
				open: false,
			});
			this.state.modalProps.data.missingContributor.forEach((contributor) => {
				let childId = contributor.split('_')[1];
				let contributorIs = this.props.contributorDetails.filter((cont) => childId == cont.employeeId);
				if (contributorIs.length > 0) {
					this.deleteContributorFromKR(contributorIs[0]);
				}
			});
			this.props.setSelectedValues(this.state.modalProps.data.selectedT);
			this.props.setDataUpdated(true);
			this.handleClose();
			this.props.onSaveTeamContributorsDetailClick(
				this.state.modalProps.data.event,
				this.state.modalProps.data.krContributorDetail,
				this.state.crTeams
			);
			this.props.setIsSaveDisabled(false);
			this.setState({ nextClicked: false, prevClicked: false });
		} else {
			this.setModalProps({
				open: false,
				data: null,
			});
		}
	};

	render() {
		return (
			<Fragment>
				{this.props.open ? (
					this.state.nextClicked === false ? (
						<Box>
							{this.props.open ? (
								<Box
									className={
										this.props.keyAttribute && !this.props.keyAttribute.goalKeyId
											? 'contributor-details-popover createdPopover'
											: 'contributor-details-popover'
									}
								>
									<ClickAwayListener onClickAway={this.handleClose}>
										<Box className='contributors contibutor-score teams-data' id='custom-scroll'>
											<Box className='tree-view-popover contributor-details-popover'>
												<div className='search-btn'>
													<div className='search-icon'>
														<SearchIcon />
													</div>
													<InputBase
														placeholder={this.props.t('searchTeamMember')}
														className='search-area'
														autoFocus={true}
														onChange={(e) => this.handleInputThrottled(e.target.value)}
													/>
												</div>
												{this.props.treeNodesData != null && this.props.treeNodesData.length > 0 ? (
													<Box>
														<div className='k-widget k-treeview contributor-details-list teams-list'>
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
																autoCheck={false}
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
													<Box className='search-no-record ' display='flex' justifyContent='center'>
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
										{this.state.modalProps && this.state.modalProps.open && (
											<AlertDialog
												module='organization'
												message={this.state.modalProps.message}
												handleCloseModal={this.handleCloseModal}
												modalOpen={this.state.modalProps.open}
											/>
										)}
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
		}, 600),
		[]
	);
	const resetForm = () => {
		props.resetForm(props.data.id.toString());
	};

	return (
		<div className='team-expanded-form'>
			<Box display='flex' justifyContent='space-between'>
				{props.data.isParent === true ? (
					<UserAvatarGroup
						contributorDetails={props.data.children}
						avatarClassName='contributor-people-img'
						avatarGroupClassName='contributor-user-avatar'
					/>
				) : (
					<span className='avatar-box'></span>
				)}

				<span className='disp-flex reset' onClick={resetForm}>
					Reset
				</span>
			</Box>

			<div className='assign-target-title disp-flex'>
				{props.selectedMetricDetail.selectedMetric.metricId &&
				props.selectedMetricDetail.selectedMetric.metricId !== 5 &&
				props.selectedMetricDetail.selectedMetric.metricId !== 4 ? (
					<span className='assign-title disp-flex'>Assign a Target</span>
				) : (
					<span className='assign-title disp-flex'></span>
				)}
			</div>
			<Box className='date-settings'>
				<DatePicker
					id={'kr-start-date'}
					name={''}
					showLabel={false}
					value={props.data['startDate'] ? props.data['startDate'] : startDate ? startDate : ''}
					format='MMM d, yyyy'
					open={true}
					disableToolbar={false}
					module='key-attribute'
					handleDateChange={(date) => {
						valueChanged(date, 'startDate', 'date');
					}}
					error={props.data['invalid'] && props.data['invalid']['startDate'] ? true : false}
					helperText={
						props.data['invalid'] && props.data['invalid']['startDate'] ? props.data['invalid']['startDate'] : ''
					}
				/>
				<DatePicker
					id={'kr-due-date'}
					name={''}
					showLabel={true}
					format='MMM d, yyyy'
					open={true}
					disableToolbar={false}
					value={props.data['dueDate'] ? props.data['dueDate'] : endDate ? endDate : ''}
					handleDateChange={(date) => {
						valueChanged(date, 'dueDate', 'date');
					}}
					error={props.data['invalid'] && props.data['invalid']['dueDate'] ? true : false}
					helperText={props.data['invalid'] && props.data['invalid']['dueDate'] ? props.data['invalid']['dueDate'] : ''}
				/>
			</Box>
			{props.selectedMetricDetail.selectedMetric.metricId &&
			props.selectedMetricDetail.selectedMetric.metricId !== 5 &&
			props.selectedMetricDetail.selectedMetric.metricId !== 4 ? (
				<Box className='kr-metrics-fileds'>
					<Box display='flex'>
						<TextField
							className='current-value'
							label={'Current'}
							placeholder={props.selectedMetricDetail.selectedMetric.metricId === 2 ? '0' : '0'}
							defaultValue={props.data['startValue']}
							fullWidth
							onChange={(e) => {
								valueChanged(e.target.value, 'startValue', 'text');
							}}
							inputProps={{ maxLength: Enums.MAX_LENGTH_CURRENT_TARGET }}
							InputProps={{
								...(props.selectedMetricDetail.selectedMetric.name !== 'Percentage' && {
									inputComponent: NumberFormatComponent,
								}),
								startAdornment: (
									<InputAdornment position='start'>
										{props.selectedMetricDetail.selectedMetric.name === 'Percentage' ? (
											<PercentageIcon />
										) : props.selectedMetricDetail.selectedMetric.name === 'Numbers' ? (
											<NumbersIcon />
										) : (
											props.getCurrencyIcon(
												props.selectedMetricDetail.selectedCurrencyDetail?.name
													? props.selectedMetricDetail.selectedCurrencyDetail.name
													: 'Dollar'
											)
										)}
									</InputAdornment>
								),
							}}
							error={props.data['invalid'] && props.data['invalid']['startValue'] ? true : false}
							helperText={
								props.data['invalid'] && props.data['invalid']['startValue'] ? props.data['invalid']['startValue'] : ''
							}
						/>
						<Box className='matrics-field-seprator' component='span'>
							{'/'}
						</Box>
						<TextField
							className='target-value'
							label={'Target'}
							placeholder={props.selectedMetricDetail.selectedMetric.metricId === 2 ? '0' : '0'}
							defaultValue={props.data['targetValue']}
							fullWidth
							onChange={(e) => {
								valueChanged(e.target.value, 'targetValue', 'text');
							}}
							inputProps={{ maxLength: Enums.MAX_LENGTH_CURRENT_TARGET }}
							InputProps={{
								...(props.selectedMetricDetail.selectedMetric.name !== 'Percentage' && {
									inputComponent: NumberFormatComponent,
								}),
								startAdornment: (
									<InputAdornment position='start'>
										{props.selectedMetricDetail.selectedMetric.name === 'Percentage' ? (
											<PercentageIcon />
										) : props.selectedMetricDetail.selectedMetric.name === 'Numbers' ? (
											<NumbersIcon />
										) : (
											props.getCurrencyIcon(
												props.selectedMetricDetail.selectedCurrencyDetail?.name
													? props.selectedMetricDetail.selectedCurrencyDetail.name
													: 'Dollar'
											)
										)}
									</InputAdornment>
								),
							}}
							error={props.data['invalid'] && props.data['invalid']['targetValue'] ? true : false}
							helperText={
								props.data['invalid'] && props.data['invalid']['targetValue']
									? props.data['invalid']['targetValue']
									: ''
							}
						/>
					</Box>
				</Box>
			) : (
				''
			)}
		</div>
	);
};

export const UserInfo = (props) => {
	let kr = props.userInfo;
	let index = parseInt(kr.id) % 4;
	return (
		<div className='teams-listing'>
			<div className='MuiListItemAvatar-root'>
				{kr && kr.imagePath ? (
					<div className='MuiAvatar-root MuiAvatar-circle avatar-default'>
						<img alt={`${kr.fullName}`} src={kr.imagePath} className='MuiAvatar-img' />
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
							fullName: kr.fullName,
						})}
					</div>
				)}
			</div>
			<div className='contributor-info'>
				<div className={`MuiListItemText-root contributor-name MuiListItemText-multiline`}>
					<span className='MuiTypography-root MuiListItemText-primary MuiTypography-body1 MuiTypography-displayBlock'>
						{kr.fullName}
					</span>
					{kr.isParent ? (
						<p
							className='MuiTypography-root MuiListItemText-secondary MuiTypography-body2 MuiTypography-colorTextSecondary MuiTypography-displayBlock'
							style={{
								backgroundColor: getRandomBackgroundColor(kr.backGroundColorCode),
								color: getRandomColor(kr.colorCode),
							}}
						>
							{kr.secondaryText}
						</p>
					) : (
						''
					)}
				</div>
				{kr.isParent ? (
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
