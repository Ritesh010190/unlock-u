import React from 'react';
import {
	TreeViewComponent,
	AccordionComponent,
	AccordionItemDirective,
	AccordionItemsDirective,
} from '@syncfusion/ej2-react-navigations';
import {
	Avatar,
	Box,
	Checkbox,
	ListItemText,
	Typography,
	ListItemAvatar,
	InputBase,
	Button,
	Chip,
	FormControlLabel,
	TextField,
} from '@material-ui/core';
import DatePicker from '../../../components/Common/DatePicker';
import { getUserDetails, getUserName } from '../../../config/utils';
import { SearchIcon, ExpandArrowIcon, AddIconSvg, DashIcon, EditTreeIcon } from '../../../config/svg/CommonSvg';
import { CancelIcon } from '../../../config/svg/Action';
import { enableRipple } from '@syncfusion/ej2-base';
import { Popper } from '@material-ui/core';
import { ClickAwayListener } from '@material-ui/core';
enableRipple(true);

export interface NodesProps {
	id: string;
	fullname: string;
	checked?: boolean;
	children?: NodesProps[];
	membersCount?: number;
	teamCount?: number;
	secondaryText?: string;
	imagePath?: string;
	hasForm?: boolean;
	isChecked?: boolean;
}

export const TeamsOkr: React.FC<any> = (props) => {
	const {
		setSelectedTeams,
		selectedTeams,
		selectedValues,
		setSelectedValues,
		treeNodesData,
		open,
		showChips,
		setOpen,
		setShowChips,
		callTreeNodes,
		setTreeNodesData,
		searchNode,
		teamsLoading,
	} = props;
	let fields = { dataSource: treeNodesData, id: 'id', text: 'fullname', child: 'children' };
	let treeObj: TreeViewComponent;
	let selectedTeamsIds: any[] = [];
	let disableButton: any = false;

	const nodeTemplate = (data: NodesProps) => {
		if (data.hasForm) {
			return (
				<AccordionComponent>
					<AccordionItemsDirective>
						<AccordionItemDirective
							header={(e: any) => {
								return <UserInfo userInfo={data} />;
							}}
							content={(e: any) => {
								return <PageFormSection data={data} />;
							}}
						/>
					</AccordionItemsDirective>
				</AccordionComponent>
			);
		} else {
			return <UserInfo userInfo={data} />;
		}
	};

	const nodeChecked = (data: any) => {
		if (data.data[0].isChecked == 'true') {
			selectedTeamsIds.push(data.data[0].id);
		} else {
			const index = selectedTeamsIds.indexOf(data.data[0].id, 0);
			if (index > -1) {
				selectedTeamsIds.splice(index, 1);
			}
		}
		if (selectedTeamsIds?.length > 0) {
			disableButton = false;
		} else {
			disableButton = true;
		}
	};

	const handleClose = () => {
		setOpen(false);
	};

	const onSearchData = (searchString: any) => {
		searchNode(searchString);
	};

	const handleDelete = (nodeId: string) => {
		let filterTeams: any[] = [];
		selectedTeams.forEach((data: any) => {
			if (data.id != nodeId) {
				filterTeams.push(data);
			}
		});
		setSelectedTeams(filterTeams);
	};

	const editTree = () => {
		callTreeNodes();
	};

	const handleSave = () => {
		handleClose();
		const selectedT: string[] = treeObj.getAllCheckedNodes();
		setSelectedValues(selectedT);
		let nodes: any[] = getSelectedNodes(selectedT);

		for (let ii = 0; ii < nodes?.length; ii++){
			nodes[ii].teamId = nodes[ii].id;
			nodes[ii].goalObjectiveId = 0;
			nodes[ii].teamEmployees = [];
		}
		
		setSelectedTeams(nodes);
		if (nodes.length > 0) {
			setShowChips(true);
		} else {
			setShowChips(false);
		}
	};

	const getSelectedNodes = (selectedT: string[]) => {
		let nodes: any[] = [];
		selectedT.forEach((nodeId: string) => {
			let treeData = treeObj.getTreeData(nodeId);
			if (treeData.length > 0) {
				nodes.push(treeData[0]);
			}
		});
		return nodes;
	};

	const selectAllChanged = (e: any, checked: boolean) => {
		if (checked === true) {
			treeObj.checkAll();
		} else {
			treeObj.uncheckAll();
		}
	};

	const getUserInfoSection = (kr: any, isParent: boolean = false, parentIndex: number = 0) => {
		return (
			<Box className=' teams-listing'>
				<ListItemAvatar>
					{kr && kr.imagePath ? (
						<Avatar className='avatar-default' alt={`${kr.fullname}`} src={kr.imagePath} />
					) : (
						<Avatar className='avatar-default'>
							{getUserName({
								firstName: '',
								lastName: '',
								fullName: kr.fullname,
							})}
						</Avatar>
					)}
				</ListItemAvatar>
				<Box className='contributor-info'>
					<ListItemText className='contributor-name' primary={kr.fullname} secondary={kr.secondaryText} />
					<Typography variant='body2'>
						{kr.teamCount != undefined ? <span className='secondary-text-span'>{kr.teamCount} Teams</span> : ''}
						{kr.membersCount != undefined && kr.teamCount != undefined ? (
							<span className='secondary-text-span'> | </span>
						) : (
							''
						)}
						{kr.membersCount != undefined ? <span className='secondary-text-span'>{kr.membersCount} Members</span> : ''}
					</Typography>
				</Box>
			</Box>
		);
	};

	return (
		<Box>
			{open ? (
				<Box className='contributor-details-popover'>
					<ClickAwayListener onClickAway={handleClose}>
						<Box className='contributors contibutor-score teams-data'>
							<Box className='contributor-details-popover'>
								<div className='search-btn'>
									<div className='search-icon'>
										<SearchIcon />
									</div>
									<InputBase
										placeholder={'Search Team'}
										className='search-area'
										autoFocus={true}
										onChange={(e) => onSearchData(e)}
									/>
								</div>
								{treeNodesData != null && treeNodesData.length > 0 ? (
									<Box>
										<div className='select-all'>
											<FormControlLabel
												control={
													<Checkbox
														onChange={(e, checked) => {
															selectAllChanged(e, checked);
														}}
														name='checkedA'
														style={{
															transform: 'scale(1.2)',
														}}
														size='small'
													/>
												}
												label='Select All'
											/>
										</div>
										<div className='k-widget k-treeview contributor-details-list teams-list' id='custom-scroll'>
											<TreeViewComponent
												ref={(treeview) => {
													treeObj = treeview as TreeViewComponent;
												}}
												showCheckBox={true}
												fields={fields}
												nodeTemplate={nodeTemplate.bind(this)}
												nodeChecked={nodeChecked}
											/>
										</div>

										<div className='teams-okr-btns'>
											<Button className='cancelBtnClass button-blue-text' color='primary' onClick={handleClose}>
												cancel
											</Button>
											<Button
												disabled={disableButton}
												className='button-blue-filled'
												color='primary'
												onClick={handleSave}
											>
												Save
											</Button>
										</div>
									</Box>
								) : teamsLoading ? (
									<div className='teams-loader'>
										<span>Loading...</span>
									</div>
								) : (
									<div className='no-teams'>
										<span>No Teams Found</span>
									</div>
								)}
							</Box>
						</Box>
					</ClickAwayListener>
				</Box>
			) : (
				<span></span>
			)}
			{showChips ? (
				<Box>
					<Box className='teams-chips'>
						{selectedTeams[0] ? (
							<Chip
								label={selectedTeams[0].fullname}
								onDelete={() => {
									handleDelete(selectedTeams[0].id);
								}}
							/>
						) : (
							''
						)}
						{selectedTeams[1] ? (
							<Chip
								label={selectedTeams[1].fullname}
								onDelete={() => {
									handleDelete(selectedTeams[1].id);
								}}
							/>
						) : (
							''
						)}
						{selectedTeams.length > 2 ? <span className='plus-more-icon'> + {selectedTeams.length - 2} </span> : ''}
						<span className='edit-tree' onClick={editTree}>
							<EditTreeIcon />
						</span>
					</Box>
				</Box>
			) : (
				<span></span>
			)}
		</Box>
	);
};

export const PageFormSection: React.FC<any> = (props) => {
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

export const UserInfo: React.FC<any> = (props) => {
	let kr = props.userInfo;
	//console.log(props)
	return (
		<Box className=' teams-listing'>
			<ListItemAvatar>
				{kr && kr.imagePath ? (
					<Avatar className='avatar-default' alt={`${kr.fullname}`} src={kr.imagePath} />
				) : (
					<Avatar className='avatar-default'>
						{getUserName({
							firstName: '',
							lastName: '',
							fullName: kr.fullname,
						})}
					</Avatar>
				)}
			</ListItemAvatar>
			<Box className='contributor-info'>
				<ListItemText className='contributor-name' primary={kr.fullname} secondary={kr.secondaryText} />
				<Typography variant='body2'>
					{kr.teamCount != undefined ? <span className='secondary-text-span'>{kr.teamCount} Teams</span> : ''}
					{kr.membersCount != undefined && kr.teamCount != undefined ? (
						<span className='secondary-text-span'> | </span>
					) : (
						''
					)}
					{kr.membersCount != undefined ? <span className='secondary-text-span'>{kr.membersCount} Members</span> : ''}
				</Typography>
			</Box>
		</Box>
	);
};
