import React, { useState } from 'react';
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

export const ViewPip = (props: any) => {
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = useState(null);
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);
	const [select1on1Tab, setSelect1on1Tab] = useState<any>(Enums.ONE);
	const handleClose = () => {
		setAnchorEl(null);
	};
	const handleTabChange = (event: any, newValue: number) => {
		setSelect1on1Tab(newValue);
	};
	function a11yProps(index: number) {
		return {
			id: `user-tab-${index}`,
			'aria-controls': `user-tab-tabpanel-${index}`,
		};
	}
	return (
		<Box className='pip-view-mode'>
			<Box className='pip-view-sub-head'>
				<Box className='pip-view-sub-head-left'>
					<Box className='back-to-main'>
						<Typography variant='body2' onClick={() => props.backClicked(false)}>
							<Link id='back-btn'>
								<BackArrow /> {t('back')}
							</Link>
						</Typography>
					</Box>
					<Box className='user-info'>
						<Box className='user-img'>
							<Avatar className='avatar-default' key={`user-icon-`} src={''}>
								SD
							</Avatar>
						</Box>

						<Box className='user-info-details'>
							<Typography variant='h4'>Ralph Stanley</Typography>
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
									<ListItemText primary={t('delete')} />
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
							<Chip className='lagging-chip' label={t('activeLabel')} />
							<Chip className='on-track-chip' label={t('Successfully cleared')} />
							<Chip className='review-chip' label={t('Review・Behavioural')} />
						</Box>
						<Typography variant='h4'>
							Cultivating a Positive Workplace Culture: A Behavioral Improvement Plan
						</Typography>
						<Box className='feedback-date-range pip-status'>
							<Tooltip title={t('createOnLabel')} arrow>
								<Typography variant='h6'>
									<CreatedDateIcon /> May 2, 2023
								</Typography>
							</Tooltip>
							<Tooltip title={t('timeframeLabel')} arrow>
								<Typography variant='h6'>
									<CalendarIcon />
									Aug 15, 2023 - Dec 31, 2023
								</Typography>
							</Tooltip>
							<Tooltip title={t('Resolved On')} arrow>
								<Typography variant='h6'>
									<CompletedDateIcon />
									Dec 5, 2023
								</Typography>
							</Tooltip>
							<Chip className='grey-chip' label={t('Timeframe Changed')} />
						</Box>

						<ReadMore
							{...props}
							text={
								' is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.'
							}
							isHtmlContent={true}
						/>
					</Box>
					<PipViewTabs {...props} />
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
