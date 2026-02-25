import React, { Fragment } from 'react';
import { OKRDrawer } from '../../Common/OKRDrawer';
import { KrAddObjectiveDetail } from './KrAddObjectiveDetail';
//import './style.scss';

export const KrAddObjective: React.FC<any> = (props) => {
	const {
		open,
		standAloneKRDetail,
		handleDrawerObjClose,
		loader,
		selectedGoalDetail,
		setSelectedGoalDetail,
		onHandleSelectGoal,
		onHandleCreateGoalWithKR,
	} = props;
	const { okr } = standAloneKRDetail;

	return (
		<Fragment>
			<OKRDrawer
				open={open}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={'Add to Objective'}
				children={
					<KrAddObjectiveDetail
						{...props}
						selectedGoalDetail={selectedGoalDetail}
						setSelectedGoalDetail={setSelectedGoalDetail}
						onHandleSelectGoal={onHandleSelectGoal}
						onHandleCreateGoalWithKR={onHandleCreateGoalWithKR}
					/>
				}
				moreButton={<></>}
				handleDrawerClose={(event: any) => handleDrawerObjClose(event, 'close', okr)}
				handleSaveClick={(event: any) => handleDrawerObjClose(event, 'save', okr)}
				handleCancelClick={(event: any) => handleDrawerObjClose(event, 'close', okr)}
				hideDefaultButton={false}
				loader={loader}
				isSaveButtonDisabled={!selectedGoalDetail ? true : false}
				isAnyDrawerOpened={props.isAnyDrawerOpened}
				appDrawerInfo={props.appDrawerInfo}
			/>
		</Fragment>
	);
};
