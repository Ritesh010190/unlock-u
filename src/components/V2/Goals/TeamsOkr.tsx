import React, { Fragment } from 'react';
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
import TreeView from '@material-ui/lab/TreeView';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import ChevronRightIcon from '@material-ui/icons/ChevronRight';
import TreeItem from '@material-ui/lab/TreeItem';
import { Enums } from '../../../config/enums';

interface TeamsOkrProps {
	data: NodesProps;
	firstName?: String;
	lastName?: String;
	imagePath?: string;
	fullName?: String;
	designation?: String;
	contributorsContribution?: String | Number;
	updatedOn?: any;
	isSource?: boolean;
}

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

	const getTeamsData = (kr: NodesProps, isParent: boolean, parentId?: string, parentIndex: number = 0) => {
		return (
			<Box className='teams-data-list teams-listing'>
				<div className='k-checkbox-wrapper'>
					{!isParent ? (
						<FormControlLabel
							control={
								<Checkbox
									name='file'
									checked={kr.checked}
									value={kr.checked}
									onChange={(e) => {
										onSelect(kr, isParent, parentId, parentIndex);
									}}
								/>
							}
							label={<>{getUserInfoSection(kr, isParent, parentIndex)}</>}
							key={kr.id}
						/>
					) : (
						<span className='k-in'>{getUserInfoSection(kr, isParent, parentIndex)}</span>
					)}
				</div>
			</Box>
		);
	};

	const getUserInfoSection = (kr: NodesProps, isParent: boolean, parentIndex: number = 0) => {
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
                        {(kr.membersCount != undefined && kr.teamCount != undefined) ? <span className='secondary-text-span'> | </span> : ''}
                        {kr.membersCount != undefined ? <span className='secondary-text-span'>{kr.membersCount} Members</span>: ''}
					</Typography>
				</Box>
				<Box className='checkall'>
					{isParent && (
						<span
							onClick={(e) => {
								selectAll(e, kr.id, parentIndex);
							}}
						>
							Select All
						</span>
					)}
				</Box>
			</Box>
		);
	};
	const selectAll = (e: any, id: string, index: number) => {
		e.preventDefault();
		let nodesData = Object.assign([], treeNodesData);
		if (nodesData && nodesData[index]) {
			nodesData[index].children?.forEach((child: NodesProps) => {
				if (!selectedValues.includes(child.id)) {
					selectedValues.push(child.id);
					child.checked = true;
				}
			});
			setSelectedValues(selectedValues);
			setTreeNodesData(nodesData);
		}
	};
	const renderTree = (nodes: NodesProps, parentId?: string, parentIndex?: number) => {
		return (
			<TreeItem
				key={nodes.id}
				nodeId={nodes.id}
				label={getTeamsData(nodes, nodes.children ? true : false, nodes.id, parentIndex)}
				icon={nodes.children && <ExpandArrowIcon />}
				onLabelClick={() => {}}
				onIconClick={() => {}}
			>
				{Array.isArray(nodes.children) ? nodes.children.map((node) => renderTree(node, nodes.id, parentIndex)) : null}
			</TreeItem>
		);
	};
	const onSelect = (nodeData: NodesProps, isParent: boolean, parentId?: string, parentIndex: number = 0) => {
		if (!isParent) {
			let added: boolean = true;
			let selVal = selectedValues;
			if (selectedValues.includes(nodeData.id)) {
				selVal = selectedValues.filter((nodeId: string) => nodeData.id !== nodeId);
				added = false;
				let updatedTeams = selectedTeams.filter((person: any) => person.teamId !== nodeData.id);
				setSelectedTeams([...updatedTeams]);
			} else {
				let nodesToSave = {
					teamId: nodeData.id,
					goalObjectiveId: Enums.ZERO,
					teamEmployees: [],
				};
				setSelectedTeams([...selectedTeams, nodesToSave]);
				selVal.push(nodeData.id);
			}
			setSelectedValues(selVal);
			treeNodesData[parentIndex].children.forEach((child: NodesProps) => {
				if (child.id === nodeData.id) {
					child.checked = added;
				}
			});
		}
	};

	const onSearchData = (searchString: any) => {
		searchNode(searchString);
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
						<Tree data={treeNodesData} setFieldValue={props.setFieldValue} renderTree={renderTree} />
					) : (
						<span></span>
					)}
				</div>
			</Box>
		</Box>
	);
};

const Tree = (props: any) => {
	const { data, renderTree } = props;

	return (
		<>
			{data &&
				data.length &&
				data.map((nodeData: NodesProps, idx: number) => (
					<TreeView
						defaultCollapseIcon={<ExpandMoreIcon />}
						defaultExpanded={['root']}
						defaultExpandIcon={<ChevronRightIcon />}
						multiSelect
					>
						{renderTree(nodeData, nodeData.id, idx)}
					</TreeView>
				))}
		</>
	);
};
