import { Avatar, Box, Typography } from '@material-ui/core';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { EditIcon } from '../../../config/svg/CommonSvg';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import GlobalSearch from '../../Common/GlobalSearch';
import { OKRButton } from '../../Common/OKRButton';
import { SOObjectiveList } from './SOObjectiveList';
import NofoundImg from '../../../images/no-found-conversation.svg';
import { CancelIcon } from '../../../config/svg/Action';
import { useDispatch } from 'react-redux';
import { globalSearchAPIWithTeam, searchEmployee } from '../../../action/search';
import { getUserById, updatePage } from '../../../action/common';

export const SearchSOPeopleOkr: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const {
		objectiveListPeopleTab,
		cycleId,
		cycleDetail,
		currentCycleYear,
		cycleDuration,
		getObjectiveListBasedOnCycleChange,
		okrMasterData,
		getObjectiveListForPeopleSearch,
	} = props;
	const dispatch = useDispatch();
	const [selectedCycleDetails, setSelectedCycleDetails] = useState<any>(null);
	const [isCurrentCycle, setIsCurrentCycle] = useState<any>(null);
	const [currentCycleId, setCurrentCycleId] = useState(cycleId);
	const [currentSelectedCycleYear, setCurrentSelectedCycleYear] = useState(currentCycleYear);
	const [searchText, setSearchText] = useState('');
	const [currentCycleSelection, setCurrentCycleSelection] = useState<any[]>([]);
	const [myGoalList, setMyGoalList] = useState<any>();

	const [selectedUseDetail, setSelectedUseDetail] = useState<any>(null);

	useEffect(() => {
		if (cycleDetail && cycleDetail.cycleDetails && cycleDetail.cycleDetails.length) {
			cycleDetail.cycleDetails.forEach((cycleDetails: any) => {
				const currentQuarterDetails = cycleDetails.quarterDetails.find(
					(item: any) => item.organisationCycleId === cycleId
				);
				if (currentQuarterDetails) {
					setSelectedCycleDetails({ ...currentQuarterDetails, year: cycleDetails?.year });
					setIsCurrentCycle({ ...currentQuarterDetails, year: cycleDetails?.year });
				}
			});
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		if (objectiveListPeopleTab && objectiveListPeopleTab.length) {
			const filterData =
				objectiveListPeopleTab && objectiveListPeopleTab.length
					? objectiveListPeopleTab.filter(
							(item: any) => item?.customDetails?.cycleId === selectedCycleDetails?.organisationCycleId
					  )
					: [];
			setMyGoalList(filterData);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [objectiveListPeopleTab, selectedCycleDetails]);

	const handleCycleChange = (id: any, quarterData: any, year: any) => {
		updateCycleDetails(quarterData, year);
	};
	const updateCycleDetails = (quarterData: any, year: any) => {
		quarterData?.organisationCycleId && setCurrentCycleId(quarterData?.organisationCycleId);
		year && setCurrentSelectedCycleYear(year);
		setSelectedCycleDetails({ ...quarterData, year });
		const selectedCycleDetail = {
			...quarterData,
			year,
		};
		getObjectiveListForPeopleSearch(selectedCycleDetail, 'MyTab', selectedUseDetail?.employeeId || 0);
	};

	const handlePeopleEdit = () => {
		setSelectedUseDetail(null);
		setMyGoalList([]);
	};
	const onSelectedUser = async (selected: any) => {
		if (selected.length > 0) {
			const userDetails = { ...selected[0] };
			setSelectedUseDetail(userDetails);
			getObjectiveListForPeopleSearch(selectedCycleDetails, 'PeopleTab', userDetails?.employeeId || 0);
		} else {
			setSelectedUseDetail(null);
			setMyGoalList([]);
		}
	};
	const searchCustomEmployee = (searchStr: any, page: any, pageSize: any) => {
		return dispatch(searchEmployee(searchStr, page, pageSize));
	};
	const updateCustomPage = (page: any) => {
		return dispatch(updatePage(page));
	};
	const globalSearchWithTeam = (searchStr: any, page: any, pageSize: any, type: any) => {
		return dispatch(globalSearchAPIWithTeam(searchStr, page, pageSize, type));
	};
	const getCustomUserById = (data: any) => {
		return dispatch(getUserById(data));
	};

	console.log('selectedUseDetail===>', selectedUseDetail);
	return (
		<>
			<Box className='drawer-form-fields'>
				{selectedUseDetail ? (
					<Box className='drawer-input-field import-src-people'>
						<Box className='searched-people'>
							<Box className='user-info'>
								<Box className='user-img'>
									<Avatar className='avatar-default'>SG</Avatar>
								</Box>
								<Box className='user-info-details'>
									<Typography variant='h4'>Smrita Gupta</Typography>
									<Typography variant='h6'>{'smrita.gupta@info.com'}</Typography>
								</Box>
							</Box>
							<OKRButton
								handleClick={handlePeopleEdit}
								className='editIcon'
								icon={<CancelIcon />}
								title={t('editLabel')}
								tooltipPlacement={'top'}
							/>
						</Box>
					</Box>
				) : (
					<></>
				)}
				{selectedUseDetail ? (
					<></>
				) : (
					<Box className='drawer-input-field '>
						<GlobalSearch
							{...props}
							module={'peopleSearch'}
							customClass={'user-quick-search-type2'}
							placeHolderText={t('srcUser')}
							customId={'import-user-src'}
							fetchCycleUsers={true}
							onSelectedUser={onSelectedUser}
							multiple={false}
							defaultValue={null}
							defaultFocus={null}
							searchEmployee={searchCustomEmployee}
							updatePage={updateCustomPage}
							globalSearchAPIWithTeam={globalSearchWithTeam}
							getUserById={getCustomUserById}
						/>
					</Box>
				)}
				<>
					{selectedUseDetail ? (
						<SOObjectiveList
							cycleId={cycleId}
							cycleDetail={cycleDetail}
							currentCycleYear={currentCycleYear}
							cycleDuration={cycleDuration}
							getObjectiveListBasedOnCycleChange={getObjectiveListBasedOnCycleChange}
							okrMasterData={okrMasterData}
							selectedCycleDetails={selectedCycleDetails}
							currentCycleSelection={currentCycleSelection}
							currentCycleId={currentCycleId}
							currentSelectedCycleYear={currentSelectedCycleYear}
							handleCycleChange={handleCycleChange}
							isCurrentCycle={isCurrentCycle}
							searchText={searchText}
							setSearchText={setSearchText}
							myGoalList={myGoalList}
							setMyGoalList={setMyGoalList}
						/>
					) : myGoalList && myGoalList.length === 0 ? (
						<Box className='search-no-record-global'>
							<Box className='no-record-message'>
								<Typography variant='h2' component='h2'>
									{t('peopleOkrHead')}
								</Typography>
								<Typography variant='h6' dangerouslySetInnerHTML={{ __html: t('peopleSoOkrDes') }}></Typography>
								<AnimatedIcon
									className=''
									width='230'
									type='image/svg+xml'
									alt={t('globalSearchNoRecord')}
									imagePath={NofoundImg}
								/>
							</Box>
						</Box>
					) : (
						<></>
					)}
				</>
			</Box>
		</>
	);
};
