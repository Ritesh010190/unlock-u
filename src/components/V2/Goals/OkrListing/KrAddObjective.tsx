import React, { Fragment } from 'react';
import './style.scss';
import { OKRDrawer } from '../../../Common/OKRDrawer';
import { KrAddObjectiveDetail } from './KrAddObjectiveDetail';

export const KrAddObjective: React.FC<any> = (props) => {
	const { opend, handleDrawerObjClose } = props;

	return (
		<Fragment>
			<OKRDrawer
				open={opend}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={'Add to Objective'}
				children={<KrAddObjectiveDetail />}
				moreButton={<></>}
				handleDrawerClose={(event: any) => handleDrawerObjClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerObjClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerObjClose(event, 'close')}
				hideDefaultButton={false}
			/>
		</Fragment>
	);
};
