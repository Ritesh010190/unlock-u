import React, { Fragment } from 'react';
import './style.scss';
import { OKRDrawer } from '../../../Common/OKRDrawer';
import { KrAcceptAttributeDetail } from './KrAcceptAttributesDetail';

export const GoalAttributes: React.FC<any> = (props) => {
	const { open, handleDrawerClose, isGoalAttributeUpdated } = props;

	return (
		<Fragment>
			<OKRDrawer
				open={open}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={'Objective Attributes'}
				children={<KrAcceptAttributeDetail />}
				moreButton={<></>}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'close')}
				hideDefaultButton={false}
				isSaveButtonDisabled={isGoalAttributeUpdated()}
			/>
		</Fragment>
	);
};
