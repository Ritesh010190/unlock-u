import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
	Avatar,
	Box,
	Chip,
	Link,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Tab,
	Tabs,
	Tooltip,
	Typography,
} from '@material-ui/core';
import '../../../../styles/pages/performance-development/pip-view-mode.scss';
import { BackArrow } from '../../../../config/svg/GlobalSvg';
import { OKRButton } from '../../../Common/OKRButton';
import { RequestOneOnOneIcon2 } from '../../../../config/svg/PersonalFeedbackSvg';
import { PopperMenu } from '../../../Admin/CommonComponent/PopperMenu';
import {
	AlertInfoIcon,
	CompletedDateIcon,
	CreatedDateIcon,
	DeleteIcon,
	DownloadIcon,
	EditIcon,
	ExtendTimeframeIcon,
	ResolveIcon,
} from '../../../../config/svg/CommonSvg';
import { CalendarIcon } from '../../../../config/svg/CommonSvgIcon';
import { ReadMore } from '../../../Goals/Cfr/ReadMore';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';

import { AttachmentList } from './AttachmentList';
import { LinkedFeedbackList } from './LinkedFeedbackList';
import { Enums } from '../../../../config/enums';
import { PipViewTabs } from './PipViewTabs';
import { getMonthDateYearTime, getUserName } from '../../../../config/utils';
import { useDispatch } from 'react-redux';
import { getPIPDetailsForView } from '../../../../action/performanceImprovementPlan';
import { useSnackbar } from 'notistack';
import { AnimatedIcon } from '../../../Common/AnimatedIcon';
import animatedTag from '../../../../images/tag_animation.svg';

export const ViewPip = (props: any) => {
	const { pipFormType, loader, setLoader, handleBackToListClick, pipItem, isUserHavePIPPermission, handleDeletePip } =
		props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { enqueueSnackbar } = useSnackbar();

	const [anchorEl, setAnchorEl] = useState(null);
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);
	// const [select1on1Tab, setSelect1on1Tab] = useState<any>(Enums.ONE);
	const [pipDetails, setPipDetails] = useState<any>(null);

	useEffect(() => {
		getPIPViewDetails(pipItem);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const getPIPViewDetails = async (pipItemDetails: any) => {
		try {
			if (pipItemDetails?.performanceImprovementPlanId) {
				setLoader(true);
				const requestParam = `${pipItemDetails?.performanceImprovementPlanId || Enums.ZERO}`;
				const response: any = await dispatch(getPIPDetailsForView(requestParam));
				if (response && response?.data && response.data?.status === Enums.STATUS_SUCCESS) {
					console.log(response);
					setPipDetails(response?.data?.entity || null);
					setLoader(false);
				} else {
					const { messageList } = response?.data || {};
					const keys = messageList ? Object.keys(messageList) : [];
					const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
					enqueueSnackbar(messages || `Error occurred while fetching personal development plan.`, {
						variant: 'error',
						autoHideDuration: 3000,
					});
					setPipDetails(null);
					setLoader(false);
				}
			}
		} catch (error) {
			console.error(error);
			setLoader(false);
		}
	};

	const handleClose = () => {
		setAnchorEl(null);
	};
	// const handleTabChange = (event: any, newValue: number) => {
	// 	setSelect1on1Tab(newValue);
	// };
	// function a11yProps(index: number) {
	// 	return {
	// 		id: `user-tab-${index}`,
	// 		'aria-controls': `user-tab-tabpanel-${index}`,
	// 	};
	// }
	console.log('pipItem ===> ', pipDetails);

	return (
		<Box className='pip-view-mode'>
			<Box className='pip-view-sub-head'>
				<Box className='pip-view-sub-head-left'>
					<Box className='back-to-main'>
						<Typography variant='body2' onClick={() => handleBackToListClick(pipFormType)}>
							<Link id='back-btn'>
								<BackArrow /> {t('back')}
							</Link>
						</Typography>
					</Box>
					<Box className='user-info'>
						<Box className='user-img'>
							{pipDetails?.nomineeDetails ? (
								<>
									{pipDetails?.nomineeDetails?.imagePath ? (
										<Avatar className='avatar-default' src={pipDetails?.nomineeDetails.imagePath} />
									) : (
										<Avatar className={'avatar-default'}>
											{getUserName({
												firstName: pipDetails?.nomineeDetails?.firstName || '',
												lastName: pipDetails?.nomineeDetails?.lastName || '',
												fullName: pipDetails?.nomineeDetails?.fullName || '',
											})}
										</Avatar>
									)}
								</>
							) : (
								<></>
							)}
						</Box>

						<Box className='user-info-details'>
							<Typography variant='h4'>{`${pipDetails?.nomineeDetails?.firstName || ''} ${
								pipDetails?.nomineeDetails?.lastName || ''
							}`}</Typography>
						</Box>
					</Box>
				</Box>
				<Box className='pip-view-sub-head-right'>
					<OKRButton
						className='btn-link-type1 font-weight-bold'
						icon={<RequestOneOnOneIcon2 />}
						text={t('requestOnetoOne')}
					/>
					<OKRButton
						className='btn-link-type1 font-weight-bold'
						icon={<ExtendTimeframeIcon />}
						text={t('extendTimeframe')}
					/>
					<OKRButton className='btn-link-type1 font-weight-bold' icon={<ResolveIcon />} text={t('resolve')} />
					<PopperMenu
						className={'user-menu-btn'}
						anchorEl={anchorEl}
						handleClose={handleClose}
						includeKebabMenu={true}
						menuClicked={popperMenuClicked}
						setPopperMenuClicked={setPopperMenuClicked}
						btnId={`more-btn-c`}
						{...props}
						children={
							<>
								<ListItem id={`edit-user-`}>
									<ListItemAvatar>
										<EditIcon />
									</ListItemAvatar>
									<ListItemText primary={t('editLabel')} />
								</ListItem>
								<ListItem id={`delete-user-`}>
									<ListItemAvatar>
										<DeleteIcon />
									</ListItemAvatar>
									<ListItemText
										primary={t('delete')}
										onClick={(event: any) => handleDeletePip(event, pipDetails, pipFormType)}
									/>
								</ListItem>
							</>
						}
					></PopperMenu>
				</Box>
			</Box>
			<Box className='pip-view-content'>
				<Box className='pip-view-content-left'>
					<Box className='full-rectangular-card pip-view-details'>
						<Box className='pip-status'>
							{pipDetails?.performanceImprovementPlanStatusId === Enums.ONE ? (
								<Chip className='draft-chip' label={t('draft')} />
							) : pipDetails?.performanceImprovementPlanStatusId === Enums.TWO ? (
								<Chip className='lagging-chip' label={t('activeLabel')} />
							) : pipDetails?.performanceImprovementPlanStatusId === Enums.THREE ? (
								<Box className='timeframe-animation'>
									<AnimatedIcon
										className=''
										width='480'
										type='image/svg+xml'
										alt={t('globalSearchNoRecord')}
										imagePath={animatedTag}
									/>
									<Chip className='on-track-chip' label={t('Successfully cleared')} />
								</Box>
							) : pipDetails?.performanceImprovementPlanStatusId === Enums.FOUR ? (
								<Chip className='review-chip' label={t('Review・Behavioural')} />
							) : pipDetails?.performanceImprovementPlanStatusId === Enums.FIVE ? (
								<Chip className='review-chip' label={'Terminate'} />
							) : (
								<></>
							)}
						</Box>
						<Typography variant='h4'>{pipDetails?.title || ''}</Typography>
						<Box className='feedback-date-range pip-status'>
							<Tooltip title={t('createOnLabel')} arrow>
								<Typography variant='h6'>
									<CreatedDateIcon /> May 2, 2023
								</Typography>
							</Tooltip>
							<Tooltip title={t('timeFrameText') || t('timeFramePassed')} arrow classes={{ popper: 'tooltip-alert' }}>
								<Typography variant='h6' className='alert-field'>
									<span className='alert-icon'>
										<AlertInfoIcon />{' '}
									</span>

									<CalendarIcon />
									{pipDetails?.timeframeStartDate && pipDetails?.timeframeEndDate ? (
										`${getMonthDateYearTime(pipDetails?.timeframeStartDate)} - ${getMonthDateYearTime(
											pipDetails?.timeframeEndDate
										)}`
									) : (
										<></>
									)}
								</Typography>
							</Tooltip>
							<Tooltip title={t('Resolved On')} arrow>
								<Typography variant='h6'>
									<CompletedDateIcon />
									Dec 5, 2023
								</Typography>
							</Tooltip>
							<Tooltip
								classes={{ popper: 'timeframe-tooltip' }}
								title={
									<>
										{t('Timeframe extended on:')}
										<List>
											<ListItem>
												<span>20 Nov</span>
												<span>Nov 26, 2023 - May 30, 2024</span>
												<span>Plan changed</span>
											</ListItem>
											<ListItem>
												<span>9 Dec</span>
												<span>Nov 26, 2023 - Jun 28, 2024</span>
												<span>Extended</span>
											</ListItem>
										</List>
									</>
								}
								arrow
							>
								<Box className='timeframe-animation'>
									<AnimatedIcon
										className=''
										width='480'
										type='image/svg+xml'
										alt={t('globalSearchNoRecord')}
										imagePath={animatedTag}
									/>
									<Chip className='grey-chip' label={t('Timeframe Changed ')} />
								</Box>
							</Tooltip>
						</Box>

						<ReadMore text={pipDetails?.summary || ''} isHtmlContent={true} />
					</Box>
					<PipViewTabs pipDetails={pipDetails} />
				</Box>
				<Box className='pip-view-content-right'>
					<Box className='pip-reviewers-box full-rectangular-card'>
						<Typography variant='h6'>Reviewers</Typography>
						<Box className='pip-reviewers-list'>
							<Box className='review-initiator'>
								<Tooltip arrow title={'Navin Pratap Sengar'}>
									<Avatar className='avatar-default' src='' />
								</Tooltip>
							</Box>
							<Box className='review-others'>
								<UserAvatarGroup
									{...props}
									contributorClassName={'contributor-details-popover'}
									isButtonVisible={true}
									isOnHoverVisible={true}
									assignedUserDetails={[]}
									max={4}
								/>
							</Box>
						</Box>
					</Box>
					<LinkedFeedbackList {...props} />
					<AttachmentList {...props} />
				</Box>
			</Box>
		</Box>
	);
};
