import React, { Fragment, useEffect, useState } from 'react';
import './style.scss';
import { OKRDrawer } from '../../../Common/OKRDrawer';
import { KrDeclineAttributesDetail } from './KrDeclineAttributesDetail';

export const KrDeclineAttributes: React.FC<any> = (props) => {
	const { open, handleDeclineDrawerClose, loader, okr } = props;

	const [declineMessage, setDeclineMessage] = useState<any>(null);
	useEffect(() => {
		loader && setDeclineMessage(null);
	}, [loader]);

	return (
		<Fragment>
			<OKRDrawer
				open={open}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={'Share your reasons for declining'}
				children={
					<KrDeclineAttributesDetail {...props} declineMessage={declineMessage} setDeclineMessage={setDeclineMessage} />
				}
				handleDrawerClose={(event: any) => handleDeclineDrawerClose(event, 'close', okr, declineMessage)}
				handleSaveClick={(event: any) => handleDeclineDrawerClose(event, 'save', okr, declineMessage)}
				handleCancelClick={(event: any) => handleDeclineDrawerClose(event, 'close', okr, declineMessage)}
				hideDefaultButton={false}
				loader={loader}
				isSaveButtonDisabled={!declineMessage ? true : false}
			/>
		</Fragment>
	);
};
