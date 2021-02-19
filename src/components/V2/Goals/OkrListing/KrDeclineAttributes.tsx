import React, { Fragment } from 'react';
import './style.scss';
import { OKRDrawer } from '../../../Common/OKRDrawer';
import { KrDeclineAttributesDetail } from './KrDeclineAttributesDetail';

export const KrDeclineAttributes: React.FC<any> = (props) => {
	const { open, handleDeclineDrawerClose, loader, declineMessage } = props;

	return (
		<Fragment>
			<OKRDrawer
				open={open}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={'Share your reasons for declining'}
				children={<KrDeclineAttributesDetail {...props} />}
				handleDrawerClose={(event: any) => handleDeclineDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDeclineDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDeclineDrawerClose(event, 'close')}
				hideDefaultButton={false}
				loader={loader}
				isSaveButtonDisabled={!declineMessage ? true : false}
			/>
		</Fragment>
	);
};
