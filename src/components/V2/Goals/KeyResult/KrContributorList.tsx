import React, { useState } from 'react';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import { OKRButton } from '../../../Common/OKRButton';
import { DeleteIcon, EditIcon } from '../../../../config/svg/CommonSvg';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import { getMonthDate } from '../../../../config/utils';
import { NumbersIcon, PercentageIcon } from '../../../../config/svg/MyGoalSvg';

export const KrContributorList: React.FC<any> = (props) => {
	const { t, keyData, keyAttribute, contributorDetails, objectiveEndDate, getCurrencyIcon } = props;
	const [expandContributor, setExpandContributor] = useState<any>(null);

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
										<Box className='active'>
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
														<Box>
															<Typography variant='h4'>{`${item?.firstName} ${item?.lastName}`}</Typography>
															<Typography variant='body2'>{item.designation}</Typography>
														</Box>
													</Box>
												</ListItem>
												<ListItem className='user-col2'></ListItem>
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
														<OKRButton disabled={true} icon={<EditIcon />} />
														<OKRButton disabled={true} icon={<DeleteIcon />} />
													</Box>
												</ListItem>
											</List>
										</Box>
									) : (
										<Box>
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
