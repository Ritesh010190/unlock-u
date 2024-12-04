import React, { useEffect, useState } from 'react';
import {
	Avatar,
	Box,
	Checkbox,
	FormControlLabel,
	InputAdornment,
	Link,
	List,
	ListItem,
	TextField,
	Tooltip,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import CkEditor from '../Common/CkEditor/CkEditor';
import {
	AddIconSvg,
	AddTrainingsIcon,
	CalendarIcon,
	NameRenameIcon,
	SearchIcon,
	TickIcon,
	TimeIcon,
	TrainingIcon,
} from '../../config/svg/CommonSvgIcon';
import DummyImage from '../../images/dummy-training-image.jpg';
import { BackArrow, GreyLogo } from '../../config/svg/GlobalSvg';
import { Skeleton } from '@material-ui/lab';
import { OKRButton } from '../Common/OKRButton';
import { getFullName, getUserName } from '../../config/utils';
import { MultiSelect } from '../Admin/CommonComponent/MultiSelect';
import { NoSearchRecord } from '../Admin/CommonComponent/NoSearchRecord';
import { courseSearch, getAllCourseList, getCompunnelTrainingCategoryApi } from '../../action/courses';
import { useDispatch } from 'react-redux';
import { CoursesToken } from '../../config/url';
import { BorderCheckboxIcon, CheckedIcon } from '../../config/svg/formElementIcons';
import { DirectReportReviewIcon, FinalAssessmentIcon } from '../../config/svg/CommonSvg';

export const TeamReviewTrainingsSearch: React.FC<any> = (props) => {
	const { handleAddMoreTrainingCancel, drUserData, users, index, selectCourses, trainingDataFinal } = props;
	const [searchBoxValue, setSearchBoxValue] = useState<string>('');
	const [reportingToOptions, setReportingToOptions] = useState<any>([]);
	const [coursesDataFinal, setCoursesDataFinal] = useState<any>([]);
	const [courseDataSelected, setCourseDataSelected] = useState<any>({});
	const [showBulkOption, setShowBulkOption] = useState(false);
	const [checkedUser, setCheckedUser] = useState(0);
	const [selectedUser, setSelectedUser] = useState<any>([]);

	const [emptyRecords, setEmptyRecords] = useState<any>({
		categoryDropdown: false,
	});
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const formDisabled = false;
	const htmlContent = '<b>Approved</b> with <i>minor feedback</i>';
	useEffect(() => {
		getCategoryList();
		//getAllList();
	}, []);
	const handleGoalCycleValueChange = (e: any) => {
		setSearchBoxValue(e.target.value);
	};
	const onUserSelect = (e: any, courseData: any) => {
		let { checked } = e.target;
		let courseDataSelectedCopy: any = { ...courseDataSelected };
		if (checked) {
			courseDataSelectedCopy[courseData.id] = courseData;
		} else {
			delete courseDataSelectedCopy[courseData.id];
		}
		if (Object.keys(courseDataSelectedCopy).length > 0) {
			setShowBulkOption(true);
		} else {
			setShowBulkOption(false);
		}
		setCourseDataSelected(courseDataSelectedCopy);
	};
	const handleMultipleReconsider = (e: any) => {
		selectCourses(courseDataSelected);
	};
	const clearTraining = (e: any) => {
		setSearchBoxValue('');
		setSelectedUser([]);
	};
	const getCategoryList = async () => {
		const courseListing: any = await dispatch(getCompunnelTrainingCategoryApi());
		setReportingToOptions(
			courseListing?.data.entity.map((data: any) => {
				return {
					...data,
					label: data.name,
					value: data.id,
				};
			})
		);
		return { data: courseListing };
	};
	const getAllList = async () => {
		const payload: any = {
			performanceGoalRatingAssessmentId: drUserData.performanceGoalRatingAssessmentId,
			pageIndex: 0,
			pageSize: 10,
			sortingText: searchBoxValue,
			order: '',
			finder: '',
			category_Ids: selectedUser.length > 0 ? [selectedUser.id] : [],
			course_Ids: [],
			competency: '',
		};
		const courseListings: any = await dispatch(getAllCourseList(payload));
		let selectedData: any[] = trainingDataFinal.map((item: any) => item.id);
		let trainingCourses = courseListings.data.entity.records.filter((item: any) => !selectedData.includes(item.id));
		setCoursesDataFinal(trainingCourses);
	};
	return (
		<>
			<Box className='add-new-program-area full-rectangular-card'>
				<Box className='add-new-program-row'>
					<Box className='add-new-program-col'>
						<Box className='final-rating-label'>
							<NameRenameIcon />
							<Typography>{t('programLabel')}</Typography>
						</Box>
						<TextField
							id='name'
							fullWidth
							className='helperText-bottom'
							placeholder={t('searchText')}
							value={searchBoxValue || ''}
							name='name'
							onChange={handleGoalCycleValueChange}
							inputProps={{ maxLength: 50 }}
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{
								startAdornment: (
									<InputAdornment position='start'>
										<SearchIcon />
									</InputAdornment>
								),
							}}
						/>
					</Box>
					<Box className='add-new-program-col'>
						<Box className='final-rating-label'>
							<NameRenameIcon />
							<Typography>{t('categoryLevel')}</Typography>
						</Box>
						<Box className={`select-role-fields ${selectedUser && selectedUser?.length ? 'selected' : ''}`}>
							<MultiSelect
								key={'categoryDropdown'}
								id='category-dropdown'
								selectedOptions={selectedUser}
								optionsList={reportingToOptions}
								onSelectOption={(value: any) => {
									setSelectedUser(value);
									setEmptyRecords({ ...emptyRecords, reportingTo: false });
								}}
								blurCalled={(value: any) => {
									/* setReportingToOptions([]); */
								}}
								setEmptyRecords={setEmptyRecords}
								blurInputOnSelect={true}
								isMulti={true}
								customFilter={() => {}}
								setOptionsList={setReportingToOptions}
								isLoadMore={false}
								placeHolder={t('selectLabel')}
								noOptionsMessage={<NoSearchRecord />}
								showNoOptions={emptyRecords.reportingTo === true}
								fetchAsyncData={true}
								isSingleSelection={true}
								closeMenuOnSelect={true}
								labelTemplate={'avatarLabel'}
								selectClassName={`select-search-dropdown select-search-icon`}
								selectClassNamePrefix={'react-select'}
								error={''}
								onInputFocus={() => {}}
								performSearch={getCategoryList}
								hideLoggedIn={true}
								loggedInUserIds={[]}
								fieldLabel={'name'}
								fieldId={'id'}
								performSearchOnFocus={true}
							/>
						</Box>
					</Box>
				</Box>
				<Box className='performance-goals-action'>
					<Box></Box>
					<Box>
						<OKRButton className={'btn-link'} id='program_clear_form' text={t('clear')} handleClick={clearTraining} />
						<OKRButton
							className={'btn-primary'}
							id='program_search_form'
							text={t('searchText')}
							handleClick={getAllList}
						/>
					</Box>
				</Box>
			</Box>
			<Box className='personalized-growth-card full-rectangular-card'>
				<Box className='personalized-growth-head'>
					<Box className='personalized-growth-head-left'>
						<Typography variant='h4' className='font-weight-normal'>
							{t('personalizedGrowthPathways')}
						</Typography>
						<Typography variant='subtitle2' className='subtitle3'>
							{t('personalizedGrowthPathwaysText')}
						</Typography>
					</Box>
				</Box>
				<Box className='course-card-panel-list'>
					{coursesDataFinal &&
						coursesDataFinal.map((item: any, index: number) => (
							<Box className='course-card-panel'>
								<Box className='courses-img'>
									<img src={item.thumbnail} alt='' />

									<Box className='training-checkbox'>
										<FormControlLabel
											control={
												<Checkbox
													icon={<BorderCheckboxIcon />}
													checkedIcon={<CheckedIcon />}
													name={'list' + index}
													checked={courseDataSelected[item.id] ? true : false}
													onChange={(e: any) => onUserSelect(e, item)}
													key={index}
													/* disabled={
													users.isPerformanceCycleDone ||
													(users?.isManagerAssessmentCompleted &&
														users?.managerAssessmentScore &&
														users.finalRatingId > 0)
												} */
												/>
											}
											label=''
										/>
									</Box>
								</Box>

								<Box className='courses-content-section'>
									<Box className='course-content-header'>
										<Typography variant='subtitle2'>{item.category}</Typography>
										<Tooltip title='Tooltip Text' arrow>
											<Typography variant='h4' className='font-weight-normal'>
												{item.shortName}
											</Typography>
										</Tooltip>
									</Box>
									<Box className='course-session'>
										<Box className='course-published'>
											<CalendarIcon />
											<Typography variant='h6'>{item.startDate}</Typography>
										</Box>
										<Box className='courses-duration'>
											<TimeIcon />
											<Typography variant='h6'>{item.endDate}</Typography>
										</Box>
									</Box>
									<Box className='course-description'>
										<Tooltip title='Tooltip Text' arrow>
											<Typography
												variant='body2'
												className='font-weight-normal'
												dangerouslySetInnerHTML={{ __html: item.description }}
											></Typography>
										</Tooltip>
									</Box>
								</Box>
							</Box>
						))}
				</Box>
			</Box>
			{showBulkOption && (
				<Box className='bulk-user-edit-bar bulk-user-edit-bar-type2'>
					<Box className='bulk-user-selected'>
						<Typography variant='body1'>
							<TickIcon />
							{Object.keys(courseDataSelected).length} {t('selectedLabel')}
						</Typography>
					</Box>
					<Box className='bulk-user-action'>
						<List component='ul' disablePadding>
							<ListItem>
								<OKRButton
									icon={<AddTrainingsIcon />}
									title={t('addTrainings')}
									handleClick={(e) => handleMultipleReconsider(e)}
									className='action-btn'
								></OKRButton>
							</ListItem>
						</List>
					</Box>
				</Box>
			)}
		</>
	);
};
