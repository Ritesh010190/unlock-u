import React, { Fragment } from 'react';
import './style.scss';
import { OKRDrawer } from '../../../Common/OKRDrawer';
import { KrAcceptAttributeDetail } from './KrAcceptAttributesDetail';

export const KrAcceptAttributes: React.FC<any> = (props) => {
	const { open, handleDrawerClose, okr, goalList } = props;

	return (
		<Fragment>
			<OKRDrawer
				open={open}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={'Accepting a Key Result'}
				children={<KrAcceptAttributeDetail okr={okr} goalList={goalList} />}
				moreButton={<></>}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'close')}
				hideDefaultButton={false}
			/>
		</Fragment>
	);
};
