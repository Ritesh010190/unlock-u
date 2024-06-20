import { Box } from '@material-ui/core';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { MainDrawer } from '../../Admin/CommonComponent/MainDrawer';
import { PeopleProgressLists } from './PeopleProgressLists';
import { useDispatch, useSelector } from 'react-redux';
import { getOtherTeamDetails } from '../../../action/myGoal';
import { Enums } from '../../../config/enums';

export const TeamProgressDrawer = (props: any) => {
	const { openPeopleProgress, handlePeopleProgressClose,cycleId, userDetail } = props;
	const { t } = useTranslation();
	const [loader, setLoader] = useState(false);
	const [pageIndex, setPageIndex] = useState(1);
	const [searchText, setSearchText] = useState<string>('');
	const dispatch = useDispatch();
	const [drOtherData, setDrOtherData] = useState<any>([]);
	useEffect(() => {
		getDrOtherDetails();
	}, []);
	const getDrOtherDetails = async () => {
		try {
			//setLoader(true);
			let requestParam: any = {
				cycleId: cycleId,
				employeeId: userDetail.employeeId,
				pageIndex: pageIndex,
				pageSize: 10,
				sortingType: 0,
				finder: searchText ? [searchText] : [],
				teamToFilter: [],
			};
			const response: any = await dispatch(getOtherTeamDetails(requestParam));
			if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
				setDrOtherData(response?.data?.entity);
				
				//setLoader(false);
			} else {
				//setLoader(false);
			}
		} catch (error) {}
	};
	return (
		<MainDrawer
			open={openPeopleProgress}
			transitionDuration={{ enter: 500, exit: 1000 }}
			headerTitle={t('teamsProgress')}
			loader={loader}
			children={
				<Box className='drawer-inner-content'>
					<PeopleProgressLists props drOtherData={drOtherData} setDrOtherData={setDrOtherData}/>
				</Box>
			}
			saveButtonText={t('applyLabel')}
			isFooterVisible={true}
			rightCloseBtn={true}
			drawerClassName={'main-drawer-panel other-teams-drawer-panel'}
			handleDrawerClose={(event: any) => handlePeopleProgressClose(event, 'close')}
			handleSaveClick={(event: any) => handlePeopleProgressClose(event, 'save')}
			handleCancelClick={(event: any) => handlePeopleProgressClose(event, 'cancel')}
		/>
	);
};
