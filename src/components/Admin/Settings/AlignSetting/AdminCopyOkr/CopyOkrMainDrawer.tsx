import React, { Fragment, useEffect, useState } from 'react';
import { OKRDrawer } from '../../../../Common/OKRDrawer';
import { openAdminCopyOkr } from '../../../../../action/adminDefaultOkr';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { CopyAdminOkr } from './CopyAdminOkr';
import { Box } from '@material-ui/core';
import { MainDrawer } from '../../../CommonComponent/MainDrawer';
import '../../../../../styles/pages/admin/settings/default-okr/copyDefaultOkrDrawer.scss';

export const CopyOkrMainDrawer: React.FC<any> = (props) => {
	const { open } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	useEffect(() => {}, []);

	const [mainTabSelected, setMainTabSelected] = useState<any>(0);
	const handleTabChange = (event: React.ChangeEvent<HTMLInputElement>, newValue: Number) => {
		event.preventDefault();
		setMainTabSelected(newValue);
	};
	const handleDrawerCloseClick = (event: any, type: any) => {
		dispatch(openAdminCopyOkr(false));
	};
	
	return (
		<Fragment>
			{/* <OKRDrawer
				open={open}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={'Default OKRs'}
				children={<CopyAdminOkr />}
				moreButton={<></>}
				handleDrawerClose={(event: any) => handleDrawerCloseClick(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerCloseClick(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerCloseClick(event, 'close')}
				hideDefaultButton={false}
				//loader={loader}
				isSaveButtonDisabled={false}
				isAnyDrawerOpened={props.isAnyDrawerOpened}
				appDrawerInfo={props.appDrawerInfo}
			/> */}
			<MainDrawer
				open={open}
				drawerClassName={'main-drawer-panel main-drawer-no-footer'}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={t('Default OKRs')}
				//loader={loader}
				children={
					<Box className='drawer-inner-content'>
						<CopyAdminOkr mainTabSelected={mainTabSelected} handleTabChange={handleTabChange} {...props} />
					</Box>
				}
				saveButtonText={t('saveBtn')}
				handleDrawerClose={(event: any) => handleDrawerCloseClick(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerCloseClick(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerCloseClick(event, 'close')}
				isFooterVisible={false}
			/>
		</Fragment>
	);
};
