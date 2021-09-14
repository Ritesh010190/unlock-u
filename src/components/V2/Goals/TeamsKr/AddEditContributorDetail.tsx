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
		handleBack,
		handleCancel,
		modalProps,
		handleCloseModal,
		onHandleSaveClick,
		durationCycleDetail,
		objectiveStartDate,
		objectiveEndDate,
		isIndividual,
	} = props;
	const [selectedContributorDetailsD, setSelectedContributorDetails] = useState<any>(selectedContributorDetails);
	const [krContributorDetailDashboard, setKRContributorDetailDashboard] = useState<any>(selectedContributorDetailsD);
	
	const onHandleSaveClicked = (e: any) => {
		onSaveContributorDetailClick(e, krContributorDetailDashboard)
	}
	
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
						durationCycleDetail={durationCycleDetail}
						objectiveStartDate={objectiveStartDate}
						objectiveEndDate={objectiveEndDate}
						krContributorDetailDashboard={krContributorDetailDashboard}
						setKRContributorDetailDashboard={setKRContributorDetailDashboard}
						selectedContributorDetails={selectedContributorDetailsD}
						onHandleCancelClick={onHandleCancelClick}
						onSaveContributorDetailClick={onSaveContributorDetailClick}
						getCurrencyIcon={getCurrencyIcon}
					/>
				}
				moreButton={false}
				handleDrawerClose={handleCancel}
				handleSaveClick={(event: any) => {
					onHandleSaveClicked(event);
				}}
				handleCancelClick={handleCancel}
				hideDefaultButton={false}
				isSaveButtonDisabled={false}
				saveButtonText={'Assign'}
				showBackButton={true}
				backButton={
					<Button
						className='backBtn'
						onClick={() => {
							handleBack(0);
						}}
					>
						{<KeyboardBackspaceIcon />}
						{t('back')}
					</Button>
				}
				drawerClassName={'okr-right-panel kr-sub-panel'}
				hideFooter={false}
			/>
		</Fragment>
	);
};
