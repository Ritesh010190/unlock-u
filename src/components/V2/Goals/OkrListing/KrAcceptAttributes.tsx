import React, { Fragment, useEffect, useState } from 'react';
import clone from 'clone';
import { OKRDrawer } from '../../../Common/OKRDrawer';
import { KrAcceptAttributeDetail } from './KrAcceptAttributesDetail';
import './style.scss';

export const KrAcceptAttributes: React.FC<any> = (props) => {
	const { open, handleDrawerClose, okr, loader, isAcceptKRFormUpdated, setIsAcceptKRFormUpdated, kr, KRType } = props;
	const keyData = KRType === 'WithParent' ? clone(kr) : clone(okr);
	const [orphanKRData, setOrphanKRData] = useState<any>(keyData);
	const [krAttrDateError, setKRAttrDateError] = useState<any>({
		error: '',
		helperText: '',
	});
	useEffect(() => {
		const objectiveData = clone(okr);
		const myObj =
			KRType === 'WithParent'
				? { objectiveName: objectiveData?.objectiveName || '', goalObjectiveId: objectiveData?.goalObjectiveId }
				: {};
		setOrphanKRData({ ...keyData, ...myObj });
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return (
		<Fragment>
			<OKRDrawer
				open={open}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={'Accepting a Key Result'}
				children={
					<KrAcceptAttributeDetail
						{...props}
						orphanKRData={orphanKRData}
						setOrphanKRData={setOrphanKRData}
						krAttrDateError={krAttrDateError}
						setKRAttrDateError={setKRAttrDateError}
						setIsAcceptKRFormUpdated={setIsAcceptKRFormUpdated}
					/>
				}
				moreButton={<></>}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close', orphanKRData)}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save', orphanKRData)}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'close', orphanKRData)}
				hideDefaultButton={false}
				loader={loader}
				isSaveButtonDisabled={!isAcceptKRFormUpdated ? true : false}
			/>
		</Fragment>
	);
};
