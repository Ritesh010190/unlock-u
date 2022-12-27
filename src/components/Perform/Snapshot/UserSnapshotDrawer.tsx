import { Box } from '@material-ui/core';
import React, { useState, useEffect, Fragment } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { OKRDrawer } from '../../Common/OKRDrawer';
import { Snapshot } from './index';
import { useTranslation } from 'react-i18next';

export const UserSnapshotDrawer = (props: any) => {
	const { openSnapshot, selectedUser, performanceCycle, handleDrawerClose, isTeamAssessment } = props;
	const { t } = useTranslation();
	const [loader, setLoader] = useState(false);
	return (
		<OKRDrawer
			open={openSnapshot}
			transitionDuration={{ enter: 500, exit: 1000 }}
			headerTitle={t('Performance Snapshot')}
			loader={loader}
			children={
				<Box className='drawer-inner-content'>
					<Snapshot
						user={selectedUser}
						isTeamAssessment={isTeamAssessment}
						performanceCycleId={performanceCycle?.performanceCycleId}
						setLoader={setLoader}
						loader={loader}
					/>
				</Box>
			}
			hideDefaultButton={true}
			drawerClassName={'main-drawer-panel main-drawer-titlepanel drawer-no-footer'}
			handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
			handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
			handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
		/>
	);
};
