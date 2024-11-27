import React, { useEffect, useState } from 'react';
import { Avatar, Box, InputAdornment, Link, TextField, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import CkEditor from '../Common/CkEditor/CkEditor';
import {
	AddIconSvg,
	CalendarIcon,
	NameRenameIcon,
	SearchIcon,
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
import { courseSearch, getAllCourseList } from '../../action/courses';
import { useDispatch } from 'react-redux';
import { CoursesToken } from '../../config/url';

export const TeamReviewTrainingsSearch: React.FC<any> = (props) => {
	const { handleAddMoreTrainingCancel, drUserData } = props;
	const [searchBoxValue, setSearchBoxValue] = useState<string>('');
	const [reportingToOptions, setReportingToOptions] = useState<any>([]);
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
	const getCategoryList = async () => {
		const courseListing: any = await dispatch(
			courseSearch(`moodlewsrestformat=json&wsfunction=local_unlockuapis_read_category_list&wstoken=` + CoursesToken)
		);
		/* const courseListing = {
			isSuccess: true,
			status: 200,
			messageList: [],
			messageType: 'Success',
			entityList: [
				{ id: 1, name: 'Business' },
				{ id: 4, name: 'Catalog' },
				{ id: 12, name: 'catalog1' },
				{ id: 13, name: 'complianc 1' },
				{ id: 5, name: 'Compliance' },
				{ id: 8, name: 'Group of Course Category' },
				{ id: 14, name: 'IER' },
				{ id: 9, name: 'PHP' },
				{ id: 3, name: 'Process' },
				{ id: 15, name: 'Security' },
				{ id: 2, name: 'Soft Skills' },
			],
		}; */
		setReportingToOptions(
			courseListing?.entityList.map((data: any) => {
				return {
					...data,
					label: data.name,
					value: data.id,
				};
			})
		);
	};
	const getAllList = async () => {
		const payload: any = {
			performanceGoalRatingAssessmentId: drUserData.performanceGoalRatingAssessmentId,
			pageIndex: 0,
			pageSize: 10,
			sortingText: '',
			order: '',
			finder: '',
			category_Ids: [],
			course_Ids: [],
			competency: '',
		};
		const courseListings: any = await dispatch(getAllCourseList(payload));
		console.log(courseListings);
	};
	return (
		<>
			{/* <Box className=''>
				<Box className='admin-tabpanel-inner'>
					<Box className='admin-tabpanel-head'>
						<Box
							className='back-to-main'
							onClick={() => {
								handleAddMoreTrainingCancel();
							}}
						>
							<Typography variant='body2'>
								<Link id='back-btn'>
									<BackArrow /> {t('back')}
								</Link>
							</Typography>
						</Box>
					</Box>
				</Box>
				<Box className='user-info v-center'>
					<Box className='user-img'>
						<Avatar className='avatar-default' src={drUserData?.imagePath || ''}>
							{getUserName({
								firstName: drUserData?.firstName || '',
								lastName: drUserData?.lastName || '',
								fullName: drUserData?.label || '',
							})}
						</Avatar>
					</Box>

					<Box className='user-info-details'>
						<Typography variant='body1'>{getFullName(drUserData)}</Typography>
					</Box>
				</Box>
			</Box> */}
			{/* <Box>
					<TextField
						id='name'
						fullWidth
						className='helperText-bottom'
						placeholder={t('goalCycleNamePlaceholder')}
						value={searchBoxValue || ''}
						label={
							<>
								<NameRenameIcon /> {t('Search Name')}
								<i style={{ color: 'red' }}>*</i>
							</>
						}
						name='name'
						onChange={handleGoalCycleValueChange}
						inputProps={{ maxLength: 50 }}
						InputLabelProps={{
							shrink: true,
						}}
						InputProps={{
							'aria-label': t('nameLabel'),
							disableUnderline: true,
						}}
					/>
					<Box className={`performance-search-box`}>
						<MultiSelect
							key={'categoryDropdown'}
							id='permission-to-dropdown'
							selectedOptions={props.selectedUser}
							optionsList={reportingToOptions}
							onSelectOption={(value: any) => {
								props.setSelectedUser(value);
								setReportingToOptions([]);
								setEmptyRecords({ ...emptyRecords, reportingTo: false });
							}}
							blurCalled={(value: any) => {
								setReportingToOptions([]);
							}}
							setEmptyRecords={setEmptyRecords}
							blurInputOnSelect={true}
							isMulti={true}
							customFilter={() => {}}
							setOptionsList={setReportingToOptions}
							isLoadMore={true}
							placeHolder={t('selectLabel')}
							noOptionsMessage={<NoSearchRecord />}
							showNoOptions={emptyRecords.reportingTo === true}
							fetchAsyncData={true}
							isSingleSelection={false}
							closeMenuOnSelect={true}
							labelTemplate={'avatarLabel'}
							selectClassName={`select-search-dropdown permission-to-dropdown ${
								props.selectedUser && props.selectedUser.length === 0 && props.focussed ? 'error' : ''
							}`}
							selectClassNamePrefix={'react-select'}
							error={''}
							onInputFocus={() => {}}
							performSearch={getCategoryList}
							hideLoggedIn={true}
							fieldLabel={'test 1'}
							fieldId={'categoryDropdown'}
							performSearchOnFocus={false}
						/>
					</Box>
				</Box> */}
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
						<Box className={`performance-search-box`}>
							<MultiSelect
								key={'categoryDropdown'}
								id='permission-to-dropdown'
								selectedOptions={selectedUser}
								optionsList={reportingToOptions}
								onSelectOption={(value: any) => {
									setSelectedUser(value);
									setEmptyRecords({ ...emptyRecords, reportingTo: false });
								}}
								blurCalled={(value: any) => {
									setReportingToOptions([]);
								}}
								setEmptyRecords={setEmptyRecords}
								blurInputOnSelect={true}
								isMulti={false}
								customFilter={() => {}}
								setOptionsList={setReportingToOptions}
								isLoadMore={true}
								placeHolder={t('selectLabel')}
								noOptionsMessage={<NoSearchRecord />}
								showNoOptions={emptyRecords.reportingTo === true}
								fetchAsyncData={true}
								isSingleSelection={true}
								closeMenuOnSelect={true}
								labelTemplate={'avatarLabel'}
								selectClassName={`select-search-dropdown permission-to-dropdown ${
									selectedUser && selectedUser.length === 0 && props.focussed ? 'error' : ''
								}`}
								selectClassNamePrefix={'react-select'}
								error={''}
								onInputFocus={() => {}}
								performSearch={getCategoryList}
								hideLoggedIn={true}
								fieldLabel={'test 1'}
								fieldId={'categoryDropdown'}
								performSearchOnFocus={false}
							/>
						</Box>
					</Box>
				</Box>
				<Box className='performance-goals-action'>
					<Box></Box>
					<Box>
						<OKRButton className={'btn-link'} id='program_clear_form' text={t('clear')} />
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
					<Box className='personalized-growth-head-right'>
						<OKRButton
							className='add-btn'
							icon={<AddIconSvg />}
							title={t('Add Trainings')}
							handleClick={handleAddMoreTrainingCancel}
						/>
					</Box>
				</Box>
				<Box className='course-card-panel-list'>
					<Box className='course-card-panel'>
						<Box className='courses-img'>
							<img src={DummyImage} alt='course-img' />
						</Box>
						<Box className='courses-content-section'>
							<Box className='course-content-header'>
								<Typography variant='subtitle2'>Leadership</Typography>
								<Tooltip title='Tooltip Text' arrow>
									<Typography variant='h4' className='font-weight-normal'>
										A World of Hurt: Central Nervous System Pain A World of Hurt: Central Nervous System Pain
									</Typography>
								</Tooltip>
							</Box>
							<Box className='course-session'>
								<Box className='course-published'>
									<CalendarIcon />
									<Typography variant='h6'>Apr 24, 2025</Typography>
								</Box>
								<Box className='courses-duration'>
									<TimeIcon />
									<Typography variant='h6'>06:00</Typography>
								</Box>
							</Box>
							<Box className='course-description'>
								<Tooltip title='Tooltip Text' arrow>
									<Typography variant='body2' className='font-weight-normal'>
										This course delves into the complexities of central nervous system (CNS) pain, exploring the
										underlying mechanisms, diagnosis, and treatment options. Participants will gain a comprehensive
										understanding of how pain originates within the CNS, including conditions like neuropathic pain,
										fibromyalgia, and other chronic pain syndromes. Through a combination of theoretical knowledge and
										practical applications, this course equips healthcare professionals with the tools to assess,
										manage, and treat CNS-related pain, ultimately improving patient outcomes. Ideal for physicians,
										nurses, physical therapists, and other healthcare providers, this course is essential for anyone
										seeking to deepen their expertise in pain management.
									</Typography>
								</Tooltip>
							</Box>
						</Box>
					</Box>
					<Box className='course-card-panel'>
						<Box className='courses-img'>
							<img src={DummyImage} alt='course-img' />
						</Box>
						<Box className='courses-content-section'>
							<Box className='course-content-header'>
								<Typography variant='subtitle2'>Leadership</Typography>
								<Tooltip title='Tooltip Text' arrow>
									<Typography variant='h4' className='font-weight-normal'>
										A World of Hurt: Central Nervous System Pain A World of Hurt: Central Nervous System Pain
									</Typography>
								</Tooltip>
							</Box>
							<Box className='course-session'>
								<Box className='course-published'>
									<CalendarIcon />
									<Typography variant='h6'>Apr 24, 2025</Typography>
								</Box>
								<Box className='courses-duration'>
									<TimeIcon />
									<Typography variant='h6'>06:00</Typography>
								</Box>
							</Box>
							<Box className='course-description'>
								<Tooltip title='Tooltip Text' arrow>
									<Typography variant='body2' className='font-weight-normal'>
										This course delves into the complexities of central nervous system (CNS) pain, exploring the
										underlying mechanisms, diagnosis, and treatment options. Participants will gain a comprehensive
										understanding of how pain originates within the CNS, including conditions like neuropathic pain,
										fibromyalgia, and other chronic pain syndromes. Through a combination of theoretical knowledge and
										practical applications, this course equips healthcare professionals with the tools to assess,
										manage, and treat CNS-related pain, ultimately improving patient outcomes. Ideal for physicians,
										nurses, physical therapists, and other healthcare providers, this course is essential for anyone
										seeking to deepen their expertise in pain management.
									</Typography>
								</Tooltip>
							</Box>
						</Box>
					</Box>

					{/* No Course section */}
					<Box className='course-card-panel'>
						<Box className='courses-img no-course-img'>
							<Box className='no-img-content'>
								<GreyLogo />
								<Typography variant='h6'>{t('moreAacademiesText')}</Typography>
							</Box>
						</Box>
						<Box className='courses-content-section'>
							<Box className='course-content-header'>
								<Skeleton animation={false} width='70px'>
									<Typography>.</Typography>
								</Skeleton>
								<Skeleton animation={false} width='100%'>
									<Typography>.</Typography>
								</Skeleton>
								<Skeleton animation={false} width='100%'>
									<Typography>.</Typography>
								</Skeleton>
							</Box>
							<Box className='course-session'>
								<Box className='course-published'>
									<Skeleton animation={false} width='70px'>
										<Typography>.</Typography>
									</Skeleton>
								</Box>
								<Box className='courses-duration'>
									<Skeleton animation={false} width='70px'>
										<Typography>.</Typography>
									</Skeleton>
								</Box>
							</Box>
							<Box className='course-description'>
								<Skeleton animation={false} width='100%'>
									<Typography>.</Typography>
								</Skeleton>
								<Skeleton animation={false} width='100%'>
									<Typography>.</Typography>
								</Skeleton>
								<Skeleton animation={false} width='100%'>
									<Typography>.</Typography>
								</Skeleton>
								<Skeleton animation={false} width='100%'>
									<Typography>.</Typography>
								</Skeleton>
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='other-trainings-comment-box'>
					<Box className='other-trainings-label'>
						<TrainingIcon />
						<Typography variant='h4' className='font-weight-normal'>
							{t('otherTrainings')}
						</Typography>
					</Box>
					<Box className={`other-trainings-comment-field helperText-bottom editior-pane long-text preview-overlay`}>
						{formDisabled ? (
							<Box className='view-only-comment long-text'>
								<span dangerouslySetInnerHTML={{ __html: htmlContent || 'No comment' }}></span>
							</Box>
						) : (
							<>
								<CkEditor
									placeholder={t('Recommend some other trainings')}
									showEmoticons={true}
									value={''}
									// handleEditorChange={(value: string) => {
									// 	if (value.trim() === '' || value.trim() === '<p></p>' || value.trim() === '<p><br></p>') {
									// 	} else {
									// 	}
									// 	setFinalRatingData({ ...finalRatingData, finalComment: value });
									// 	setIsFormEdited(true);
									// }}
								/>
							</>
						)}
					</Box>
				</Box>
			</Box>
		</>
	);
};
