import React, { Fragment } from 'react';
import './style.scss';
import { OKRDrawer } from '../../Common/OKRDrawer';
import { GoalAttributeDetail } from './GoalAttributeDetail';

export const GoalAttributes: React.FC<any> = (props) => {
	const { open, handleDrawerClose, okrMasterData, t } = props;

	return (
		<Fragment>
			<OKRDrawer
				open={open}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={'Objective Attributes'}
				children={<GoalAttributeDetail okrMasterData={okrMasterData} t={t} />}
				moreButton={<></>}
				handleDrawerClose={handleDrawerClose}
				handleSaveClick={() => {}}
				handleCancelClick={() => {}}
				hideDefaultButton={false}
			/>
		</Fragment>
	);
};
