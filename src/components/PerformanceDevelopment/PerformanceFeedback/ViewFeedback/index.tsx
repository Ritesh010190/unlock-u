import React, { useState, useRef } from 'react';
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
	Tooltip,
	Typography,
} from '@material-ui/core';
import { BackArrow } from '../../../../config/svg/GlobalSvg';
import { OKRButton } from '../../../Common/OKRButton';
import { RequestOneOnOneIcon2 } from '../../../../config/svg/PersonalFeedbackSvg';
import { PopperMenu } from '../../../Admin/CommonComponent/PopperMenu';
import { CreatedDateIcon, DeleteIcon, EditIcon } from '../../../../config/svg/CommonSvg';
import { CalendarIcon, PipIcon } from '../../../../config/svg/CommonSvgIcon';
import { ReadMore } from '../../../Goals/Cfr/ReadMore';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';

import { FeedbackAttachmentList } from './FeedbackAttachmentList';
import { LinkedFeedbackList } from './LinkedFeedbackList';
import { FeedbackViewTabs } from './FeedbackViewTabs';

export const ViewFeedback = (props: any) => {
	const { t } = useTranslation();
	const ref = useRef<any>(null);
	const ref1 = useRef<any>(null);
	const [anchorEl, setAnchorEl] = useState(null);
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);
	const handleClose = () => {
		setAnchorEl(null);
	};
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
								DJ
							</Avatar>
						</Box>

						<Box className='user-info-details'>
							<Typography variant='h4'>Dennis James</Typography>
						</Box>
					</Box>
				</Box>
				<Box className='pip-view-sub-head-right'>
					<OKRButton
						className='btn-link-type1 font-weight-bold'
						icon={<RequestOneOnOneIcon2 />}
						text={t('requestOnetoOne')}
					/>
					<OKRButton className='btn-link-type1 font-weight-bold' icon={<RequestOneOnOneIcon2 />} text={t('resolve')} />
					<OKRButton className='btn-link-type1 font-weight-bold' icon={<PipIcon />} text={t('createPipButtonLabel')} />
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
							<Chip className='lagging-chip' label={'Active'} />
						</Box>
						<Typography variant='h4'>
							Cultivating a Positive Workplace Culture: A Behavioral Improvement Plan
						</Typography>
						<Box className='feedback-date-range'>
							<Tooltip title={t('createOnLabel')} arrow>
								<Typography variant='h6'>
									<CreatedDateIcon /> May 2, 2023
								</Typography>
							</Tooltip>
							<Tooltip title={t('timeFrameText')} arrow classes={{ popper: 'tooltip-alert' }}>
								<Typography variant='h6'>
									<CalendarIcon /> Aug 15, 2023 - Sept 25, 2023
								</Typography>
							</Tooltip>
						</Box>
						<ReadMore
							{...props}
							text={
								' is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.'
							}
							isHtmlContent={true}
						/>
					</Box>
					<div ref={ref}>
						<FeedbackViewTabs />
					</div>
				</Box>
				<Box className='pip-view-content-right'>
					<Box className='pip-reviewers-box full-rectangular-card'>
						<Typography variant='h6'>Reviewers</Typography>
						<Box className='pip-reviewers-list'>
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
					<div ref={ref1}>
						<FeedbackAttachmentList {...props} />
					</div>
				</Box>
			</Box>
		</Box>
	);
};
