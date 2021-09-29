import React, { Fragment, useEffect, useState } from 'react';
import {
	Box,
	Slide,
	Dialog,
	DialogContent,
	DialogContentText,
	Typography,
	Select,
	MenuItem,
	FormControl,
	InputLabel,
	OutlinedInput,
} from '@material-ui/core';
import { PageHeader } from '../PageHeader';
import { OkrListing } from '../Goals/OkrListing';
import { useTranslation } from 'react-i18next';
import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from '../../../services/StorageService';
import {
	getEndDateForEveryMonthForQuarter,
	getUserDetails,
	getCurrentUserDetails,
	getOkrProgressDetails,
	createUUID,
	formatDate,
} from '../../../config/utils';
import { useSnackbar } from 'notistack';
import clone from 'clone';
import _ from 'lodash';
import { Enums } from '../../../config/enums';
import './style.scss';
import { CancelIcon } from '../../../config/svg/Action';
import { OKRButton } from '../../Common/OKRButton';
import Joyride, { CallBackProps, STATUS, ACTIONS, EVENTS, Step, StoreHelpers } from 'react-joyride';
import ReactJoyride from 'react-joyride';

export const Goals: React.FC<any> = (props) => {
	const {
		isDashboard,
		listOkrResult,
		okrMasterData,
		addUpdateObjective,
		alignmentFilterData,
		recentContributorData,
		recentContibutorSuccess,
	} = props;

	const { enqueueSnackbar } = useSnackbar();
	const { t } = useTranslation();
	const [showAddGoal, setShowAddGoal] = useState<Boolean>(false);
	const [durationCycleDetail, setDurationCycleDetail] = useState<any>(null);

	const [myGoalList, setMyGoalList] = useState<any>([]);
	const [myArchiveGoalList, setArchiveMyGoalList] = useState<any>([]);
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [originalGoalList, setOriginalGoalList] = useState<any>([]); //== for filter
	const [filterCondition, setFilterCondition] = useState<any>({
		score: [],
		type: [],
	});
	const [dashboardDetails, setDashboardDetails] = useState<any>();
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [isUnLockRequested, setIsUnLockRequested] = useState<Boolean>(false);
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [clearDashboardFilter, setClearDashboardFilter] = useState<Boolean>(false);
	const [sortOrder, setSortOrder] = useState<string>('asc');
	const [sortingColumn, setSortingColumn] = useState<string>('');
	const [maxObjectiveId, setMaxObjectiveId] = useState<Number>(0);
	const [formSubmit, setFormSubmit] = useState<Boolean>(false);
	const [isGoalCreated, setIsGoalCreated] = useState<Boolean>(false);
	const [goalDetail, setGoalDetail] = useState<any>({ actionType: '', goalDetail: {} });
	const [showArchiveList, setShowArchiveList] = useState<boolean>(false);
	const [openDialog, setOpenDialog] = useState<boolean>(false);
	const [alreadyShown, setAlreadyShown] = useState<boolean>(false);
	const [highlightGoalId, setHighlightGoalId] = useState<Number>(0);
	const [isTeamTabVisible, setIsTeamTabVisible] = useState<boolean>(false);

	const year = getLocalStorageItem('currentYear') || null;
	const cycleDuration = getLocalStorageItem('cycleDuration') || null;
	const cycleStartDate = getLocalStorageItem('cycleStartDate') || null;
	const currentCycleEndDate = getLocalStorageItem('currentCycleEndDate') || null;
	const currentCycleId = getLocalStorageItem('currentCycleId') || 0;
	const selectedYear = getLocalStorageItem('year') || year;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const userDetail: any = getUserDetails();
	const currentUser: any = getCurrentUserDetails();
	const { employeeId }: any = getUserDetails();

	const keyDetailObject = {
		id: createUUID(),
		goalKeyId: Enums.ZERO,
		keyDescription: '',
		keyNotes: '',
		score: Enums.ZERO,
		startDate: formatDate(new Date()),
		dueDate: formatDate(currentCycleEndDate),
		importedType: Enums.ZERO,
		importedId: Enums.ZERO,
		progress: Enums.ZERO,
		source: Enums.ZERO,
		contributors: [],
		metricId: Enums.ZERO,
		currencyId: Enums.ZERO,
		startValue: Enums.ZERO,
		targetValue: Enums.ZERO,
		assignmentTypeId: Enums.TWO,
		krStatusId: Enums.TWO,
		goalStatusId: Enums.TWO,
		isNewKey: true,
		owner: userDetail?.employeeId || Enums.ZERO,
	};
	const goalDetailObject = {
		goalObjectiveId: Enums.ZERO,
		employeeId,
		year,
		isPrivate: false,
		objectiveName: '',
		objectiveDescription: '',
		objectiveCycleId: currentCycleId,
		startDate: formatDate(new Date()),
		endDate: formatDate(currentCycleEndDate),
		progress: Enums.ZERO,
		source: Enums.ZERO,
		sequence: Enums.ZERO,
		goalStatusId: Enums.TWO,
		goalTypeId: Enums.TWO,
		myGoalsDetails: [],
		showCurrentTarget: false,
		metricName: '',
		owner: userDetail?.employeeId || Enums.ZERO,
		teamOkrRequests: [],
		ownerDesignation: '',
		ownerEmailId: '',
		ownerFirstName: '',
		ownerLastName: '',
		ownerImagePath: '',
		ownerEmployeeCode: '',
		linkedObjective: null,
		linkedObjectiveId: 0,
	};

	useEffect(() => {
		if (!currentUser) {
			//== remove ActiveTab for alignment-map
			removeLocalStorageItem('activeTab');
		}

		props.getOkrMasterData();
		props.getOkrStatusList(`organisationId=${userDetail?.organisationId}`);
		fetchOkr(true);
		return () => {
			setShowAddGoal(false);
			clearAllFilter();
			setGoalDetail({});
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [cycleId, selectedYear, props.location]);

	useEffect(() => {
		if (props.listOkrSuccess === 'success') {
			if (props.listOkrResult) {
				const goalListUpdated = updateExpandOption(false);
				setMyGoalList(goalListUpdated);
				updateCheckedOption(false);
				setDashboardDetails(props.listOkrResult);
				setIsUnLockRequested(props.listOkrResult.isUnLockRequested);
				const data = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
				if (props.listOkrResult.isDeltaVisible) {
					props.getDeltaScore(data, true);
				}
				if (!getLocalStorageItem('recentCalled')) {
					props.getRecentContributordDetail(data, true);
				}

				//==== check is highlightGoal is set and goal is exits in the list
				let highlightGoalId: any = getLocalStorageItem('highlightGoal');
				if (getLocalStorageItem('highlightGoal')) {
					highlightGoalId = parseInt(highlightGoalId);
					setHighlightGoalId(highlightGoalId);

					setTimeout(() => {
						var element = document.getElementById('myGoal' + highlightGoalId);
						if (element) {
							element.scrollIntoView({ behavior: 'smooth', block: 'end', inline: 'nearest' });
						}
					}, 2000);

					if (getLocalStorageItem('goalType') && getLocalStorageItem('goalType') === '2') {
						setTimeout(() => {
							removeLocalStorageItem('highlightGoal');
							removeLocalStorageItem('goalType');
						}, 20000);
					} else {
						setTimeout(() => {
							setHighlightGoalId(0);
							removeLocalStorageItem('highlightGoal');
							removeLocalStorageItem('goalType');
						}, 7000);
					}
				}

				const maxObjectiveIdLocal: any = getLocalStorageItem('maxGoalObjectiveId') || 0;
				if (maxObjectiveIdLocal) {
					setMaxObjectiveId(maxObjectiveIdLocal);
					setTimeout(() => {
						if (maxObjectiveId === 0 || maxObjectiveId === maxObjectiveIdLocal) {
							removeLocalStorageItem('maxGoalObjectiveId');
						}

						setMaxObjectiveId(0);
					}, 5000);
				}

				setRecentContributor(goalListUpdated);
			}

			if (currentUser && !alreadyShown) {
				setOpenDialog(true);
				setAlreadyShown(true);
				setTimeout(() => {
					setOpenDialog(false);
				}, 3000);
			}
		} else if (props.listOkrSuccess === 'error') {
			// enqueueSnackbar(t('internalServerError'), {
			// 	variant: 'error',
			// 	autoHideDuration: 3000,
			// });
		}
		return () => clearTimeout();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [props.listOkrSuccess, props.listOkrResult]);

	useEffect(() => {
		setRecentContributor();
	}, [recentContributorData, recentContibutorSuccess]);

	useEffect(() => {
		const durationForQuarter = getEndDateForEveryMonthForQuarter(
			cycleStartDate,
			currentCycleEndDate,
			year,
			cycleDuration
		);
		setDurationCycleDetail(durationForQuarter);
	}, [cycleStartDate, currentCycleEndDate, year, cycleDuration]);

	useEffect(() => {
		//check if user update any okrs
		if (alignmentFilterData && alignmentFilterData.length > 0) {
			setCardDashboard({});
			const filteredArray = originalGoalList.filter((item: any) => {
				const scoreArray = alignmentFilterData;
				const checkedProgress = scoreArray?.filter((it: any) => it.isChecked);
				if (checkedProgress.length > 0) {
					let scoreObject = checkedProgress.find((scoreItem: any) => {
						if (scoreItem.type === 'progress') {
							return item.okrProgress === scoreItem.code;
						}
						if (scoreItem.type === 'type') {
							if (scoreItem.code === 'Assigned') {
								return item.isAssigned;
							}
							if (scoreItem.code === 'Aligned') {
								return item.isAligned;
							}
							if (scoreItem.code === 'Standalone') {
								return item.assignmentTypeId === 1;
							}
							if (scoreItem.code === 'Individual') {
								return item.teamId === 0;
							}
						}
						if (scoreItem.type === 'private') {
							return item.isPrivate;
						}
					});
					if (typeof scoreObject === 'undefined') {
						return false;
					}
				}
				return true;
			});
			setMyGoalList(filteredArray);
		} else {
			setMyGoalList(originalGoalList);
		}
	}, [alignmentFilterData, listOkrResult, originalGoalList]);

	const setRecentContributor = (goalListUpdated: any = null) => {
		let recentData = recentContributorData
			? recentContributorData
			: JSON.parse(getLocalStorageItem('recentContributorData') || '{}');
		if ((recentContibutorSuccess === true || getLocalStorageItem('recentCalled') === 'true') && recentData) {
			let recentContributorList: any = {};
			recentData.forEach((element: any) => {
				recentContributorList[element.goalKeyId] = element;
			});
			let goalData = goalListUpdated !== null ? goalListUpdated : myGoalList;
			if (goalData) {
				let recentL = Object.assign([], goalData);
				recentL.forEach((element: any) => {
					if (element.goalObjectiveId === 0) {
						if (recentContributorList[element.goalKeyId]) {
							element.hasRecent = recentContributorList[element.goalKeyId].recentContribution !== 0;
							element.recentContributorData = recentContributorList[element.goalKeyId];
						}
					} else if (element.goalObjectiveId !== 0 && element.myGoalsDetails && element.myGoalsDetails.length > 0) {
						element.myGoalsDetails.forEach((krElement: any) => {
							if (recentContributorList[krElement.goalKeyId]) {
								krElement.hasRecent = recentContributorList[krElement.goalKeyId].recentContribution !== 0;
								krElement.recentContributorData = recentContributorList[krElement.goalKeyId];
							}
						});
					}
				});
				setMyGoalList(recentL);
			}
			if (recentContributorData) {
				setLocalStorageItem('recentCalled', true);
				setLocalStorageItem('recentContributorData', JSON.stringify(recentContributorData));
			}
		}
	};
	/** fetch Okr */
	const fetchOkr = (isLoader: boolean) => {
		setGoalDetail({});
		if (!currentUser && userDetail && userDetail.employeeId && !isDashboard && cycleId !== 0) {
			const data = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
			props.getDashboardDetail(data, isLoader);
			fetchIfTeamVisible();
		} else if (currentUser && currentUser.employeeId && cycleId !== 0) {
			const data = `empId=${currentUser.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
			props.getEmployeeViewGoals(data);
		} else if (isDashboard && cycleId !== 0 && !currentUser) {
			const data = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
			// added CASE: team - so that api can triggered when team-okr progress updated.
			if (props.okrType === 'goal' || props.okrType === 'team') {
				props.getDashboardDetail(data, isLoader);
				fetchIfTeamVisible();
			}
		}
	};

	const fetchIfTeamVisible = () => {
		props
			.getMyTeamDetails(`empId=${userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`)
			.then((response: any) => {
				if (response.data?.entityList?.length > 0) {
					setIsTeamTabVisible(true);
				} else {
					if (response.data?.messageList?.empId > 0) {
						setIsTeamTabVisible(false);
					}
				}
			});
	};

	const showAddGoalForm = (show: Boolean) => {
		setFormSubmit(false);
		setGoalDetail({});
		setShowAddGoal(show);
	};

	const getUpdatedMainList = (objectiveData: any, objective: any, isExpand: boolean) => {
		return objectiveData.map((item: any) => {
			item.myGoalsDetails = item.myGoalsDetails
				? item.myGoalsDetails.map((subItem: any) => ({
						...subItem,
						noOfContributor: subItem.contributors.length + 1,
				  }))
				: [];

			if (item.myGoalsDetails.find((sub: any) => sub.krStatusId === Enums.KR_STATUS_PENDING)) {
				item.expand = true;
			} else {
				if (objective && parseInt(objective) === item.goalObjectiveId) {
					item.expand = true;
				} else {
					item.expand = isExpand;
				}
			}
			item.noOfContributor = item.contributors && item.contributors?.length ? item.contributors?.length + 1 : 0;
			let { okrProgress } = getOkrProgressDetails({
				value: item.score,
				dueDate: item.dueDate,
			});
			item.okrProgress = okrProgress;
			return item;
		});
	};
	const updateExpandOption = (isExpand: boolean) => {
		const objective = getLocalStorageItem('currentKey');
		removeLocalStorageItem('currentKey');
		const allListData = (props.listOkrResult.myGoalOkrResponses && clone(props.listOkrResult.myGoalOkrResponses)) || [];
		const allArchiveData = clone(allListData).filter((data: any) => data.goalStatusId === Enums.GOAL_STATUS_ARCHIVE);
		setArchiveMyGoalList(getUpdatedMainList(allArchiveData, objective, isExpand));
		const allObjectiveData = clone(allListData).filter((data: any) => data.goalStatusId !== Enums.GOAL_STATUS_ARCHIVE);
		let goalList = getUpdatedMainList(allObjectiveData, objective, isExpand);
		setOriginalGoalList(goalList);

		return goalList;
	};

	const updateCheckedOption = (checked: boolean) => {
		let okrStatusDetails =
			props.listOkrStatusResult.okrStatusDetails &&
			props.listOkrStatusResult.okrStatusDetails.map((item: any) => {
				item.checked = checked;
				return item;
			});
		let objectiveDetails =
			props.listOkrStatusResult.objectiveDetails &&
			props.listOkrStatusResult.objectiveDetails.map((item: any) => {
				item.checked = checked;
				return item;
			});
		setFilterCondition({
			...filterCondition,
			score: okrStatusDetails,
			type: objectiveDetails,
		});
	};

	const scrollTo = (e: any) => {
		let element = document.getElementById('myObjective');
		let topPos = element?.offsetTop;
		topPos = topPos ? topPos - 50 : 0;
		if (element) {
			setTimeout(function () {
				window.scroll({ top: topPos, left: 0, behavior: 'smooth' });
			}, 200);
		}
	};

	//======= Sorting in listing
	const sortGoalList = (e: any, column: any) => {
		let sortClass: any = 'desc';
		if (column === sortingColumn) {
			sortClass = sortOrder === 'asc' ? 'desc' : 'asc';
		}

		let list = myGoalList.map((subArray: any) => ({
			...subArray,
			myGoalsDetails: _.orderBy(subArray.myGoalsDetails, column, sortClass),
		}));
		list = _.orderBy(list, column, sortClass);
		setMyGoalList(list);
		setSortOrder(sortClass);
		setSortingColumn(column);
	};

	//========= Filter condistion
	const filterList = (event: any, type: any, obj: any) => {
		setClearDashboardFilter(true);
		event.stopPropagation();
		if (event.target.checked) {
			if (type === 'score') {
				const updatedFilterCond = filterCondition.score.map((item: any) => {
					if (item.id === obj.id) {
						item.checked = true;
					}
					return item;
				});
				setFilterCondition({ ...filterCondition, score: updatedFilterCond });
			} else if (type === 'type') {
				const updatedFilterCond = okrMasterData.okrTypes.map((item: any) => {
					if (item.id === obj.id) {
						item.checked = true;
					}
					return item;
				});

				setFilterCondition({ ...filterCondition, type: updatedFilterCond });
			}

			filterGoalList();
		} else {
			uncheckFilterCondition(type, obj);
			filterGoalList();
		}
	};

	const uncheckFilterCondition = (type: any, obj: any) => {
		if (type === 'score') {
			const updatedFilterCond = filterCondition.score.map((item: any) => {
				if (item.id === obj.id) {
					item.checked = false;
				}
				return item;
			});
			setFilterCondition({ ...filterCondition, score: updatedFilterCond });
		} else if (type === 'type') {
			const updatedFilterCond = filterCondition.type.map((item: any) => {
				if (item.objectiveId === obj.objectiveId) {
					item.checked = false;
				}
				return item;
			});
			setFilterCondition({ ...filterCondition, type: updatedFilterCond });
		}

		filterGoalList();
	};

	const filterGoalList = () => {
		const filteredArray = originalGoalList.filter((item: any) => {
			const scoreArray = filterCondition.score;
			const checkedProgress = scoreArray?.filter((it: any) => it.checked);
			if (checkedProgress.length > 0) {
				const scoreObject = checkedProgress.find((scoreItem: any) => item.okrProgress === scoreItem.code);
				if (typeof scoreObject === 'undefined') {
					return false;
				}
			}
			const privateArray = okrMasterData?.okrTypes;
			const checkedType = privateArray?.filter((it: any) => it.checked);
			if (checkedType && checkedType.length > 0) {
				const privateObject = checkedType.find((privateItem: any) => {
					if (privateItem.statusName === 'Assigned') {
						return item.isAssigned;
					}
					if (privateItem.statusName === 'Aligned') {
						return item.isAssigned;
					}

					// if (privateItem.objectiveId === 1) {
					// 	return item.isPrivate === false;
					// } else if (privateItem.objectiveId === 2) {
					// 	return item.isPrivate === true;
					// }
					// return false;
				});
				if (typeof privateObject === 'undefined') {
					return false;
				}
			}

			return true;
		});
		setMyGoalList(filteredArray);
	};

	const clearAllFilter = () => {
		setClearDashboardFilter(false);
		updateCheckedOption(false);
		filterGoalList();
	};

	/*const updatedContributorsDetail = (contributors: any, standAlone: any) => {
		const updatedData =
			contributors && contributors.length
				? contributors.map((contributor: any) => {
						if (contributor.assignmentTypeId === 0) {
							contributor.assignmentTypeId =
								standAlone && standAlone?.assignmentTypeId ? standAlone.assignmentTypeId : 0;
						}
						return contributor;
				  })
				: [];
		return updatedData;
	};*/

	const setDefaultData = (data: any, masterData: any, type: number) => {
		const { goalTypes, goalStatus } = okrMasterData;
		if (data.goalTypeId === Enums.ZERO) {
			const { goalTypeId } = goalTypes.find((item: any) => item.isDefault);
			data.goalTypeId = goalTypeId;
		}
		if (data.goalStatusId === Enums.ZERO) {
			const { goalStatusId } = goalStatus.find((item: any) => item.isDefault);
			data.goalStatusId = goalStatusId;
			if (data?.myGoalsDetails && data?.myGoalsDetails.length > 0) {
				data.myGoalsDetails = data.myGoalsDetails.map((item: any) => {
					item.goalStatusId = goalStatusId || item.goalStatusId;
					return item;
				});
			}
		}
		setGoalStatusId(type, data);
	};

	const setGoalStatusId = (type: number, data: any) => {
		if (type === Enums.TWO && data.goalStatusId === Enums.GOAL_STATUS_DRAFT) {
			data.goalStatusId = type;
			if (data?.myGoalsDetails && data?.myGoalsDetails.length > 0) {
				data.myGoalsDetails = data.myGoalsDetails.map((item: any) => {
					item.goalStatusId = type || item.goalStatusId;
					return item;
				});
			}
		}

		if (type === Enums.THREE || type === Enums.FOUR) {
			data.goalStatusId = Enums.GOAL_STATUS_DRAFT;
			if (data?.myGoalsDetails && data?.myGoalsDetails.length > 0) {
				data.myGoalsDetails = data.myGoalsDetails.map((item: any) => {
					item.goalStatusId = Enums.GOAL_STATUS_DRAFT || item.goalStatusId;
					return item;
				});
			}
		}
	};

	const saveAndEditObjectiveAndKr = async (objectiveDetail: any, type: number, isAdd: Boolean) => {
		let maxGoalObjectiveId = 0;
		if (listOkrResult.myGoalOkrResponses) {
			maxGoalObjectiveId = Math.max(...listOkrResult.myGoalOkrResponses.map((o: any) => o.goalObjectiveId), 0);
		}

		setLocalStorageItem('maxGoalObjectiveId', maxGoalObjectiveId);
		/**---Max Id ------------ */
		setFormSubmit(true);
		const { metricMasters } = okrMasterData || [];
		const noUnit = metricMasters?.find((item: any) => item.isDefault);
		// const standAlone = assignmentTypes && assignmentTypes.length && assignmentTypes.find((item: any) => item.isDefault);
		const updatedGoalDetail = objectiveDetail.myGoalsDetails.map((item: any) => {
			item.keyDescription = item?.keyDescription?.trim();
			if (item.metricId === 0) {
				item.metricId = noUnit?.metricId;
			}
			setGoalStatusId(type, item);
			item.goalStatusId = objectiveDetail?.goalStatusId || item.goalStatusId;
			item.contributors = objectiveDetail?.isPrivate
				? []
				: item.contributors.map((contributor: any) => {
						setGoalStatusId(type, contributor);
						return contributor;
				  });

			return item;
		});
		const filterData = updatedGoalDetail.filter((elem: any) => !elem.isNewKey);

		let data = {
			...objectiveDetail,
			objectiveName: objectiveDetail?.objectiveName.trim(),
			myGoalsDetails: filterData,
			isSavedAsDraft: type === 3 ? true : false,
		};
		/** set default data to save goals */
		setDefaultData(data, okrMasterData, type);

		try {
			const dataToSave = isAdd ? [{ ...data }] : { ...data };
			const response = await addUpdateObjective(dataToSave, isAdd);
			if (response && response.data.status === Enums.STATUS_SUCCESS) {
				setShowArchiveList(false);
				setFormSubmit(false);
				if (type === Enums.ONE) {
					showAddGoalForm(true);
					fetchOkr(true);
				} else if (type === Enums.TWO || type === Enums.THREE) {
					showAddGoalForm(false);
					fetchOkr(true);
				} else if (type === Enums.FOUR) {
					const responseModal = isAdd
						? response?.data?.entityList && response?.data?.entityList.length
							? response?.data?.entityList[0]
							: {}
						: response?.data?.entity || {};
					return responseModal || {};
				}
				setTimeout(() => {
					enqueueSnackbar(response?.data?.messageList?.Result, {
						variant: 'success',
						autoHideDuration: 3000,
					});
				}, 1200);
				return 'success';
			} else if (response && response.data.status === Enums.STATUS_BAD_REQUEST) {
				setFormSubmit(false);
				const errorMessages = Object.values(response?.data?.messageList);
				if (errorMessages && errorMessages.length > 0) {
					errorMessages.forEach((item: any) =>
						enqueueSnackbar(item, {
							variant: 'error',
							autoHideDuration: 5000,
						})
					);
				}
				return 'error';
			} else if (response && response.data.status === Enums.STATUS_SERVER_ERROR) {
				setFormSubmit(false);
				enqueueSnackbar(t('goalAddedFail'), {
					variant: 'error',
					autoHideDuration: 5000,
				});
				return 'error';
			}
		} catch (e) {
			setFormSubmit(false);
			console.error(e);
		}
	};

	const handleAlignDrawerClose = () => {
		props.updateStatus();
	};

	const showHideArchiveList = (show: number) => {
		if (show === 0) {
			// const updatedList = myGoalList.map((item: any) => {
			// 	item.expand = false;
			// 	return item;
			// });
			// setMyGoalList(updatedList);
			setShowArchiveList(false);
		} else {
			// const updatedList = myArchiveGoalList.map((item: any) => {
			// 	item.expand = false;
			// 	return item;
			// });
			// setArchiveMyGoalList(updatedList);
			setShowArchiveList(true);
		}
	};

	const handleDialogClose = () => {
		setOpenDialog(false);
	};

	const [cardDashboard, setCardDashboard] = useState<any>({});

	/**
	 * Handle card on all dashboard
	 * @param e HTML Event
	 * @param cardType String
	 */
	const handleCardClick = (e: any, cardType: string) => {
		e.preventDefault();
		let dashboardData = { ...cardDashboard };
		props.addAlignmentFilter([]);
		setCardDashboard({
			...dashboardData,
			[cardType]: !dashboardData[cardType],
		});
	};

	const guidedTour = {
		entity: [
			{
				guidedId: 1,
				guidedTourName: 'All and Team OKRs',
			},
			{
				guidedId: 2,
				guidedTourName: 'My Progress',
			},
			{
				guidedId: 3,
				guidedTourName: 'Objective(s) and Key Result(s)',
			},
			{
				guidedId: 4,
				guidedTourName: 'Explore Navigation',
			},
			{
				guidedId: 5,
				guidedTourName: 'OKRs Cycle',
			},
			{
				guidedId: 6,
				guidedTourName: 'Create New or Contribute',
			},
		],
		entityList: null,
		messageList: {},
		messageType: 'Success',
		isSuccess: true,
		status: 200,
	};

	const [openTour, setOpenTour] = useState<boolean>(true);
	const [currentIndex, setCurrentIndex] = useState<number>(1);
	const closeTour = () => {
		setOpenTour(false);
	};

	useEffect(() => {
		let isFilter = 0;
		if (Object.keys(cardDashboard).length) {
			const filteredArray = originalGoalList.filter((item: any) => {
				const filterObj = cardDashboard;
				for (const property in filterObj) {
					isFilter += filterObj[property] ? 1 : 0;
					if (filterObj[property] && property === item.okrProgress) {
						return item;
					}
				}
			});
			setMyGoalList(isFilter === 0 ? originalGoalList : filteredArray);
		}
	}, [cardDashboard]);

	const [navChangeSelect, setNavChangeSelect] = useState(false);

	const handleGuidedMenu = (e: any, selected: any) => {
		const { value } = e.target;
		setCurrentIndex(value);
		setNavChangeSelect(true);
	};

	const getDropDown = (index: number) => {
		return (
			<Select
				onChange={handleGuidedMenu}
				input={<OutlinedInput />}
				value={index}
				className='guidedMenu'
				displayEmpty
				style={{ width: 250 }}
				MenuProps={{
					disableScrollLock: true,
					anchorOrigin: {
						vertical: 'bottom',
						horizontal: 'left',
					},
					transformOrigin: {
						vertical: 'top',
						horizontal: 'left',
					},
				}}
				inputProps={{ 'aria-label': 'Without label' }}
			>
				<MenuItem disabled value=''>
					<em>Tell me about...</em>
				</MenuItem>
				{guidedTour.entity.map((item, index) => (
					<MenuItem data-set={index} key={index} value={item.guidedId}>
						{item.guidedTourName}
					</MenuItem>
				))}
			</Select>
		);
	};

	const steps: Array<any> = [
		{
			content: (
				<div className='guidedTour'>
					<h2>Welcome to Guided Tour</h2>
					<Typography>This tour will help you to explore the features & navigation system.</Typography>
					{getDropDown(0)}
				</div>
			),
			locale: { skip: <strong aria-label='skip'>SKIP</strong> },

			placement: 'center',
			target: 'body',
			disableScrolling: false,
		},
		{
			content: (
				<div className='guidedTour'>
					<h2>Welcome to Guided Tour</h2>
					<Typography>This tour will help you to explore the features & navigation system.</Typography>
					{getDropDown(1)}
				</div>
			),
			floaterProps: {
				// disableAnimation: true,
			},
			spotlightPadding: 15,
			target: '.tenure-stepper-text',
		},
		{
			content: (
				<div className='guidedTour'>
					<h2>Welcome to Guided Tour</h2>
					<Typography>This tour will help you to explore the features & navigation system.</Typography>
					{getDropDown(2)}
				</div>
			),
			placement: 'left',
			styles: {
				options: {
					width: 300,
				},
			},
			target: '.add-btn',
			title: 'Our projects',
		},
		{
			content: (
				<div className='guidedTour'>
					<h2>Welcome to Guided Tour</h2>
					<Typography>This tour will help you to explore the features & navigation system.</Typography>
					{getDropDown(3)}
				</div>
			),
			placement: 'top',
			target: '.main-nav',
			title: 'Our Mission',
		},
		{
			content: (
				<div className='guidedTour'>
					<h2>Welcome to Guided Tour</h2>
					<Typography>This tour will help you to explore the features & navigation system.</Typography>
					{getDropDown(4)}
				</div>
			),
			placement: 'left',
			target: '.primary-search-field',
		},
		{
			content: (
				<div className='guidedTour'>
					<h2>Welcome to Guided Tour</h2>
					<Typography>This tour will help you to explore the features & navigation system.</Typography>
					{getDropDown(5)}
				</div>
			),
			placement: 'left',
			target: '.progress-main-card',
		},
		{
			content: (
				<div className='guidedTour'>
					<h2>Welcome to Guided Tour</h2>
					<Typography>This tour will help you to explore the features & navigation system.</Typography>
					{getDropDown(6)}
				</div>
			),
			placement: 'left',
			target: '.notification-btn-alert',
		},
	];

	const handleJoyrideCallback = (data: any) => {
		const { status, type, index, action, currentIndex } = data;
		console.log(data);
		let currentItem = navChangeSelect ? currentIndex : index;
		setNavChangeSelect(false);
		if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status) && openTour) {
			// Need to set our running state to false, so we can restart if we click start again.
			setOpenTour(false);
			props.showGuidedTour(true);
		} else if (type === EVENTS.STEP_AFTER && currentItem === 0) {
			setOpenTour(true);
			setCurrentIndex(currentItem + (action === ACTIONS.PREV ? -1 : 1));
		} else if (type === EVENTS.STEP_AFTER || type === EVENTS.TARGET_NOT_FOUND) {
			// Update state to advance the tour
			setCurrentIndex(currentItem + (action === ACTIONS.PREV ? -1 : 1));
		} else if (type === EVENTS.TOOLTIP_CLOSE) {
			setCurrentIndex(currentItem + 1);
		}
	};

	const getHelpers = (helpers: StoreHelpers) => {
		helpers = helpers;
	};

	const HiddenBeacon = () => {
		return <div style={{ display: 'none' }}></div>;
	};

	return (
		<Fragment>
			{currentUser && (
				<Dialog
					className='search-dialog'
					open={openDialog}
					onClose={handleDialogClose}
					aria-labelledby='responsive-dialog-title'
					TransitionComponent={Slide}
					transitionDuration={{ enter: 500, exit: 800 }}
				>
					<DialogContent>
						<DialogContentText>
							<Typography variant='h4'>
								{currentUser
									? t('watchingObjective', { name: `${currentUser.firstName} ${currentUser.lastName}` })
									: ''}
							</Typography>
							<OKRButton className='cancel-btn' icon={<CancelIcon />} handleClick={handleDialogClose} />
						</DialogContentText>
					</DialogContent>
				</Dialog>
			)}
			<PageHeader
				{...props}
				showAddGoalForm={showAddGoalForm}
				showAddGoal={showAddGoal}
				t={t}
				scrollTo={scrollTo}
				year={year}
				currentCycleId={currentCycleId}
				showArchiveList={showArchiveList}
			/>
			<Box className={`wrapper-container ${showAddGoal ? 'create-form-display' : ''}`} id='wrap-container'>
				{/* {props.listOkrResult &&
					props.listOkrResult.myGoalOkrResponses &&
					props.listOkrResult.myGoalOkrResponses.length > 0 &&
					!currentUser && (
						<Dashboard
							{...props}
							listOkrResult={dashboardDetails}
							listOkrStatusResult={props.listOkrStatusResult}
							updateCheckedOption={updateCheckedOption}
						/>
					)} */}

				<Box className='my-goals-area' id='myObjective'>
					<OkrListing
						{...props}
						showAddGoal={showAddGoal}
						showAddGoalForm={showAddGoalForm}
						currentCycleId={currentCycleId}
						currentCycleEndDate={currentCycleEndDate}
						fetchOkr={fetchOkr}
						setMyGoalList={setMyGoalList}
						myGoalList={myGoalList}
						t={t}
						currentUser={currentUser}
						durationCycleDetail={durationCycleDetail}
						year={year}
						filterCondition={filterCondition}
						clearAllFilter={clearAllFilter}
						uncheckFilterCondition={uncheckFilterCondition}
						filterList={filterList}
						sortGoalList={sortGoalList}
						sortingColumn={sortingColumn}
						sortOrder={sortOrder}
						maxObjectiveId={maxObjectiveId}
						highlightGoalId={highlightGoalId}
						setHighlightGoalId={setHighlightGoalId}
						setIsGoalCreated={setIsGoalCreated}
						saveAndEditObjectiveAndKr={saveAndEditObjectiveAndKr}
						setFormSubmit={setFormSubmit}
						formSubmit={formSubmit}
						isGoalCreated={isGoalCreated}
						keyDetailObject={keyDetailObject}
						goalDetailObject={goalDetailObject}
						setGoalDetail={setGoalDetail}
						goalDetail={goalDetail}
						myArchiveGoalList={myArchiveGoalList}
						showArchiveList={showArchiveList}
						showHideArchiveList={showHideArchiveList}
						setArchiveMyGoalList={setArchiveMyGoalList}
						isLocked={props.listOkrResult && props.listOkrResult.isLocked}
						scrollTo={scrollTo}
						isTeamTabVisible={isTeamTabVisible}
						handleCardClick={handleCardClick}
						cardDashboard={cardDashboard}
						setCardDashboard={setCardDashboard}
					/>
				</Box>
			</Box>

			{props.listOkrSuccess === 'success' && (
				<ReactJoyride
					hideBackButton={true}
					callback={handleJoyrideCallback}
					continuous={true}
					debug={true}
					disableScrolling={true}
					getHelpers={getHelpers}
					run={openTour}
					disableOverlayClose={true}
					beaconComponent={HiddenBeacon}
					stepIndex={currentIndex}
					showSkipButton={false}
					steps={steps}
					locale={{ last: 'Lasting' }}
					styles={{
						options: {
							zIndex: 2000000,
						},
					}}
				/>
			)}
		</Fragment>
	);
};
