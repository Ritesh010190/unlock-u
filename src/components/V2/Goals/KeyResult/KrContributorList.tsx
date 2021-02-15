import React, { useState } from 'react';
import { Box, List, ListItem, Popper, TextField, Typography } from '@material-ui/core';
import { OKRButton } from '../../../Common/OKRButton';
import { DeleteIcon, EditIcon } from '../../../../config/svg/CommonSvg';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import { getMonthDate } from '../../../../config/utils';
import { NumbersIcon, PercentageIcon } from '../../../../config/svg/MyGoalSvg';
import { OKRPopover } from '../../../Common/OKRPopover';

export const KrContributorList: React.FC<any> = (props) => {
	const { t, keyData, keyAttribute, contributorDetails, objectiveEndDate, getCurrencyIcon } = props;
	const [expandContributor, setExpandContributor] = useState<any>(null);
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [addAnchorEl, setAddAnchorEl] = useState<HTMLElement | null>(null);
	const [addOpen, setAddOpen] = useState<boolean>(false);

	const open = Boolean(anchorEl);
	const id = open ? 'transitions-popper' : undefined;

	const getMetricCurrencyIcon = (item: any) => {
		let component: React.ReactNode = <></>;
		if (item.currencyName) {
			component = (
				<>
					{getCurrencyIcon(item.currencyName)}
					{`${item.currentValue}/`}
					{getCurrencyIcon(item.currencyName)}
					{`${item.targetValue}`}
				</>
			);
		} else if (item.metricName) {
			if (item.metricName === 'Percentage') {
				component = (
					<>
						{item.currentValue}%{`/${item.targetValue}`}%
					</>
				);
			} else if (item.metricName === 'Numbers') {
				component = <>#{` ${item.currentValue}/${item.targetValue}`}</>;
			}
		}

		return component;
	};
	const expandCollapseHandleClick = (event: any, item: any) => {
		expandContributor ? setExpandContributor(null) : setExpandContributor(item);
	};
	const onHandleAddClick = (event: any) => {
		setAddAnchorEl(addAnchorEl ? null : event.currentTarget);
		setAddOpen(true);
	};

	return (
		<Box>
			{contributorDetails && contributorDetails.length ? (
				<Box className='kr-contributor-listing' onClick={() => {}}>
					<Box className='kr-contributor-list-head'>
						<List component='ul'>
							<ListItem className='user-col1'>
								<Typography variant='body2'>{t('nameLabel')}</Typography>
							</ListItem>
							<ListItem className='user-col2'>
								<Typography variant='body2'>{t('currentTarget')}</Typography>
							</ListItem>
							<ListItem className='user-col3'>
								<Typography variant='body2'>{t('commonDueDate')}</Typography>
							</ListItem>
							<ListItem className='user-col4'>
								<Typography variant='body2' className=''>
									{t('acceptance')}
								</Typography>
							</ListItem>
							<ListItem className='user-col5'>
								<Box className='btn-wrap'>Action</Box>
							</ListItem>
						</List>
					</Box>
					<Box className='kr-contributor-list-content'>
						{contributorDetails.length ? (
							contributorDetails.map((item: any) => (
								<Box
									key={item.employeeId}
									className='kr-contributor-list-row'
									onClick={(event: any) => expandCollapseHandleClick(event, item)}
								>
									{expandContributor && expandContributor.employeeId === item.employeeId ? (
										<OKRPopover
											popperClassName={'contributor-popup'}
											popperInnerClass={'contributor-popup-inner'}
											addButtonClassName='add-btn'
											isButtonVisible={false}
											anchorEl={setAddAnchorEl}
											open={addOpen}
											setOpen={setAddOpen}
											setAnchorEl={setAddAnchorEl}
											handlePopperClose={() => {}}
										>
											<Box className='kr-decline-section'>
												<Box className='kr-decline-head' display='flex'>
													<Box className='kr-contributor-people'>
														<UserAvatarGroup
															contributorDetails={[{ ...item }]}
															avatarClassName=''
															isButtonVisible={false}
															isButtonDisable={true}
															avatarGroupClassName='contributor-user-avatar'
														/>
														<Box className='contributor-people-info'>
															<Typography variant='h4'>{`${item?.firstName} ${item?.lastName}`}</Typography>
															<Typography variant='body2'>{item.designation}</Typography>
														</Box>
													</Box>
													<Box className='kr-decline-head-right'>
														<List component='ul'>
															<ListItem>
																<Typography variant='body1'>
																	{getMonthDate(item?.dueDate || objectiveEndDate)}
																</Typography>
															</ListItem>
															<ListItem>
																<Typography variant='body2' className='pending-text'>
																	{item?.krStatusName}
																</Typography>
															</ListItem>
															<ListItem className='edit-row'>
																<OKRButton disabled={true} icon={<EditIcon />} />
															</ListItem>
															<ListItem>
																<OKRButton disabled={true} icon={<DeleteIcon />} />
															</ListItem>
														</List>
													</Box>
												</Box>
												<Box className='kr-field-row'>
													<TextField
														className='kr-text-field kr-obj-text-field'
														value='Implement regular usage of OKRs by end of quarter to increase alignment ‍'
														multiline
														rows={2}
														label={t('objective')}
														InputProps={{ 'aria-label': t('keyResultTab'), disableUnderline: true }}
														disabled={true}
														fullWidth
													/>
												</Box>
												<Box className='kr-field-row'>
													<TextField
														className='kr-text-field'
														value='Introduce OKRs and train 100% of employees on benefits, rhythm, expectations and process'
														multiline
														rows={2}
														label={t('keyResultTab')}
														InputProps={{ 'aria-label': t('keyResultTab'), disableUnderline: true }}
														disabled={true}
														fullWidth
													/>
												</Box>
												<Box className='kr-field-row kr-metrics-fileds'>
													<Box display='flex'>
														<TextField value='20' className='current-value' label={'Current'} disabled={true} />
														<Box className='matrics-field-seprator' component='span'>
															{'/'}
														</Box>
														<TextField value='80' className='target-value' label={'Target'} disabled={true} />
													</Box>
												</Box>
											</Box>
										</OKRPopover>
									) : (
										<Box onClick={onHandleAddClick}>
											<List component='ul'>
												<ListItem className='user-col1'>
													<Box display='flex'>
														<UserAvatarGroup
															contributorDetails={[{ ...item }]}
															avatarClassName=''
															isButtonVisible={false}
															isButtonDisable={true}
															avatarGroupClassName='contributor-user-avatar'
														/>
														<Box className='contributor-user-info'>
															<Typography variant='h4'>{`${item?.firstName} ${item?.lastName}`}</Typography>
															<Typography variant='body2'>{item.designation}</Typography>
														</Box>
													</Box>
												</ListItem>
												<ListItem className='user-col2'>
													<Typography variant='body1'>{getMetricCurrencyIcon(item)}</Typography>
												</ListItem>
												<ListItem className='user-col3'>
													<Typography variant='body1'>{getMonthDate(item?.dueDate || objectiveEndDate)}</Typography>
												</ListItem>
												<ListItem className='user-col4'>
													<Typography variant='body2' className='pending-text'>
														{item?.krStatusName}
													</Typography>
												</ListItem>
												<ListItem className='user-col5'>
													<Box className='btn-wrap'>
														<OKRButton disabled={true} icon={<DeleteIcon />} />
													</Box>
												</ListItem>
											</List>
										</Box>
									)}
								</Box>
							))
						) : (
							<></>
						)}
					</Box>
				</Box>
			) : (
				<></>
			)}
		</Box>
	);
};
