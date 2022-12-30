import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import moment from 'moment';
import {
	Avatar,
	Badge,
	Box,
	FormControlLabel,
	Link,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Switch,
	Typography,
} from '@material-ui/core';
import '../../styles/pages/recognize/recognition.scss';
import { BackArrow } from '../../config/svg/GlobalSvg';
import { OKRButton } from '../Common/OKRButton';
import { Enums } from '../../config/enums';
import { ResetIcon } from '../../config/svg/CommonSvgIcon';
import ReactDateRangePicker from '../Common/ReactDateRangePicker';
import { formatFeedbackDate, getUserDetails } from '../../config/utils';
import { useDispatch, useSelector } from 'react-redux';
import GlobalSearch from '../Common/GlobalSearch';
import { searchEmployee } from '../../action/search';
import { getRecognizationPostListing } from '../../action/recognize';
import { CreatePost } from './RecognizePost/createPost';
import { RecognizeList } from './RecognizeListing/recognizeList';
import rockStar from '../../images/rockstar.svg';
import teamPlayer from '../../images/team-player.svg';
import thankYou from '../../images/thank-you.svg';

export const Recognize = (props: any) => {
	const { userSelectedCycle } = useSelector((state: any) => state.commonReducer);

	const { t } = useTranslation();
	const dispatch = useDispatch();
	const currentDate = new Date();
	const startDateValue = new Date();
	startDateValue.setMonth(startDateValue.getMonth() - 3);
	const userDetail = getUserDetails();
	const [selectedDateRange, setSelectedDateRange] = useState<any>(null);
	const [anchorEl, setAnchorEl] = useState(null);
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);
	const handleClose = () => {
		setAnchorEl(null);
	};
	useEffect(() => {
		getAllOrgRecognize();
	}, []);
	const searchCustomEmployee = (searchStr: any, page: any, pageSize: any) => {
		return dispatch(searchEmployee(searchStr, page, pageSize));
	};
	const resetCalendarDate = () => {
		//setSelectedDateRange(moment().range(new Date(startDateValue), new Date(currentDate)));
	};
	const getAllOrgRecognize = (pageIndex = 1, pageSize = 10) => {
		const startDate = selectedDateRange?.start?._d || new Date();
		const endDate = selectedDateRange?.end?._d || new Date();
		dispatch(
			getRecognizationPostListing({
				empId: 0,
				startDate: formatFeedbackDate(startDate),
				endDate: formatFeedbackDate(endDate),
				isMyPost: false,
				pageIndex: pageIndex,
				pageSize: pageSize,
			})
		);
	};
	return (
		<>
			<Box className='page-subheader' id='page-recog-subheader'>
				<Box className='page-subheader-inner'>
					<Box className='page-subheader-left'>
						<Box className='page-subheader-title'>
							<Typography variant='h2'>{t('rewardsLabel')}</Typography>
						</Box>
					</Box>
					<Box className='page-subheader-right'>
						<Box className='primary-search-field'>
							<GlobalSearch
								//onSelectedUser={onSelectedUser}
								{...props}
								module='myGoal'
								//defaultValue={createType === 'editOrg' ? orgData.organisationLeader : ''}
								//updateValue={updateValue}
								//setUpdateValue={setUpdateValue}
								customId={'create-org-src'}
								searchEmployee={searchCustomEmployee}
							/>
						</Box>
						<Box className='engage-calender'>
							<ReactDateRangePicker
								type={'ContributorList'}
								selectedCycleDetails={userSelectedCycle || {}}
								startDateValue={startDateValue || new Date()}
								endDateValue={currentDate || new Date()}
								minimumDate={
									userDetail && userDetail?.organisationCreatedOnDate
										? new Date(userDetail?.organisationCreatedOnDate)
										: startDateValue
										? new Date(startDateValue)
										: new Date()
								}
								maximumDate={currentDate ? new Date(currentDate) : new Date()}
								handleDateSelection={(range: any) => {
									range && setSelectedDateRange(range);
								}}
								isDateRangeTextFieldVisible={true}
								isOnlyDueDateVisible={false}
								allCycleDetails={[]}
								isCycleVisible={false}
								isEndOfMonthVisible={false}
								numberOfCalendars={Enums.TWO}
								selectionType={'range'}
								selectedDateRange={selectedDateRange}
								setSelectedDateRange={setSelectedDateRange}
							/>
						</Box>
						<OKRButton
							className='btn-circle-blue'
							icon={<ResetIcon />}
							title={'Reset Dates'}
							handleClick={resetCalendarDate}
						/>
					</Box>
				</Box>
			</Box>
			<Box className='pad-container'>
				<Box className='recog-area'>
					<Box className='recog-people-info'>
						<Box className='back-to-main'>
							<OKRButton id='back-btn' icon={<BackArrow />} text={t('back')} />
						</Box>
						<Box className='user-info'>
							<Box className='user-img'>
								<Avatar />
							</Box>
							<Box className='user-info-details'>
								<Typography variant='h4'>Hannah Feldmann</Typography>
							</Box>
						</Box>
					</Box>
					<Box className='recog-post-area'>
						<Box className='recog-post-left'>
							<CreatePost getAllOrgRecognize={getAllOrgRecognize} />
							<RecognizeList />
						</Box>
						<Box className='recog-post-right'>
							<Box className='recognize-badge-wrapper'>
								<Box className='wall-of-fame-head'>
									<Typography variant='subtitle2'>My Wall of Fame</Typography>
									<Box className='given-by-switch'>
										<FormControlLabel control={<Switch name='isMyPostFilter' />} label='Given by Managers' />
									</Box>
								</Box>
								<Box className='recognize-badge-wrapper-inner'>
									<Box className='recognize-badge-box active'>
										<Box className='recognize-badge-icon'>
											<Badge
												anchorOrigin={{
													vertical: 'bottom',
													horizontal: 'right',
												}}
												className={'badge-anchor-bottom'}
											>
												<img src={rockStar} alt='' />
											</Badge>
										</Box>
										<Typography variant='h6'>Rockstar</Typography>
									</Box>
									<Box className='recognize-badge-box'>
										<Box className='recognize-badge-icon'>
											<Badge
												anchorOrigin={{
													vertical: 'bottom',
													horizontal: 'right',
												}}
												className={'badge-anchor-bottom'}
											>
												<img src={teamPlayer} alt='' />
											</Badge>
										</Box>
										<Typography variant='h6'>Team Player</Typography>
									</Box>
									<Box className='recognize-badge-box'>
										<Box className='recognize-badge-icon'>
											<Badge
												anchorOrigin={{
													vertical: 'bottom',
													horizontal: 'right',
												}}
												className={'badge-anchor-bottom'}
											>
												<img src={thankYou} alt='' />
											</Badge>
										</Box>
										<Typography variant='h6'>Thank You</Typography>
									</Box>
									<Box className='recognize-badge-box'>
										<Box className='recognize-badge-icon'>
											<Badge
												anchorOrigin={{
													vertical: 'bottom',
													horizontal: 'right',
												}}
												className={'badge-anchor-bottom'}
											>
												<img src={rockStar} alt='' />
											</Badge>
										</Box>
										<Typography variant='h6'>Rockstar</Typography>
									</Box>
									<Box className='recognize-badge-box'>
										<Box className='recognize-badge-icon'>
											<Badge
												anchorOrigin={{
													vertical: 'bottom',
													horizontal: 'right',
												}}
												className={'badge-anchor-bottom'}
											>
												<img src={teamPlayer} alt='' />
											</Badge>
										</Box>
										<Typography variant='h6'>Team Player</Typography>
									</Box>
									<Box className='recognize-badge-box'>
										<Box className='recognize-badge-icon'>
											<Badge
												anchorOrigin={{
													vertical: 'bottom',
													horizontal: 'right',
												}}
												className={'badge-anchor-bottom'}
											>
												<img src={thankYou} alt='' />
											</Badge>
										</Box>
										<Typography variant='h6'>Thank You</Typography>
									</Box>
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>
		</>
	);
};
