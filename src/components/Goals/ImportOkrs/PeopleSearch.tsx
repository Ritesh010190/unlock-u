import React, { useState, useEffect } from 'react';
import { Avatar, Box, Checkbox, Chip, Collapse, Slider, Tooltip, Typography } from '@material-ui/core';
import { SearchField } from '../../Common/SearchField';
import { CycleDropdownQuickLinks } from '../../Common/CycleDropdownQuickLinks';
import { OKRButton } from '../../Common/OKRButton';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../../../config/svg/formElementIcons';
import { getRandomBackgroundColor, getRandomColor, getUserDetails } from '../../../config/utils';
import NofoundImg from '../../../images/no-found-conversation.svg';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import { EditIcon } from '../../../config/svg/CommonSvgIcon';
import GlobalSearch from '../../Common/GlobalSearch';
import { getUserName } from '../../../config/utils';
import { NoSearchRecord } from '../../Admin/CommonComponent/NoSearchRecord';

export const PeopleSearch: React.FC<any> = (props) => {
	const { t } = props;
	const [expandedKrList, setExpandedKrList] = useState<number[]>([]);
	const handleExpandKeyResult = (e: any, okr: any) => {
		let list = Object.assign([], expandedKrList);
		const elementIndex = list.indexOf(okr.goalObjectiveId);
		if (elementIndex !== -1) {
			list.splice(elementIndex, 1);
		} else {
			list.push(okr.goalObjectiveId);
		}
		setExpandedKrList(list);
	};
	const [isCurrentCycleImport, setIsCurrentCycleImport] = useState<string>('');
	const [isPreviousCycleImport, setIsPreviousCycleImport] = useState<any[]>([]);
	const [pastCycles, setPastCycles] = useState<any[]>([]);
	const [futureCycles, setFutureCycles] = useState<any[]>([]);
	const userDetail: any = getUserDetails();
	const [filteredList, setFilteredList] = useState<any[]>([]);
	const [goalNatureData, setGoalNatureData] = useState<any>({});
	const [currentCycleSelection, setCurrentCycleSelection] = useState<any[]>([]);
	const [selectedPeople, setSelectedPeople] = useState<any>({});

	useEffect(() => {
		let myOkrImportDropdown: any = [];
		let lastTwoPreviousYear: any = [];
		let dataFound = false;
		let past: any[] = [];
		let future: any[] = [];
		props.teamCycleDetails?.forEach((cycleData: any) => {
			let yearCycleData = { ...cycleData, quarterDetails: [] };
			cycleData.quarterDetails?.forEach((cycleOkrData: any) => {
				if (cycleOkrData.isCurrentQuarter === true) {
					lastTwoPreviousYear = myOkrImportDropdown.slice(-2);
					dataFound = true;
					setIsCurrentCycleImport(cycleOkrData.organisationCycleId);
					past.push(yearCycleData);
					yearCycleData.quarterDetails = [];
				}
				yearCycleData.quarterDetails.push(cycleOkrData);
				!dataFound && myOkrImportDropdown.push(cycleOkrData.organisationCycleId);
			});
			if (!dataFound) {
				past.push(yearCycleData);
			} else {
				future.push(yearCycleData);
			}
		});
		setFutureCycles(future);
		setPastCycles(past);
		setIsPreviousCycleImport(lastTwoPreviousYear);
		fetchMyOkrData(lastTwoPreviousYear, '', 10, 0);
		let natureD: any = {};
		props.okrMasterData?.okrNature.forEach((item: any, index: number) => {
			natureD[item.okrNatureId] = item.name;
		});
		setGoalNatureData(natureD);
	}, [selectedPeople.employeeId]);

	useEffect(() => {
		if (props.myOkrImportDataStatus === 'success') {
			const list: any = Object.assign([], props.myOkrImportData?.records);
			setFilteredList(list);
		}
	}, [props.myOkrImportDataStatus]);

	const fetchMyOkrData = (cycleId: any[], searchText: string, pageSize: number, pageIndex: number) => {
		const payload: any = {
			employeeId: selectedPeople.employeeId,
			cycleId: cycleId,
			search: searchText,
			pageSize: pageSize,
			pageIndex: pageIndex,
		};
		setCurrentCycleSelection(cycleId);
		props.postMyOkrImport(payload);
	};

	const handleCycleClick = (type: number, cycleId = 0) => {
		if (type === 2) {
			fetchMyOkrData([isCurrentCycleImport], '', 10, 0);
		} else if (type === 1) {
			fetchMyOkrData(isPreviousCycleImport, '', 10, 0);
		} else if (type === 3) {
			fetchMyOkrData([cycleId], '', 10, 0);
		}
	};

	const performSearch = (searchString: string, currentCycleS: any) => {
		console.log(currentCycleS);
		fetchMyOkrData(currentCycleS, searchString, 10, 0);
	};
	const onSelectedUser = (selectedUser: any) => {
		setSelectedPeople(selectedUser[0]);
	};
	const handlePeopleEdit = () => {
		setSelectedPeople({});
	};
	console.log('dddd', selectedPeople.employeeId);
	return (
		<Box className='drawer-form-fields'>
			
		</Box>
	);
};
