import React from 'react';
import clone from 'clone';
import { Box, List, ListItem, ListItemAvatar, Tooltip, Typography } from '@material-ui/core';
import { OKRButton } from '../../../Common/OKRButton';
import { AddIconSvg } from '../../../../config/svg/CommonSvg';
import { Enums } from '../../../../config/enums';
import { getMonthDate } from '../../../../config/utils';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';

export const KrAddObjectiveDetail: React.FC<any> = (props) => {
	const { standAloneKRDetail, goalList, selectedGoalDetail, onHandleSelectGoal, onHandleCreateGoalWithKR } = props;
	const { okr } = standAloneKRDetail;
	const keyData = clone(okr);

	const filterGoal =
		goalList &&
		clone(goalList).filter(
			(goal: any) =>
				(goal.krStatusId !== Enums.KR_STATUS_DECLINED || goal.krStatusId !== Enums.KR_STATUS_PENDING) &&
				goal.assignmentTypeId !== 1
		);

	return (
		<Box className='okr-drawer-content'>
			<Box className='okr-drawer-content-inner'>
				<Typography variant='body1'>Pick an existing Objective to associate your Key Result with</Typography>
				<Box className='kr-add-objective-drawer kr-add-objective'>
					<List component='ul' className=''>
						{filterGoal &&
							filterGoal.length &&
							filterGoal.map((item: any) => {
								return (
									<ListItem
										className={
											selectedGoalDetail && selectedGoalDetail?.goalObjectiveId === item.goalObjectiveId ? 'active' : ''
										}
										onClick={(event: any) => onHandleSelectGoal(event, item)}
									>
										<Box className='kr-add-objective-left'>
											<Box className='obj-head-title'>
												<Tooltip title={item.objectiveName} arrow>
													<Typography variant='h4'>{item.objectiveName}</Typography>
												</Tooltip>
											</Box>
											<Box className='kr-short-info'>
												<OKRButton
													className='btn-grey-border'
													text={`${item.myGoalsDetails ? item.myGoalsDetails.length : ''} Key Result`}
												/>
												<Typography variant='body2'>
													{getMonthDate(item.dueDate)}, Cycle: {item.dueCycle}
												</Typography>
											</Box>
										</Box>
										<Box className='kr-add-objective-right'>
											<ListItemAvatar>
												<UserAvatarGroup
													contributorDetails={item.contributors}
													avatarClassName='contributor-people-img'
													isButtonVisible={false}
													isButtonDisable={true}
													avatarGroupClassName='contributor-user-avatar'
													loginUserAvatar={item}
													max={3}
												/>
											</ListItemAvatar>
										</Box>
									</ListItem>
								);
							})}
					</List>
					<Box className='create-new-object'>
						<OKRButton
							className='create-obj-btn'
							icon={<AddIconSvg />}
							text={'Create New Objective to associate with.'}
							title={'Align with Goal or Create new'}
							handleClick={(event: any) => onHandleCreateGoalWithKR(event, keyData)}
						/>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
