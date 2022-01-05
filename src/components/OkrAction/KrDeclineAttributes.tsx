import React, { Fragment, useEffect, useState } from 'react';
import './../V2/Goals/OkrListing/style.scss';
import { OKRDrawer } from '../Common/OKRDrawer';
import { KrDeclineAttributesDetail } from './KrDeclineAttributesDetail';
import clone from 'clone';
import { OneToOneModule } from '../Admin/AdminConstant';
import { checkPermission } from '../../config/rolePermission';

export const KrDeclineAttributes: React.FC<any> = (props) => {
	const { open, handleDeclineDrawerClose, okr, loader, kr, KRType } = props;
	const keyData = KRType === 'WithParent' ? clone(kr) : clone(okr);
	const [orphanKRData, setOrphanKRData] = useState<any>(keyData);
	const [declineMessage, setDeclineMessage] = useState<any>(null);
	const [sourceContributor, setSourceContributor] = useState<any>();
	const goalId = KRType === 'WithParent' ? okr.goalObjectiveId : keyData.goalKeyId;
	const goalType = KRType === 'WithParent' ? 'kr' : 'okr';

	useEffect(() => {
		const { contributors } = kr;
		if (contributors) {
			const sourceData = contributors && contributors.length > 0 && contributors.find((item: any) => item.isSource);
			setSourceContributor(sourceData);
		} else {
			const { contributors } = okr;
			const sourceData = contributors && contributors.length > 0 && contributors.find((item: any) => item.isSource);
			setSourceContributor(sourceData);
		}
	}, [okr, kr]);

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
					<KrDeclineAttributesDetail
						{...props}
						setOrphanKRData={setOrphanKRData}
						orphanKRData={orphanKRData}
						declineMessage={declineMessage}
						setDeclineMessage={setDeclineMessage}
					/>
				}
				handleDrawerClose={(event: any) => {
					event.preventDefault();
					event.stopPropagation();
					handleDeclineDrawerClose(
						event,
						'close',
						orphanKRData,
						declineMessage,
						okr,
						keyData,
						goalId,
						goalType,
						sourceContributor
					);
				}}
				handleSaveClick={(event: any) =>
					handleDeclineDrawerClose(
						event,
						'save',
						orphanKRData,
						declineMessage,
						okr,
						keyData,
						goalId,
						goalType,
						sourceContributor
					)
				}
				handleCancelClick={(event: any) => {
					event.preventDefault();
					event.stopPropagation();
					handleDeclineDrawerClose(
						event,
						'requestOneOnOne',
						orphanKRData,
						declineMessage,
						okr,
						kr,
						keyData.goalKeyId,
						'kr',
						sourceContributor
					);
				}}
				hideDefaultButton={false}
				cancelBtnText={'Request 1:1'}
				saveButtonText={'Decline'}
				cancelBtnClass={'request-btn'}
				cancelBtnIcon={''}
				loader={loader}
				isSaveButtonDisabled={!declineMessage ? true : false}
				isCancelButtonDisabled={
					checkPermission(props.getPermissionResult?.employeePermissions, OneToOneModule) ? false : true
				}
			/>
		</Fragment>
	);
};
