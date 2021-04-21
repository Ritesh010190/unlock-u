import React from 'react';
import { TreeViewComponent } from '@syncfusion/ej2-react-navigations';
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
} from '@material-ui/core';
import { getUserDetails, getUserName } from '../../../config/utils';
import { SearchIcon, ExpandArrowIcon, AddIconSvg, DashIcon } from '../../../config/svg/CommonSvg';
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
	let myRef: any = React.createRef();
	const nodeTemplate = (data: any) => {
		return getUserInfoSection(data);
	};

	const nodeChecked = (data: any) => {
		console.log(data);
	};

	const handleClose = () => {
		setOpen(false);
	};

	const onSearchData = (searchString: any) => {
		searchNode(searchString);
	};

	const handleDelete = () => {
		console.info('You clicked the delete icon.');
	};

	const editTree = () => {
		callTreeNodes();
	};

	const handleSave = () => {
		handleClose();
		setShowChips(true);
	};

	const selectAllChanged = (e: any) => {
		console.log(e);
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
														onChange={(e) => {
															selectAllChanged(e);
														}}
														name='checkedA'
													/>
												}
												label='Select All'
											/>
										</div>
										<div className='k-widget k-treeview contributor-details-list teams-list' id='custom-scroll'>
											<TreeViewComponent
												ref={myRef}
												showCheckBox={true}
												fields={fields}
												nodeTemplate={nodeTemplate}
												nodeChecked={nodeChecked}
											/>
										</div>

										<div className='teams-okr-btns'>
											<Button className='cancelBtnClass button-blue-text' color='primary' onClick={handleClose}>
												cancel
											</Button>
											<Button
												//disabled={checkForUpdate()}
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
				<Box className='teams-chips'>
					<Chip label='Deletable primary' onDelete={handleDelete} color='primary' />
					<span onClick={editTree}>edit</span>
				</Box>
			) : (
				<span></span>
			)}
		</Box>
	);
};
