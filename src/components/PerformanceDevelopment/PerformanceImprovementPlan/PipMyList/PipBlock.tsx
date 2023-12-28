import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Avatar, Box, Chip, Link, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import '../../../../styles/pages/performance-development/pipList.scss';
import { AttachmentIcon, CalendarIcon } from '../../../../config/svg/CommonSvgIcon';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import { OKRButton } from '../../../Common/OKRButton';
import { AlertInfoIcon, CommentIcon } from '../../../../config/svg/CommonSvg';
import { getMonthDateYear, getUserName } from '../../../../config/utils';
import { PipSkeleton } from './PipSkeleton';

export const PipBlock = (props: any) => {
	const { performanceData, handlePIPItemClick, showLoadMore, loadMore } = props;
	const { t } = useTranslation();
	return (
		<Box className='pip-list-area'>
			<Box className='pip-card-panel-list'>
				{performanceData && performanceData?.length ? (
					performanceData?.map((item: any) => (
						<>
							<Box className='pip-card-panel' onClick={(event: any) => handlePIPItemClick(event, item)}>
								<Box className='pip-card-header'>
									<Box className='user-info'>
										<Box className='user-img'>
											<Avatar
												className='avatar-default'
												key={`user-icon-${item.employeeId}`}
												src={item.nomineeDetails.imagePath || ''}
											>
												{getUserName({
													firstName: item.nomineeDetails.firstName || '',
													lastName: item.nomineeDetails.lastName || '',
													fullName: item.nomineeDetails.fullName || '',
												})}
											</Avatar>
										</Box>
										<Box className='user-info-details'>
											<Typography variant='h4' className='font-weight-normal'>
												{item.nomineeDetails.fullName}
											</Typography>
										</Box>
									</Box>
									<Box className='pip-status'>
										<Chip className='draft-chip' label={t('draft')} />
										<Chip className='lagging-chip' label={t('activeLabel')} />
									</Box>
								</Box>
								<Box className='pip-card-content'>
									<Box className='pip-feedback-list'>
										<List disablePadding>
											<ListItem>
												<Typography variant='h4'>{item.title}</Typography>
												<Box className='feedback-date-range'>
													<Tooltip title={t('timeFramePassed')} arrow classes={{ popper: 'tooltip-alert' }}>
														<Typography variant='h6' className='alert-field'>
															<span className='alert-icon'>
																<AlertInfoIcon />
															</span>
															<CalendarIcon />
															{getMonthDateYear(item?.timeframeStartDate)} - {getMonthDateYear(item?.timeframeEndDate)}
														</Typography>
													</Tooltip>
												</Box>
											</ListItem>
										</List>
									</Box>
								</Box>
								<Box className='pip-card-footer'>
									<Typography variant='body2'>Reviewers</Typography>
									<Box className='pip-card-footer-content'>
										<Box className='pip-card-footer-left'>
											<Box className='pip-reviewers-list'>
												<Box className='review-initiator'>
													{item.reviewerDetails && item.reviewerDetails.length > 0 ? (
														<>
															{item.reviewerDetails[0]?.imagePath ? (
																<Avatar className='avatar-default' src={item.reviewerDetails[0].imagePath} />
															) : (
																<Avatar className={'avatar-default'}>
																	{getUserName({
																		firstName: item.reviewerDetails[0]?.firstName || '',
																		lastName: item.reviewerDetails[0]?.lastName || '',
																		fullName: item.reviewerDetails[0]?.fullName || '',
																	})}
																</Avatar>
															)}
														</>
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
														contributorDetails={item.reviewerDetails}
														isUserPlaceholder={true}
														subTitle={' '}
														helpText={' '}
														t={t}
														max={5}
														//isUserAvatarClick={type !== 'Add' && editableDetails ? true : false}
														//handleUserAvatarClick={handleUserAvatarClick}
														isDisabled={true}
														viewType='pipReviewers'
													/>
												</Box>
											</Box>
										</Box>
										<Box className='pip-card-footer-right'>
											<OKRButton icon={<CommentIcon />} text={'2'} />
											<OKRButton icon={<AttachmentIcon />} text={'1'} />
										</Box>
									</Box>
								</Box>
							</Box>
							<PipSkeleton />
						</>
					))
				) : (
					<></>
				)}
			</Box>
			{showLoadMore && (
				<Box className='load-more-box'>
					<OKRButton className='load-more-btn' text={t('loadMore')} handleClick={loadMore} />
				</Box>
			)}
		</Box>
	);
};
