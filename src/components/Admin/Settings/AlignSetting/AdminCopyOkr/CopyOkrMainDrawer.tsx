import React, { Fragment, useEffect, useState } from 'react';
import { OKRDrawer } from '../../../../Common/OKRDrawer';
import { openAdminCopyOkr } from '../../../../../action/adminDefaultOkr';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { CopyAdminOkr } from './CopyAdminOkr';

export const CopyOkrMainDrawer: React.FC<any> = (props) => {
	const {open } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	useEffect(() => {
		
	}, []);

	const handleDrawerCloseClick = (event: any, type: any) => {
		dispatch(openAdminCopyOkr(false));
	};
 
 
	return (
		<Fragment>
			<OKRDrawer
				open={open}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={'Default OKRs'}
				children={
					<CopyAdminOkr />
				}
				moreButton={<></>}
				handleDrawerClose={(event: any) => handleDrawerCloseClick(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerCloseClick(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerCloseClick(event, 'close')}
				hideDefaultButton={false}
				//loader={loader}
				isSaveButtonDisabled={false}
				isAnyDrawerOpened={props.isAnyDrawerOpened}
				appDrawerInfo={props.appDrawerInfo}
			/>
		</Fragment>
	);
};
