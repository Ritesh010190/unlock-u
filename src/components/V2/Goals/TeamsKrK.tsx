import React, { Fragment, useState, useCallback } from 'react';
import noRecordFound from '../../../images/search-placeholder.svg';
import {
	Avatar,
	Box,
	Typography,
	InputBase,
	Chip,
	Menu,
	Tooltip,
	Button,
	ListItem,
	Checkbox,
	ListItemIcon,
	ListItemText,
	Collapse,
	List,
	TextField,
	InputAdornment,
} from '@material-ui/core';
import { getUserName, getRandomBackgroundColor, getRandomColor, formatDate } from '../../../config/utils';
import { EditTreeIcon, CrossIconSvg } from '../../../config/svg/CommonSvg';
import { ClickAwayListener } from '@material-ui/core';
import CloseIcon from '@material-ui/icons/Close';
import AlertDialog from '../../Common/Dialog';
import { TeamContributorDetail } from './KeyResult/TeamContributorDetail';
import { SearchIcon } from '../../../config/svg/CommonSvg';
import _, { debounce } from 'lodash';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import DatePicker from '../../../components/Common/DatePicker';
import { Enums } from '../../../config/enums';
import { NumberFormatComponent } from '../../Common/NumberFormat';
import { BooleanIcon, CurrencyIcon, NumbersIcon, PercentageIcon } from '../../../config/svg/MyGoalSvg';

export const TeamsKrK: React.FC<any> = (props) => {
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
		keyAttribute,
		selectedContributorDetails,
		okrMasterData,
		onSaveContributorDetailClick,
		contributorDetails,
		deleteContributor,
		setSelectedValues,
		onSaveTeamContributorsDetailClick,
		completeOrgData,
		setTreeNodesData,
		getCurrencyIcon,
		selectedMetricDetail,
	} = props;

	const [modalProps, setModalProps] = useState<any>({
		open: false,
		deleteNodeId: 0,
		anchorEl: null,
		message: '',
	});
	const [nextClicked, setNextClicked] = useState<boolean>(false);
	const [prevClicked, setPrevClicked] = useState<boolean>(false);
	const [crTeams, setCrTeams] = useState<any[]>([]);
	const [selectedTeamIds, setSelectedTeamIds] = useState<any[]>([]);
	const [isParentChecked, setIsParentChecked] = useState<boolean>(false);
	const [isParentOpen, setIsParentOpen] = useState<boolean>(true);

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

	const getColor = (id: any, key: any) => {
		const getSelected =
			treeNodesData &&
			treeNodesData.filter((item: any) => {
				return item.id === parseInt(id);
			});
		return getSelected && getSelected.length > 0 && getSelected[0][key];
	};

	const deleteContributorFromKR = async (contributor: any) => {
		await deleteContributor(contributor, false);
	};

	const handleCloseModal = (e: any, action: any) => {
		if (action === 1) {
			setModalProps({
				...modalProps,
				open: false,
			});
			modalProps.data.missingContributor.forEach((contributor: any) => {
				let childId = contributor.split('_')[1];
				let contributorIs = contributorDetails.filter((cont: any) => childId == cont.employeeId);
				if (contributorIs.length > 0) {
					deleteContributorFromKR(contributorIs[0]);
				}
			});
			setSelectedValues(modalProps.data.selectedT);
			handleClose();
			onSaveTeamContributorsDetailClick(modalProps.data.event, modalProps.data.krContributorDetail, crTeams);
			setNextClicked(false);
			setPrevClicked(false);
		} else {
			setModalProps({
				...modalProps,
				data: null,
			});
		}
	};

	const handleCancel = () => {
		setNextClicked(false);
		setPrevClicked(false);
		//this.setState({ selectedTeamIds: [], callAgain: true, nextClicked: false, prevClicked: false });
		handleClose();
	};

	const handleBack = () => {
		setNextClicked(false);
		setPrevClicked(true);
	};

	const handleInputThrottled = (value: any) => {
		delayedQuery(value);
	};

	const delayedQuery = useCallback(
		_.debounce((q) => handleInput(q), 500),
		[]
	);
	const handleInput = (searchString: any) => {
		let filteredData = [];
		let objData = Object.assign([], completeOrgData);
		let treeData1 = [];
		let treeData: any = treeNodesData;
		let element: any;
		if (treeData && treeData.length > 0) {
			element = Object.assign({}, treeData[0]);
		} else {
			element = Object.assign({}, completeOrgData[0]);
		}
		let childData: any[] = [];
		if (completeOrgData && completeOrgData.length > 0) {
			let hasParent = false;
			if (selectedTeamIds.indexOf(completeOrgData[0].id.toString()) !== -1) {
				element.expanded = true;
				element.isChecked = true;
				completeOrgData[0].expanded = true;
				completeOrgData[0].isChecked = true;
				hasParent = true;
			}
			completeOrgData[0].children.forEach((child: any, key: any) => {
				let childIndex = -1;
				if (element.children) {
					childIndex = element.children.findIndex((child1: any) => child.id == child1.id);
				}
				if (childIndex > -1) {
					childData.push(element.children[childIndex]);
					element.expanded = true;
				} else {
					childData.push(child);
				}
				if (selectedTeamIds.indexOf(childData[key].id.toString()) !== -1) {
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
			let dataToAdd = Object.assign({});
			if (teamData.fullName.toLowerCase().indexOf(searchString.toLowerCase()) > -1) {
				dataToAdd = teamData;
			} else if (teamData.children && teamData.children.length > 0) {
				let childToAdd: any[] = [];
				teamData.children.forEach((childData: any) => {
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
			setTreeNodesData(filteredData);
		} else {
			setTreeNodesData(treeData1);
		}
	};

	const handleNext = async () => {
		//await handleInput('');
		//const selectedT = this.treeObj.getAllCheckedNodes();
		//let nodes = this.getSelectedNodes(selectedT);
		//let selectedIDs = nodes.map((field) => field.id);
		//this.setState({ nextClicked: true, crTeams: nodes, selectedTeamIds: selectedIDs });
	};

	const parentOpen = () => {
		setIsParentOpen(!isParentOpen);
	};

	const parentSelected = (item: any, e: any) => {
		item.hasForm = !item.hasForm;
		setIsParentChecked(!isParentChecked);
		console.log(item, e.target.checked);
		let selectedIds: any[] = [];
		if (isParentChecked === true) {
			item.children.forEach((child: any) => {});
		}
		setSelectedTeamIds(selectedIds);
	};

	const childSelected = (item: any, e: any) => {
		console.log(e);
	};

	return (
		<Fragment>
			{open ? (
				nextClicked === false ? (
					<Box
						className={
							keyAttribute && !keyAttribute.goalKeyId
								? 'contributor-details-popover createdPopover'
								: 'contributor-details-popover'
						}
					>
						<ClickAwayListener onClickAway={handleClose}>
							<Box className='contributors contibutor-score teams-data' id='custom-scroll'>
								<Box className='tree-view-popover contributor-details-popover'>
									<div className='search-btn'>
										<div className='search-icon'>
											<SearchIcon />
										</div>
										<InputBase
											placeholder={t('searchTeamMember')}
											className='search-area'
											autoFocus={true}
											onChange={(e: any) => handleInputThrottled(e.target.value)}
										/>
									</div>
									{treeNodesData != null && treeNodesData.length > 0 ? (
										<Box>
											{console.log(treeNodesData)}
											<div className='k-widget k-treeview contributor-details-list teams-list'>
												{treeNodesData.map((item: any) => (
													<Box>
														<ListItem>
															<ListItemIcon>
																<Checkbox
																	edge='end'
																	size='medium'
																	onChange={(e) => {
																		parentSelected(item, e);
																	}}
																/>
															</ListItemIcon>
															<ListItemText
																onClick={() => {
																	parentOpen();
																}}
															>
																<UserInfo userInfo={item} chartProps={props} />
															</ListItemText>
														</ListItem>
														{(item.hasForm || selectedTeamIds.indexOf(item.id) !== -1) && (
															<div className='child'>
																{' '}
																<PageFormSection
																	keyAttribute={keyAttribute}
																	selectedMetricDetail={selectedMetricDetail}
																	data={item}
																	valueChanged={() => {}}
																	resetForm={() => {}}
																	getCurrencyIcon={getCurrencyIcon}
																/>
															</div>
														)}
														{item.children.map((child: any) => (
															<Collapse className='tree-child' in={isParentOpen} timeout='auto' unmountOnExit>
																<List component='div' disablePadding>
																	<ListItem>
																		<ListItemIcon>
																			<Checkbox
																				edge='end'
																				size='medium'
																				checked={isParentChecked && isParentChecked}
																				onChange={(e) => {
																					childSelected(item, e);
																				}}
																			/>
																		</ListItemIcon>
																		<ListItemText>
																			<UserInfo userInfo={child} chartProps={props} />
																		</ListItemText>
																	</ListItem>
																</List>
															</Collapse>
														))}
													</Box>
												))}
											</div>

											<div className='teams-okr-btns'>
												<Button className='cancelBtnClass button-blue-text' color='primary' onClick={handleCancel}>
													Cancel
												</Button>

												<Button className='button-blue-filled' color='primary' onClick={handleNext}>
													Next
												</Button>
											</div>
										</Box>
									) : teamsLoading ? (
										<div className='teams-loader'>
											<span>Loading...</span>
										</div>
									) : (
										<Box className='search-no-record ' display='flex' justifyContent='center'>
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
					<Box>
						<Box className='contributor-details-popover'>
							<ClickAwayListener onClickAway={handleClose}>
								<Box className='contributors contibutor-score teams-data'>
									<Box className='tree-view-popover contributor-details-popover'>
										<TeamContributorDetail
											t={t}
											selectedContributorDetails={selectedContributorDetails}
											keyAttribute={keyAttribute}
											okrMasterData={okrMasterData}
											onHandleCancelClick={handleCancel}
											handleBack={handleBack}
											onSaveContributorDetailClick={onSaveContributorDetailClick}
										></TeamContributorDetail>
									</Box>
									{modalProps && modalProps.open && (
										<AlertDialog
											module='organization'
											message={modalProps.message}
											handleCloseModal={handleCloseModal}
											modalOpen={modalProps.open}
										/>
									)}
								</Box>
							</ClickAwayListener>
						</Box>
					</Box>
				)
			) : (
				<span></span>
			)}
		</Fragment>
	);
};

export const UserInfo = (props: any) => {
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

export const PageFormSection = (props: any) => {
	const [startDate, setStartDate] = useState('');
	const [endDate, setEndDate] = useState('');
	const valueChanged = (value: any, field: any, type: any) => {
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
		debounce(async (value: any, field: any, type: any) => {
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
					handleDateChange={(date: any) => {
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
					handleDateChange={(date: any) => {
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
