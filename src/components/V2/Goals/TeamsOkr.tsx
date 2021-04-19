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
	FormControlLabel,
} from '@material-ui/core';
import { getUserDetails, getUserName } from '../../../config/utils';
import { SearchIcon, ExpandArrowIcon } from '../../../config/svg/CommonSvg';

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
		setTreeNodesData,
		searchNode,
	} = props;
	let fields = { dataSource: treeNodesData, id: 'id', text: 'name', child: 'children' };

	const nodeTemplate = (data: any) => {
		return getUserInfoSection(data);
	};

	const nodeChecked = (data: any) => {
		console.log(data);
	};

	const onSearchData = (searchString: any) => {
		searchNode(searchString);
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
						inputProps={{ 'aria-label': 'Search Team' }}
						onChange={(e) => onSearchData(e)}
					/>
				</div>
				<div className='k-widget k-treeview contributor-details-list teams-list'>
					{treeNodesData != null && treeNodesData.length > 0 ? (
						<TreeViewComponent
							showCheckBox={true}
							fields={fields}
							allowEditing
							allowDragAndDrop
							nodeTemplate={nodeTemplate}
							nodeChecked={nodeChecked}
						/>
					) : (
						<span></span>
					)}
				</div>
			</Box>
		</Box>
	);
};
