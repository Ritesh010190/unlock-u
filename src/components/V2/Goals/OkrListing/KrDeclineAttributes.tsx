import React, { Fragment } from 'react';
import './style.scss';
import { OKRDrawer } from '../../../Common/OKRDrawer';
import { KrDeclineAttributesDetail } from './KrDeclineAttributesDetail';

export const KrDeclineAttributes: React.FC<any> = (props) => {
	const { open, handleDrawerClose } = props;

	return (
		<Fragment>
			<OKRDrawer
				open={open}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={'Share your reasons for declining'}
				children={<KrDeclineAttributesDetail />}
				moreButton={<></>}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'close')}
				hideDefaultButton={false}
			/>
		</Fragment>
	);
};
