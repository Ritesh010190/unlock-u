import React, { Fragment, useState } from 'react';
import moment from 'moment';
import { OKRDrawer } from '../../../Common/OKRDrawer';
import { TeamsKr } from '../TeamsKr';

interface GoalAttributeModalProps {
	open: boolean;
	type: String;
	message: String;
	module: String;
	date: any;
	isCancel?: any;
}

export const ContributorAssignmentDrawer: React.FC<any> = (props) => {
	const {
		open,
		t,
		
	} = props;
	
	const handleDrawerClose = (event: any, action: string) => {

	}

	return (
		<Fragment>
			<OKRDrawer
				open={false}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={'Objective Attributes'}
				children={
					<TeamsKr
						{...props}
						selectedValues={props.selectedValues}
						setSelectedValues={props.setSelectedValues}
						treeNodesData={props.treeNodesData}
						searchNode={props.searchNode}
						setTreeNodesData={props.setTreeNodesData}
						open={true}
						setOpen={props.setShowTeamsOkr}
						teamsLoading={props.teamsLoading}
						setDataUpdated={props.setDataUpdated}
						setIsSaveDisabled={props.setIsSaveDisabled}
						totalCount={props.totalCount}
						t={t}
						selectedContributorDetails={props.selectedContributorDetails}
						keyAttribute={props.keyAttribute}
						okrMasterData={props.okrMasterData}
						onSaveTeamContributorsDetailClick={props.onSaveTeamContributorsDetailClick}
						getCurrencyIcon={props.getCurrencyIcon}
						selectedMetricDetail={props.selectedMetricDetail}
						keyData={props.keyData}
						completeOrgData={props.completeOrgData}
						disabledNodes={props.disabledNodes}
						deleteContributor={props.deleteContributorFromKR}
						contributorDetails={props.contributorDetails}
					/>
				}
				moreButton={false}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'close')}
				hideDefaultButton={true}
				isSaveButtonDisabled={false}

			/>
		</Fragment>
	);
};
