import React from 'react';
import clone from 'clone';
import { NativeTooltip as Tooltip } from '../utils/NativeMui';
import { OKRButton } from '../common/GoalsButton';
import { AddIconSvg } from '../../../config/svg/CommonSvg';
import { Enums } from '../../../config/enums';
import { getMonthDate } from '../../../config/utils';
import { UserAvatarGroup } from '../common/GoalsUserAvatarGroup';

export const KrAddObjectiveDetail: React.FC<any> = (props) => {
	const { t, standAloneKRDetail, goalList, selectedGoalDetail, onHandleSelectGoal, onHandleCreateGoalWithKR } = props;
	const { okr } = standAloneKRDetail;
	const keyData = clone(okr);

	const filterGoal = goalList && clone(goalList).filter((goal: any) => goal.assignmentTypeId !== 1);

	return (
		<div className='okr-drawer-content'>
			<div className='okr-drawer-content-inner'>
				<p>Pick an existing Objective to associate your Key Result with</p>
				<div className='kr-add-objective-drawer kr-add-objective'>
					<ul>
						{filterGoal &&
							filterGoal.length &&
							filterGoal.map((item: any) => {
								return (
									<li
										className={
											selectedGoalDetail && selectedGoalDetail?.goalObjectiveId === item.goalObjectiveId ? 'active' : ''
										}
										onClick={(event: any) => onHandleSelectGoal(event, item)}
									>
										<div className='kr-add-objective-left'>
											<div className='obj-head-title'>
												<Tooltip title={item.objectiveName} arrow>
													<h4>{item.objectiveName}</h4>
												</Tooltip>
											</div>
											<div className='kr-short-info'>
												<OKRButton
													className='btn-grey-border'
													text={`${item.myGoalsDetails ? item.myGoalsDetails.length : ''} Key Result`}
												/>
												<span>
													{getMonthDate(item.dueDate)}, Cycle: {item.dueCycle}
												</span>
											</div>
										</div>
										<div className='kr-add-objective-right'>
											<div className='MuiListItemAvatar-root'>
												<UserAvatarGroup
													contributorDetails={item.contributors}
													avatarClassName='contributor-people-img'
													isButtonVisible={false}
													isButtonDisable={true}
													avatarGroupClassName='contributor-user-avatar'
													loginUserAvatar={item}
													max={3}
												/>
											</div>
										</div>
									</li>
								);
							})}
					</ul>
					<div className='create-new-object'>
						<OKRButton
							className='create-obj-btn'
							icon={<AddIconSvg />}
							text={t('createNewObjAssociateWith')}
							title={t('alignWithGoal')}
							handleClick={(event: any) => onHandleCreateGoalWithKR(event, keyData)}
						/>
					</div>
				</div>
			</div>
		</div>
	);
};
