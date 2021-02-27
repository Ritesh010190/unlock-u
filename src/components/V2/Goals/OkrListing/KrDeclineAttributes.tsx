import React, { Fragment, useEffect, useState } from 'react';
import './style.scss';
import { OKRDrawer } from '../../../Common/OKRDrawer';
import { KrDeclineAttributesDetail } from './KrDeclineAttributesDetail';
import clone from 'clone';

export const KrDeclineAttributes: React.FC<any> = (props) => {
	const { open, handleDeclineDrawerClose, okr, loader, kr, KRType } = props;
	const keyData = KRType === 'WithParent' ? clone(kr) : clone(okr);
	const [orphanKRData, setOrphanKRData] = useState<any>(keyData);
	const [declineMessage, setDeclineMessage] = useState<any>(null);

	useEffect(() => {
		const objectiveData = clone(okr);
		const myObj =
			KRType === 'WithParent'
				? { objectiveName: objectiveData?.objectiveName || '', goalObjectiveId: objectiveData?.goalObjectiveId }
				: {};
		setOrphanKRData({ ...keyData, ...myObj });
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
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
				handleDrawerClose={(event: any) => handleDeclineDrawerClose(event, 'close', orphanKRData, declineMessage)}
				handleSaveClick={(event: any) => handleDeclineDrawerClose(event, 'save', orphanKRData, declineMessage)}
				handleCancelClick={(event: any) => handleDeclineDrawerClose(event, 'close', orphanKRData, declineMessage)}
				hideDefaultButton={false}
				loader={loader}
				isSaveButtonDisabled={!declineMessage ? true : false}
			/>
		</Fragment>
	);
};
