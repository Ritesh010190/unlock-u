import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Tab, Tabs, Badge, ListItem, ListItemAvatar, ListItemText, Avatar } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { PopperMenu } from '../Admin/CommonComponent/PopperMenu';
import { BottomArrowIcon, OrgIcon } from '../../config/svg/CommonSvgIcon';
import AlignmentMapChart from './AlignmentMapChart';
import employees from './data-js';
import { useDispatch, useSelector } from 'react-redux';
import { getAlignmentApiCall } from '../../action/alignment';
import { getUserDetails } from '../../config/utils';
import { getLocalStorageItem } from '../../services/StorageService';
import { getMyTeamDetails } from '../../action/myGoal';
import { Enums } from '../../config/enums';

export const AlignmentRoot: React.FC<any> = (props: any) => {
	const { children, value, index, tabMainValue, ...other } = props;
	const dispatch = useDispatch();
	let userDetail = getUserDetails();
	const year = getLocalStorageItem('currentYear' || 'year') || null;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const [treeData, setTreeData] = useState([]);
	const [organisations, setOrganisations] = useState<any[]>([]);
	const [selectedYear, setSelectedYear] = useState<any>(getLocalStorageItem('year') || year);
	const { alignmentStatus, alignDataResult } = useSelector((state: any) => state.alignReducer);
	const [selectedTeamDetails, setSelectedTeamDetails] = useState({});
	const [selectedUserDetails, setSelectedUserDetails] = useState(userDetail);


	useEffect(() => {
		setSelectedTeamDetails({});
		getAlignment();
		getTeamDetails();
	}, []);

	useEffect(() => {
		if (alignDataResult) {
			console.log(alignDataResult);
			let parentId = '';
			let alData = alignDataResult.map((item: any) => {
				let data = { ...item, parentId: parentId, id: item.goalObjectiveId, _expanded: true };
				parentId = item.goalObjectiveId;
				return data;
			});
			setTreeData(alData);
		}
	}, [alignDataResult]);
	const loadTeamData = (team: any) => {
		setSelectedTeamDetails(team);
		getAlignment(team.teamId);
	};
	const getAlignment = (teamId = 0) => {
		dispatch(getAlignmentApiCall(`empId=${userDetail?.employeeId}&cycle=${cycleId}&teamId=${teamId}`));
	};

	const getTeamDetails = async () => {
		let response: any = await dispatch(
			getMyTeamDetails(`empId=${userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`)
		);
		if (
			response?.data &&
			response?.data?.status === Enums.STATUS_SUCCESS &&
			response?.data?.entityList &&
			response?.data?.entityList.length > 0
		) {
			response?.data?.entityList?.sort(
				(a: any, b: any) => b.keyCount - a.keyCount || a.teamScore - b.teamScore || a.teamName.localeCompare(b.teamName)
			);
			const { entityList } = response?.data;
			console.log(entityList);
			setOrganisations(entityList);
		} else {
			setOrganisations([]);
		}
	};
	return (
		<Box>
			<AlignmentMapChart
				loadTeamData={loadTeamData}
				selectedTeamDetail={selectedTeamDetails}
				organisations={organisations}
				completeData={treeData}
				data={treeData}
				tabMainValue={tabMainValue}
				selectedUserDetails={selectedUserDetails}
			/>
		</Box>
	);
};
