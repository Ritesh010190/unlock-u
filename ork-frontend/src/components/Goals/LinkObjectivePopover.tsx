import React, { useState, useEffect, Fragment, useCallback } from 'react';
import { NativeTabs as Tabs, NativeTab as Tab, NativeTooltip as Tooltip } from './utils/NativeMui';
import { useClickAway } from './hooks/useClickAway';
import { SearchIcon, LinkDeleteIcon, SearchBlueIcon, LinkTeamIcon } from '../../config/svg/CommonSvg';
import { getRandomBackgroundColor, getRandomColor, getUserName } from '../../config/utils';
import _ from 'lodash';
import { Enums } from '../../config/enums';
import { NoSearchRecord } from '../Admin/CommonComponent/NoSearchRecord';
import { getLocalStorageItem } from '../../services/StorageService';
import { OKRButton } from './common/GoalsButton';

export const LinkObjectivePopover: React.FC<any> = (props) => {
	const {
		linkObjectiveOpen,
		setLinkObjectiveOpen,
		linkSelected,
		selectedLink,
		t,
		globalSearchAPIWithTeam,
		scrollTo,
		loggedInUserDetail,
		setIsLinkObjectiveInitiated,
		isLinkObjectiveInitiated,
	} = props;
	const [filteredList, setfilteredList] = useState<any[]>([]);
	const [searchValue, setsearchValue] = useState<string>('');
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [hideList, setHideList] = useState<boolean>(true);
	const [initial, setInitial] = useState<any>({
		isLoading: false,
		options: [],
		query: '',
		page: 1,
		selected: null,
		totalCount: 0,
	});
	const cycleId: any = getLocalStorageItem('cycleId') || 0;
	const [linkObjectiveLoading, setlinkObjectiveLoading] = useState<boolean>(false);
	useEffect(() => {
		if (isLinkObjectiveInitiated === false && linkObjectiveOpen === true) {
			setIsLinkObjectiveInitiated(true);
			fetchUserObjectiveList(null);
			scrollTo();
		}
	}, [isLinkObjectiveInitiated]);

	useEffect(() => {
		if (isLinkObjectiveInitiated === false && linkObjectiveOpen === true) {
			setIsLinkObjectiveInitiated(true);
			fetchUserObjectiveList(loggedInUserDetail);
		}
	}, [linkObjectiveOpen]);

	useEffect(() => {
		if (props?.selectedCycleDetails && props?.selectedCycleDetails?.organisationCycleId !== parseInt(cycleId)) {
			linkSelected({ objectiveId: 0 });
			setfilteredList([]);
			clearSearch();
		}
	}, [props.selectedCycleDetails]);

	const handleClose = (event: any) => {
		setLinkObjectiveOpen(false);
		if (initial.selected === null && searchValue !== '') {
			setInitial({
				...initial,
				isLoading: false,
				options: [],
				totalCount: 0,
				selected: null,
				page: 1,
			});
			setHideList(true);
			setsearchValue('');
			setCurrentPage(1);
		}
	};

	const clickAwayRef = useClickAway<HTMLDivElement>(handleClose);

	const onSelectedUser = (selected: any) => {
		if (selected && selected.employeeId) {
			fetchUserObjectiveList(selected);
			setHideList(true);
			setInitial({
				...initial,
				isLoading: false,
				options: [],
				totalCount: 0,
				selected: selected,
			});
		}
	};

	const fetchUserObjectiveList = async (userData: any) => {
		setlinkObjectiveLoading(true);
		let apiRes;
		if (userData) {
			if (isLinkObjectiveInitiated === false && linkObjectiveOpen === true) {
				apiRes = await props.getLinkObjectiveData(
					'?searchEmployeeCycleId=' + props?.selectedCycleDetails?.organisationCycleId
				);
			} else {
				apiRes = await props.getLinkObjectiveData(
					'?searchEmployeeId=' +
						userData.employeeId +
						'&searchEmployeeCycleId=' +
						props?.selectedCycleDetails?.organisationCycleId
				);
			}
		} else {
			apiRes = await props.getLinkObjectiveData('');
		}
		if (apiRes && apiRes.status === Enums.STATUS_SUCCESS) {
			setfilteredList(apiRes.data.entityList);
		}
		setlinkObjectiveLoading(false);
		setLinkObjectiveOpen(true);
		scrollTo();
	};

	useEffect(() => {
		if (currentPage > 1) {
			_handleSearch(searchValue);
		}
	}, [currentPage]);

	const makeAndHandleRequest = async (query: any, page = 1) => {
		setInitial({ ...initial, isLoading: true, selected: null });
		let resp;
		if (currentPage > 1) {
			resp = await globalSearchAPIWithTeam(query, currentPage, 6, 1);
		} else {
			resp = await globalSearchAPIWithTeam(query, page, 6, 1);
		}
		const { entityList, paggingInfo } = resp.data;
		let list = entityList;
		if (list) {
			const options = list;
			return { options, totalCount: paggingInfo.totalRecords, totalPages: paggingInfo.totalPages };
		} else {
			return { options: [], totalCount: 0 };
		}
	};

	const _handleSearch = async (query: any) => {
		if (query.trim() !== '') {
			setsearchValue(query);
			const resp = await makeAndHandleRequest(query.trim());
			resp.options = resp.options.filter((user: any) => user.employeeId !== loggedInUserDetail.employeeId);

			setInitial({
				...initial,
				isLoading: false,
				options: initial.options.length ? [...initial.options, ...resp.options] : resp.options,
				totalCount: resp.totalCount,
				selected: null,
				totalPages: resp.totalPages,
			});
			setHideList(false);
		}
	};
	const clearSearch = () => {
		setsearchValue('');
		setInitial({
			...initial,
			isLoading: false,
			options: [],
			totalCount: 0,
			selected: null,
		});
	};
	const delayedQuery = useCallback(
		_.debounce((q) => _handleSearch(q), 500),
		[]
	);
	const handleInputThrottled = (value: any) => {
		setsearchValue(value);
		delayedQuery(value);
	};
	const NoRecordFound = (detail: any) => {
		const { text } = detail;

		return <NoSearchRecord />;
	};

	return (
		<div id='objective-link'>
			<div className={` ${linkObjectiveOpen ? 'link-objective-scroll' : ''}`}>
				{linkObjectiveOpen ? (
					<div className='link-objective-popover'>
						<div ref={clickAwayRef} className='link_objective_main'>
							{hideList && initial.selected !== null ? (
								<Fragment>
									<div className='user-info selected-user-link'>
										<div className='user-img'>
											{initial.selected.imagePath ? (
												<img className='rounded-full' src={initial.selected.imagePath} alt='' />
											) : (
												<span
													className='rounded-full'
													style={{
														backgroundColor: getRandomBackgroundColor(initial.selected.backGroundColorCode),
														color: getRandomColor(initial.selected.colorCode),
													}}
												>
													{getUserName(initial.selected)}
												</span>
											)}
										</div>
										<div className='user-info-details'>
											<div className='user-info-label'>
												<h4 key={initial.selected.employeeId}>
													<div>{`${initial.selected.firstName} ${initial.selected.lastName}`}</div>
												</h4>
												<span>{initial.selected.designation}</span>
											</div>
										</div>
										<div
											className='search-user-close-icon'
											onClick={(e) => {
												clearSearch();
												setfilteredList([]);
												linkSelected(null);
												fetchUserObjectiveList(null);
												setHideList(true);
											}}
										>
											<LinkDeleteIcon />
										</div>
									</div>
								</Fragment>
							) : (
								<div className='search-link-objective'>
									<div className='search-btn no-border'>
										<div className='search-icon'>{searchValue !== '' ? <SearchBlueIcon /> : <SearchIcon />}</div>
										<input
											type='text'
											placeholder='Search employee'
											className='search-area objective-search no-border'
											autoFocus={true}
											onChange={(e) => handleInputThrottled(e.target.value)}
											onKeyDown={(e: any) => {
												if (e.keyCode === 13 && initial?.options?.length === 1) {
													onSelectedUser(initial.options[0]);
												}
											}}
											value={searchValue}
											id='search-emp'
										/>
										{searchValue && searchValue.trim().length > 0 && (
											<span
												onClick={(e) => {
													clearSearch();
													setHideList(true);
												}}
											>
												<LinkDeleteIcon />
											</span>
										)}
									</div>
								</div>
							)}
							<div className={` ${hideList ? 'disp-none' : ''} link-objective-search-users`} id='custom-scroll'>
								{initial.options.length > 0 ? (
									initial.options.map((option: any) => {
										return (
											<Fragment>
												<div
													onClick={(e) => onSelectedUser(option)}
													className='user-info'
													id={`search-user-${option.employeeId}`}
												>
													<div className='user-img'>
														{option.imagePath ? (
															<img className='rounded-full' src={option.imagePath} alt='' />
														) : (
															<span
																className='rounded-full'
																style={{
																	backgroundColor: getRandomBackgroundColor(option.backGroundColorCode),
																	color: getRandomColor(option.colorCode),
																}}
															>
																{getUserName(option)}
															</span>
														)}
													</div>
													<div className='user-info-details'>
														<div className='user-info-label'>
															<h4 key={option.employeeId} className='info-details'>
																{`${option.firstName} ${option.lastName}`}
															</h4>
															<span>{option.designation}</span>
														</div>
													</div>
												</div>
												{/* {roleData && roleData?.totalPages !== props.pageIndex && roleData?.roleId > 0 && ( */}
												{/* )} */}
											</Fragment>
										);
									})
								) : searchValue !== '' ? (
									<NoRecordFound />
								) : (
									''
								)}
								{initial.totalPages !== currentPage && (
									<div className='alignCenter flex justify-center'>
										<OKRButton
											id='load-more'
											className='btn-link'
											handleClick={() => {
												setCurrentPage(currentPage + 1);
											}}
											text={'Display additional results...'}
										></OKRButton>
									</div>
								)}
							</div>
							<div className='linking-objective-content'>
								{initial.selected === null && (
									<div className={` ${!hideList ? 'blur-list' : ''} link-objective-tabs`}>
										<Tabs className='okr-tabs' aria-label='OKR Tabs'>
											<Tab icon={<LinkTeamIcon />} value={2} label='My Team' />
										</Tabs>
									</div>
								)}
								<div className={` ${!hideList ? 'blur-list' : ''} link_objective_data`} id='custom-scroll'>
									{filteredList.length > 0 && !linkObjectiveLoading ? (
										<ul className='objective-ul'>
											{filteredList.map((item: any) => (
												<li
													className={`objective-li ${item.objectiveId === selectedLink ? 'active' : ''}`}
													id={`objective-li-${item.objectiveId}`}
													onClick={() => {
														linkSelected(item);
														setLinkObjectiveOpen(false);
													}}
												>
													<span className='objective-label'>{item.objectiveName}</span>
													<span className='objective-chips'>
														{item.dueCycle && <span className='objective-chip quarter-chip'> {item.dueCycle}</span>}
														{item.teamName && (
															<Tooltip title={item.teamName} arrow>
																<span
																	className='objective-chip performance-chip'
																	style={{
																		backgroundColor: getRandomBackgroundColor(item?.backGroundColorCode),
																		color: getRandomColor(item?.colorCode),
																	}}
																>
																	{' '}
																	{item.teamName}
																</span>
															</Tooltip>
														)}
														{/*<span className='objective-chip management-chip'>	{item.performance}</span>*/}
													</span>
												</li>
											))}
										</ul>
									) : linkObjectiveLoading ? (
										<div className='teams-loader'>
											<span>{t('loading')}</span>
										</div>
									) : (
										<NoRecordFound />
									)}
								</div>
							</div>
						</div>
					</div>
				) : (
					<span></span>
				)}
			</div>
		</div>
	);
};
