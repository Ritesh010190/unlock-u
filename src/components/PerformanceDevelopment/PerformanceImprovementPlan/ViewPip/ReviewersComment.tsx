import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Avatar, Box, ListItem, ListItemAvatar, ListItemText, Tooltip, Typography } from '@material-ui/core';
import '../../../../styles/pages/performance-development/pip-view-mode.scss';
import NofoundImg from '../../../../images/no-found-conversation.svg';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import { ReviewerCommentForm } from './ReviewerCommentForm';
import { PopperMenu } from '../../../Admin/CommonComponent/PopperMenu';
import { DeleteIcon, EditIcon } from '../../../../config/svg/CommonSvg';
import { AnimatedIcon } from '../../../Common/AnimatedIcon';
import { getUserName } from '../../../../config/utils';

export const ReviewersComment = (props: any) => {
	const { reviewDateDetails, userDetails } = props;
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = useState(null);
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);
	const [creatorDetailsVal, setCreatorDetailsVal] = useState<any>(null);
	const [reviewerDetailsVal, setReviewerDetailsVal] = useState<any>([]);

	useEffect(() => {
		if (reviewDateDetails?.reviewersResponses && reviewDateDetails?.reviewersResponses?.length) {
			let reviewersResponses = [...reviewDateDetails?.reviewersResponses];
			const creatorDetails = reviewDateDetails?.reviewersResponses[0];
			reviewersResponses.shift();
			setCreatorDetailsVal(creatorDetails);
			setReviewerDetailsVal(reviewersResponses);
		}
	}, [reviewDateDetails]);
	const handleClose = () => {
		setAnchorEl(null);
	};

	return (
		<Box className='full-rectangular-card reviewers-comment'>
			<Box className='reviewer-info '>
				<Typography variant='h6'>Reviewers in this review</Typography>
				<Box className='pip-reviewers-list'>
					<Box className='review-initiator'>
						{/* <Tooltip arrow title={'Navin Pratap Sengar'}>
							<Avatar className='avatar-default' src='' />
						</Tooltip> */}
						{creatorDetailsVal ? (
							<Tooltip arrow title={`${creatorDetailsVal?.firstName || ''} ${creatorDetailsVal?.lastName || ''}`}>
								{creatorDetailsVal?.imagePath ? (
									<Avatar className='avatar-default' src={creatorDetailsVal.imagePath} />
								) : (
									<Avatar className={'avatar-default'}>
										{getUserName({
											firstName: creatorDetailsVal?.firstName || '',
											lastName: creatorDetailsVal?.lastName || '',
											fullName: creatorDetailsVal?.fullName || '',
										})}
									</Avatar>
								)}
							</Tooltip>
						) : (
							<></>
						)}
					</Box>
					<Box className='review-others'>
						<UserAvatarGroup
							{...props}
							contributorClassName={'contributor-details-popover'}
							isButtonVisible={false}
							handleAddUserClick={() => {}}
							contributorDetailsType={true}
							isOnHoverVisible={true}
							contributorDetails={
								creatorDetailsVal && reviewerDetailsVal && reviewerDetailsVal?.length
									? [creatorDetailsVal, ...reviewerDetailsVal]
									: reviewerDetailsVal && reviewerDetailsVal?.length
									? [...reviewerDetailsVal]
									: []
							}
							isUserPlaceholder={true}
							subTitle={' '}
							helpText={' '}
							max={5}
							//isUserAvatarClick={type !== 'Add' && editableDetails ? true : false}
							//handleUserAvatarClick={handleUserAvatarClick}
							isDisabled={true}
							viewType='pipReviewers'
						/>
					</Box>
				</Box>
			</Box>
			<Box className='reviewers-post-comment'>
				<Box className='reviewers-comment-top'>
					<Box className='user-info'>
						<Box className='user-img'>
							{/* <Avatar className='avatar-default'>DF</Avatar> */}
							{userDetails ? (
								<Tooltip arrow title={`${userDetails?.firstName || ''} ${userDetails?.lastName || ''}`}>
									{userDetails?.imagePath ? (
										<Avatar className='avatar-default' src={userDetails.imagePath} />
									) : (
										<Avatar className={'avatar-default'}>
											{getUserName({
												firstName: userDetails?.firstName || '',
												lastName: userDetails?.lastName || '',
												fullName: userDetails?.fullName || '',
											})}
										</Avatar>
									)}
								</Tooltip>
							) : (
								<></>
							)}
						</Box>
					</Box>
					<ReviewerCommentForm {...props} />
				</Box>
				<Box className='reviewers-post-comment-list'>
					{reviewDateDetails?.commentCount ? (
						<Typography variant='h6' className='cmt-count'>
							{`${reviewDateDetails?.commentCount} Comments`}
						</Typography>
					) : (
						<></>
					)}
					{reviewDateDetails?.commentResponses?.results && reviewDateDetails?.commentResponses?.results?.length ? (
						reviewDateDetails?.commentResponses?.results?.map((comment: any, commentIndex: number) => (
							<Box className='reviewers-post-comment-row'>
								<Box className='user-info'>
									<Box className='user-img'>
										<Avatar className='avatar-default'>DF</Avatar>
									</Box>
								</Box>
								<Box className='reviewers-post-box'>
									<Box className='post-content-head'>
										<Box className='post-content-head-left'>
											<Typography>User Name</Typography>
											<Typography variant='h6' className='font-weight-normal'>
												Yesterday 13:52
											</Typography>
										</Box>
										<Box className='post-content-head-right'>
											<PopperMenu
												className={'user-menu-btn'}
												anchorEl={anchorEl}
												handleClose={handleClose}
												includeKebabMenu={true}
												menuClicked={popperMenuClicked}
												setPopperMenuClicked={setPopperMenuClicked}
												{...props}
												children={
													<>
														<ListItem>
															<ListItemAvatar>
																<EditIcon />
															</ListItemAvatar>
															<ListItemText primary={t('editLabel')} />
														</ListItem>

														<ListItem>
															<ListItemAvatar>
																<DeleteIcon />
															</ListItemAvatar>
															<ListItemText primary={t('delete')} />
														</ListItem>
													</>
												}
											/>
										</Box>
									</Box>
									<Box className='post-content long-text'>
										Everyone faces challenges, and we're here to support you. If you're encountering obstacles, please
										don't hesitate to reach out to your team or utilize available resources for guidance and training.
									</Box>
								</Box>
							</Box>
						))
					) : (
						<></>
					)}
					{/* <Box className='reviewers-post-comment-row'>
						<Box className='user-info'>
							<Box className='user-img'>
								<Avatar className='avatar-default'>DF</Avatar>
							</Box>
						</Box>
						<Box className='reviewers-post-box'>
							<Box className='post-content-head'>
								<Box className='post-content-head-left'>
									<Typography>User Name</Typography>
									<Typography variant='h6' className='font-weight-normal'>
										Yesterday 13:52
									</Typography>
								</Box>
								<Box className='post-content-head-right'>
									<PopperMenu
										className={'user-menu-btn'}
										anchorEl={anchorEl}
										handleClose={handleClose}
										includeKebabMenu={true}
										menuClicked={popperMenuClicked}
										setPopperMenuClicked={setPopperMenuClicked}
										{...props}
										children={
											<>
												<ListItem>
													<ListItemAvatar>
														<EditIcon />
													</ListItemAvatar>
													<ListItemText primary={t('editLabel')} />
												</ListItem>

												<ListItem>
													<ListItemAvatar>
														<DeleteIcon />
													</ListItemAvatar>
													<ListItemText primary={t('delete')} />
												</ListItem>
											</>
										}
									/>
								</Box>
							</Box>
							<Box className='post-content long-text'>
								Everyone faces challenges, and we're here to support you. If you're encountering obstacles, please don't
								hesitate to reach out to your team or utilize available resources for guidance and training.
							</Box>
						</Box>
					</Box> */}
				</Box>
				{/* No Record content */}
				{!reviewDateDetails?.commentCount && !reviewDateDetails?.commentResponses?.results?.length ? (
					<Box className='user-no-record'>
						<Typography variant='h2'>No comments yet. Be the first one to initiate</Typography>
						<Typography variant='h4' className='font-weight-normal'>
							Be the first one to add a comment and share your ideas to make the review successful.
						</Typography>
						<AnimatedIcon
							className=''
							width='230'
							type='image/svg+xml'
							alt={t('globalSearchNoRecord')}
							imagePath={NofoundImg}
						/>
					</Box>
				) : (
					<></>
				)}
			</Box>
		</Box>
	);
};
