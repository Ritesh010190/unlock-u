// Goals-internal utils — extracted from src/config/utils.js.
// Only the functions used inside Goals/ are included here.
// SVG imports still point at src/config/svg/ (Phase 2B will move them).

import React from 'react';
import moment from 'moment';
import _ from 'lodash';
import ReactGA from 'react-ga';
import { DollarIcon, EuroIcon, PoundIcon, RupeeIcon, YenIcon } from '../assets/icons/MyGoalSvg';
import { HappyEmoji, NuetralEmoji, SadEmoji, NotSetEmoji } from '../assets/icons/CommonSvg';
import { getLocalStorageItem, setLocalStorageItem } from './storage';
import { Enums } from '../config/enums';

// ---------------------------------------------------------------------------
// User helpers
// ---------------------------------------------------------------------------

export const getUserDetails = () => {
	const userDetail = localStorage.getItem('userDetail');
	const userDetails = JSON.parse(userDetail || '{}');
	return _.isEmpty(userDetails) ? null : userDetails;
};

export const getCurrentUserDetails = () => {
	const currentUser = localStorage.getItem('currentUser');
	const currentUsers = JSON.parse(currentUser || '{}');
	return _.isEmpty(currentUsers) ? null : currentUsers;
};

function capitalize(string: string) {
	return [].map.call(string, (char: string, i: number) => (i ? char : char.toUpperCase())).join('');
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getUserName = ({ firstName, lastName, fullName }: any) => {
	if (firstName && lastName) {
		return `${firstName.charAt(0).toUpperCase()}${lastName.charAt(0).toUpperCase()}`;
	} else if (fullName) {
		const name = fullName.trim().replace(/\s\s+/g, ' ').split(' ');
		return `${name[0].charAt(0).toUpperCase()}${name[1] ? name[1].charAt(0).toUpperCase() : ''}`;
	}
	return firstName ? firstName.slice(2).toUpperCase() : null;
};

export const getFullName = ({ firstName, lastName }: { firstName?: string; lastName?: string }) => {
	if (firstName && lastName) {
		return `${capitalize(firstName)} ${capitalize(lastName)}`;
	}
	return firstName ? capitalize(firstName) : '';
};

export const getRandomBackgroundColor = (colorCode: string | null = null) => {
	return colorCode ? colorCode : '#ffeded';
};

export const getRandomColor = (colorCode: string | null = null) => {
	return colorCode ? colorCode : '#b24002';
};

// ---------------------------------------------------------------------------
// Date / time helpers
// ---------------------------------------------------------------------------

export const getTime = (time: any = new Date()) => {
	time = time + 'Z';
	let date = new Date(time);
	let now = moment.now();
	if (moment(now).diff(date, 'seconds') < 40) return 'seconds ago';
	if (moment(now).diff(date, 'minutes') < 50) return 'minutes ago';
	return moment(date).add(44, 'seconds').fromNow().replace('a few', 'Few ').replace('a ', '1 ');
};

export const getMonthDate = (time: any) => moment(new Date(time)).format('MMM D');

export const getMonthDateYear = (date: any) => moment(new Date(date)).format('MMM D, YYYY');

export const formatDate = (date: any) => moment(new Date(date)).format('MM/DD/YYYY');

export const getDueDays = (startDt: any, endDt: any, checkCurrentDate?: boolean) => {
	let startDateValue = moment(startDt);
	if (checkCurrentDate) {
		startDateValue = moment(moment(new Date()).format('MM/DD/YYYY'));
	}
	const endDateValue = moment(endDt);
	const diffInDays = endDateValue.diff(startDateValue, 'days');
	return diffInDays + 1;
};

export const getDueDaysText = (startDt: any, endDt: any, selectedCycleDetails?: any) => {
	const daysdiff = getDueDays(startDt, endDt, selectedCycleDetails?.cycleStatus === Enums.CURRENT_CYCLE_ID);
	let dayText = daysdiff > 1 ? 'days' : 'day';
	if (selectedCycleDetails?.cycleStatus !== Enums.CURRENT_CYCLE_ID) {
		dayText = daysdiff + ' ' + dayText + ' term';
	} else if (daysdiff < 0) {
		dayText = 'Overdue by ' + (Math.abs(daysdiff) + 1) + ' ' + dayText;
	} else {
		dayText = 'Due in ' + daysdiff + ' ' + dayText;
	}
	return dayText;
};

export const getDateRange = (startDate: any, endDate: any) =>
	(moment as any)().range(new Date(startDate), new Date(endDate));

const getMonths = (start: any, end: any) =>
	Array.from({ length: end.diff(start, 'month') + 1 }).map((_, index) =>
		moment(start).add(index, 'month').format('YYYY-MM-DD')
	);

const getMonthsForCycle = (months: string[], difference: number) => {
	let updatedData: string[] = [];
	for (let i = difference - 1; i <= months.length; i += difference) {
		updatedData.push(months[i]);
	}
	return updatedData;
};

export const getEndDateForEveryMonthForQuarter = (
	cycleStartDate: any,
	currentCycleEndDate: any,
	year: any,
	cycleDuration: any
) => {
	const startDate = new Date(cycleStartDate);
	const endDate = new Date(currentCycleEndDate);
	let endOfMonthArr: any[] = [];
	let months = getMonths(moment(startDate, 'YYYY-MM-DD'), moment(endDate, 'YYYY-MM-DD'));
	if (cycleDuration === 'Half Yearly' || cycleDuration === 'HalfYearly') {
		if (Boolean(months) && months.length === 6) months = getMonthsForCycle(months, 3);
	} else if (cycleDuration === 'Yearly' || cycleDuration === 'Annually') {
		if (Boolean(months) && months.length === 12) months = getMonthsForCycle(months, 3);
	} else if (cycleDuration === '3 Yearly' || cycleDuration === 'ThreeYears') {
		if (Boolean(months) && months.length === 36) months = getMonthsForCycle(months, 12);
	}
	for (let i = 0; i < months.length; i++) {
		const monthStartDate = new Date(months[i]);
		const endOfMonth = moment(monthStartDate).clone().endOf('month').format('YYYY-MM-DD');
		const datesDifferenceInDays = moment(endOfMonth).diff(moment(new Date()), 'days');
		endOfMonthArr.push({
			title: `End of ${moment(monthStartDate).format('MMM, YYYY')}`,
			endOfMonthDate: endOfMonth,
			DifferenceFromCycleStartDateInDays: datesDifferenceInDays,
			isActive: datesDifferenceInDays < 0 ? false : true,
		});
	}
	return endOfMonthArr;
};

// ---------------------------------------------------------------------------
// OKR / cycle helpers
// ---------------------------------------------------------------------------

const diffBetweenDates = () => {
	const cycleEndDate = getLocalStorageItem('cycleEndDate');
	const cycleStartDate = getLocalStorageItem('cycleStartDate');
	if (cycleStartDate && cycleEndDate) {
		let a = moment(new Date(cycleStartDate));
		let b = moment(new Date(cycleEndDate));
		return b.diff(a, 'days');
	}
	return 0;
};

export const getOkrProgressDetails = (props: any) => {
	const diffInCycleDays = diffBetweenDates();
	const getPercent = Math.round(props.value);
	const targetNotAchieved = 100 - getPercent;
	const currentDate = new Date();
	const dueDate = new Date(props.dueDate);
	const Difference_In_Time = dueDate.getTime() - currentDate.getTime();
	const Difference_In_Days = Difference_In_Time / (1000 * 3600 * 24);
	let timeLeft = Math.round((Difference_In_Days / diffInCycleDays) * 100);
	timeLeft = Math.sign(timeLeft) === -1 ? 0 : timeLeft;
	const deviation = targetNotAchieved - timeLeft;

	let color = '#D5DAE1';
	let okrProgress = 'notStarted';
	if (getPercent > 0) {
		if (deviation >= 20 && deviation <= 30) { color = '#FF9401'; okrProgress = 'lagging'; }
		else if (deviation > 30) { color = '#FF0000'; okrProgress = 'atRisk'; }
		else if (deviation < 20) { color = '#07A363'; okrProgress = 'onTrack'; }
	}
	return { getPercent, targetNotAchieved, timeLeft, deviation, color, okrProgress };
};

export const getSelectedCycle = (cycleId: any, orgCycleList: any[]) => {
	let saveCycleObject: any = { index: 0, quarter: {} };
	if (orgCycleList && orgCycleList.length) {
		orgCycleList.filter((item) =>
			item.quarterDetails.some((quarter: any) => {
				if (quarter.organisationCycleId === parseInt(cycleId)) {
					saveCycleObject = { cycleYear: item.year.toString(), quarter };
				}
			})
		);
	}
	return saveCycleObject;
};

export const getCurrentCycleListWithQuarters = (allCycleDetails: any) => {
	let cycle = Object.assign({}, allCycleDetails);
	let cycleList: any[] = [];
	let currectCycleData: any = null;
	cycle.cycleDetails.forEach((cycleDetails: any) => {
		if (cycleDetails.isCurrentYear) {
			currectCycleData = cycleDetails;
			let quarterData: any = null;
			let quarterList: any[] = [];
			cycleDetails.quarterDetails.forEach((quarterDetails: any) => {
				if (quarterDetails.isCurrentQuarter) { quarterData = quarterDetails; quarterList.push(quarterDetails); }
				if (!quarterData) quarterList.push(quarterDetails);
			});
			cycleDetails.quarterDetails = quarterList;
		}
		currectCycleData && cycleList.push(cycleDetails);
	});
	return { ...cycle, cycleDetails: cycleList };
};

export const isCollaboratorOkr = (objective: any) => {
	let isColaborator = false;
	if (objective.myGoalsDetails && objective.myGoalsDetails.length > 0) {
		objective.myGoalsDetails.forEach((objectiveKr: any) => {
			if (objectiveKr.isCollaborator === true) isColaborator = true;
		});
	}
	return isColaborator;
};

export const nextOKRObjectToEdit: { okr: any; kr: any; type: any } = { okr: null, kr: null, type: null };

// ---------------------------------------------------------------------------
// Number / formatting helpers
// ---------------------------------------------------------------------------

export const minTwoDigits = (n: number) => {
	if (n === 0) return n;
	return (n < 10 ? '0' : '') + n;
};

export const checkNumber = (keyName: any, value: any, selectedCurrency: any) => {
	const regexp = /^[0-9\b]+$/;
	const regexpWithDecimal = /^(\d*\.)?\d+$/;
	if (Boolean(selectedCurrency)) {
		if (value === '' || regexpWithDecimal.test(value)) return value;
	} else {
		if (value === '' || regexp.test(value)) return value;
	}
	return '';
};

// ---------------------------------------------------------------------------
// Drawer / UI helpers
// ---------------------------------------------------------------------------

export const DrawerTransitionSetting = { enter: 300, exit: 300 };

// ---------------------------------------------------------------------------
// Currency icon (JSX)
// ---------------------------------------------------------------------------

export const getCurrencyIcon = (currencyName: string) => {
	switch (currencyName) {
		case 'Dollar': return <DollarIcon />;
		case 'Euro':   return <EuroIcon />;
		case 'Rupee':  return <RupeeIcon />;
		case 'Yen':    return <YenIcon />;
		case 'Pound':  return <PoundIcon />;
		default:       return null;
	}
};

// ---------------------------------------------------------------------------
// Confidence icons (JSX)
// ---------------------------------------------------------------------------

export const confidenceIcon = (value: number) => {
	switch (value) {
		case 1:  return <SadEmoji />;
		case 2:  return <NuetralEmoji />;
		case 3:  return <HappyEmoji />;
		default: return <NotSetEmoji />;
	}
};

export const confidenceIconId = (value: number) => {
	switch (value) {
		case 1:  return 'conf-low';
		case 2:  return 'conf-medium';
		case 3:  return 'conf-high';
		default: return 'conf-notset';
	}
};

// ---------------------------------------------------------------------------
// Conversation helpers
// ---------------------------------------------------------------------------

export const isConversationDisabled = (_type: any, _okr?: any, _kr?: any, _currentUser?: number) => false;

export const isConversationUnread = (type: number, okr: any, kr: any) =>
	(type === 1 && okr?.isUnreadConversation === true) || (type === 2 && kr?.isUnreadConversation === true);

// ---------------------------------------------------------------------------
// Tenant / permission helpers
// ---------------------------------------------------------------------------

export const isTrialVersion = () => {
	let data = getLocalStorageItem('TenantData');
	if (data === undefined || data === 'undefined') {
		localStorage.clear();
		window.location.reload();
		return false;
	}
	let tenantData = JSON.parse(data || '{}');
	if (Object.keys(tenantData).length && tenantData && !tenantData?.isLicensed) return true;
	return false;
};

export const checkSupportPermission = (moduleId: any) => {
	const tenantData = JSON.parse(getLocalStorageItem('TenantData') || '{}');
	const { modules } = tenantData || {};
	const permission = modules && modules?.length ? modules.filter((item: any) => item === moduleId) : [];
	return permission.length ? true : false;
};

// ---------------------------------------------------------------------------
// Analytics
// ---------------------------------------------------------------------------

export const GAevent = (categoryName: string, eventName: string, lableName = '') => {
	ReactGA.event({ category: categoryName, action: eventName, label: lableName, nonInteraction: false });
};

// ---------------------------------------------------------------------------
// Misc
// ---------------------------------------------------------------------------

export const formatFeedbackDate = (date: any) =>
	moment(new Date(date)).format('YYYY-MM-DD') + 'T00:00:00.000Z';

export const formatOneOnOneRequestDate = (date: any) =>
	moment(new Date(date)).format('YYYY-MM-DD');

export const getMonthDateYearTime = (date: any) =>
	moment(new Date(date)).format('MMM D, YYYY');

export const getGlobalTaskListDueDate = (date: any) => {
	const today = moment().startOf('day');
	const tomorrow = moment().add(1, 'day').startOf('day');
	const yesterday = moment().subtract(1, 'day').startOf('day');
	const inputDate = moment(date).startOf('day');
	if (inputDate.isSame(today, 'day')) return 'Today';
	if (inputDate.isSame(tomorrow, 'day')) return 'Tomorrow';
	if (inputDate.isSame(yesterday, 'day')) return 'Yesterday';
	return inputDate.format('MMM D, YYYY');
};

export const getDifferenceBetweenDates = (date1: any, date2: any) =>
	moment(new Date(date1)).isSame(moment(new Date(date2)));

export const getMinDate = (date: any) => {
	const datesDifferenceInDays = moment(new Date()).isAfter(new Date(formatDate(date) || new Date() as any), 'days');
	return datesDifferenceInDays ? date : new Date();
};

export const abbreviateNumber = (num: any, fixed = 1) => {
	if (num) {
		if (num === null) return null;
		if (num === 0) return '0';
		fixed = !fixed || fixed < 0 ? 0 : fixed;
		const b = Number(num).toPrecision(2).split('e');
		const k = b.length === 1 ? 0 : Math.floor(Math.min(Number(b[1].slice(1)), 14) / 3);
		const c = k < 1 ? Number(num).toFixed(0 + fixed) : (num / Math.pow(10, k * 3)).toFixed(1 + fixed);
		const d = Number(c) < 0 ? c : Math.abs(Number(c));
		return d + ['', 'K', 'M', 'B', 'T'][k];
	}
	return num;
};

export const getKRStatus = (statusId: number) => {
	switch (statusId) {
		case 1: return 'Pending';
		case 2: return 'Accepted';
		case 3: return 'Declined';
		default: return 'Pending';
	}
};

export const getCurrentQuarterAndYear = () => {
	const cycleDetail = getLocalStorageItem('cycleDetail')
		? JSON.parse(getLocalStorageItem('cycleDetail') || '')
		: null;
	const year = getLocalStorageItem('currentYear') || null;
	if (cycleDetail) {
		const cycleDetails = Boolean(cycleDetail) && cycleDetail.cycleDetails ? cycleDetail.cycleDetails : [];
		const activeCycle = cycleDetails.find((item: any) => item.isCurrentYear);
		const activeQuarter =
			Boolean(activeCycle) &&
			activeCycle.quarterDetails &&
			activeCycle.quarterDetails.length &&
			activeCycle.quarterDetails.find((item: any) => item.isCurrentQuarter);
		return { year, quarterSymbol: activeQuarter?.symbol, organisationCycleId: activeQuarter?.organisationCycleId };
	}
	return { year, quarterSymbol: '', organisationCycleId: 0 };
};

export const getPriorityName = (t: any, priority: any) => {
	const priorityNames: Record<number, string> = {
		[Enums.TWO]: t('mediumLabel'),
		[Enums.THREE]: t('highLabel'),
	};
	return priorityNames[priority] || t('lowLabel');
};

export const objDiff = (arrayObj1: any[], arrayObj2: any[]) =>
	arrayObj1.filter((elem) => !arrayObj2.find(({ checkInDetails }) => elem.checkInDetails === checkInDetails));

export const validateFilterSelection = (updatedFilter: any, staticFilterValue: any) =>
	updatedFilter?.finder?.length === staticFilterValue?.finder?.length &&
	updatedFilter?.taskFilter?.dueDate?.length === staticFilterValue?.taskFilter?.dueDate?.length &&
	updatedFilter?.taskFilter?.priority?.length === staticFilterValue?.taskFilter?.priority?.length &&
	updatedFilter?.taskFilter?.taskType?.length === staticFilterValue?.taskFilter?.taskType?.length;

export const dateDifferenceInDays = (startDate: any, endDate: any) => {
	const sDate = new Date(startDate);
	const eDate = new Date(endDate);
	return (eDate.getTime() - sDate.getTime()) / (1000 * 60 * 60 * 24);
};

export const checkIsInitialListCall = (defaultTaskListRequest: any, globalTaskRequest: any) => {
	return (
		defaultTaskListRequest?.isCompleted === globalTaskRequest?.isCompleted &&
		defaultTaskListRequest?.order === globalTaskRequest?.order &&
		defaultTaskListRequest?.sortingText === globalTaskRequest?.sortingText &&
		defaultTaskListRequest?.finder?.length === globalTaskRequest?.finder?.length &&
		defaultTaskListRequest?.startDate === globalTaskRequest?.startDate &&
		defaultTaskListRequest?.endDate === globalTaskRequest?.endDate &&
		defaultTaskListRequest?.taskGroupById === globalTaskRequest?.taskGroupById &&
		defaultTaskListRequest?.taskGroupByType === globalTaskRequest?.taskGroupByType &&
		defaultTaskListRequest?.taskFilter?.dueDate?.length === globalTaskRequest?.taskFilter?.dueDate?.length &&
		defaultTaskListRequest?.taskFilter?.taskType?.length === globalTaskRequest?.taskFilter?.taskType?.length &&
		defaultTaskListRequest?.taskFilter?.priority?.length === globalTaskRequest?.taskFilter?.priority?.length
	);
};

export const createUUID = () =>
	([1e7] as any + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, (c: any) =>
		(c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16)
	);

export const checkUnSavePopUpVisible = (event: any) => {
	const elementArr = ['button', 'span', 'input', 'path', 'a'];
	const { tagName, classList } = event?.target;
	return (
		tagName &&
		(elementArr.includes(tagName.toLowerCase()) ||
			(tagName.toLowerCase() === 'div' && classList && classList.contains('check-un-save')) ||
			(tagName.toLowerCase() === 'svg' && classList && !classList.contains('ck-button__icon')))
	);
};

export const sortArrayByOrder = (arrayOfObjects: any[], keyName: string, order: string) => {
	if (order === 'desc') {
		return arrayOfObjects.sort((a, b) => {
			const nameA = a[keyName].toLowerCase();
			const nameB = b[keyName].toLowerCase();
			return nameA > nameB ? -1 : nameA < nameB ? 1 : 0;
		});
	}
	return arrayOfObjects.sort((a, b) => {
		const nameA = a[keyName].toLowerCase();
		const nameB = b[keyName].toLowerCase();
		return nameA < nameB ? -1 : nameA > nameB ? 1 : 0;
	});
};
