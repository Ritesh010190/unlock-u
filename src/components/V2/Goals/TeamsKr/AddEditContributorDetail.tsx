import React, { useState, useEffect, Fragment } from 'react';
import { Box, FormLabel, TextField, ButtonGroup, Button } from '@material-ui/core';
import { OKRButton } from '../../../Common/OKRButton';
import { Enums } from '../../../../config/enums';
import '../style.scss';
import KeyboardBackspaceIcon from '@material-ui/icons/KeyboardBackspace';
import { OKRDrawer } from '../../../Common/OKRDrawer';
import AlertDialog from '../../../Common/Dialog';
import { AddContributorDetail } from '../KeyResult/AddContributorDetail';

export const AddEditContributorDetail: React.FC<any> = (props) => {
	const {
		keyData,
		onHandleCancelClick,
		onSaveContributorDetailClick,
		selectedContributorDetails,
		getCurrencyIcon,
		okrMasterData,
		keyAttribute,
		objectiveDetail,
		t,
		type,
		setKRContributorDetailDashboard,
		krContributorDetailDashboard,
		handleBack,
		handleCancel,
		modalProps,
		handleCloseModal,
		onHandleSaveClick,
		durationCycleDetail,
		objectiveStartDate,
		objectiveEndDate,
	} = props;

	return (
		<Fragment>
			<OKRDrawer
				open={true}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={t('letsAssignContributor')}
				children={
					<AddContributorDetail
							{...props}
							t={props.t}
							type={2}
							keyData={keyData}
							keyAttribute={keyAttribute}
							durationCycleDetail={durationCycleDetail}
							objectiveStartDate={objectiveStartDate}
							objectiveEndDate={objectiveEndDate}
							selectedContributorDetails={selectedContributorDetails}
							onHandleCancelClick={onHandleCancelClick}
							onSaveContributorDetailClick={onSaveContributorDetailClick}
							getCurrencyIcon={getCurrencyIcon}
							showBackButton = {true}
							handleBack={handleBack}
					/>
				}
				moreButton={false}
				handleDrawerClose={handleCancel}
				handleSaveClick={onHandleSaveClick}
				handleCancelClick={handleCancel}
				hideDefaultButton={true}
				isSaveButtonDisabled={false}
				saveButtonText={'Assign'}
				showBackButton={false}
				drawerClassName={'okr-right-panel kr-sub-panel'}
				hideFooter={true}
			/>
		</Fragment>
	);
};
