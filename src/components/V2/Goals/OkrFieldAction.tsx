import { Box } from '@material-ui/core';
import React, { useState } from 'react';
import { checkPermission } from '../../../config/rolePermission';
import { EditIcon } from '../../../config/svg/CommonSvg';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { removeLocalStorageItem } from '../../../services/StorageService';
import { editOkrs } from '../../Admin/AdminConstant';
import { OKRButton } from '../../Common/OKRButton';
import './style.scss';

export const OkrFieldActions: React.FC<any> = (props) => {
	const {
		handleListAction,
		okr,
		kr,
		type,
		showGoalAndKrAttribute,
		showEditLoader,
		isOnlyEdit,
		settingBtnclassName,
	} = props;
	const keyData = type === 2 ? kr : okr;
	const id = type === 1 ? okr.goalObjectiveId : keyData.goalKeyId;

	// commented for now as YW suggested to open Drawer Fast
	const [apiCallWip, setApiCallWip] = useState(false);
	const callAPIForOkr = (e: any) => {
		if (type === 1) {
			Promise.allSettled([props.getOkrDetail(okr.goalObjectiveId)]).then((response: any) => {
				if (response) {
					let getOKRDetail =
						Boolean(response) && response.length && response[0] && response[0].value
							? response[0].value.data.entity
							: '';
					if (getOKRDetail) {
						showGoalAndKrAttribute(e, getOKRDetail, {}, type);
					}
				}
			});
			setTimeout(() => {
				props.updateCalloutPanel && props.updateCalloutPanel('okrDrawer');
				setApiCallWip(false);
			}, 1500);
		} else if (type === 2) {
			Promise.allSettled([props.getOkrDetail(okr.goalObjectiveId), props.getKrDetail(keyData.goalKeyId)]).then(
				(response: any) => {
					if (response) {
						let getOKRDetail =
							Boolean(response) && response.length && response[0] && response[0].value
								? response[0].value.data.entity
								: '';
						let getKRDetail =
							Boolean(response) && response.length && response[1] && response[1].value
								? response[1].value.data.entity
								: '';
						if (getOKRDetail && getKRDetail) {
							showGoalAndKrAttribute(e, getOKRDetail, getKRDetail, type);
						}
					}
				}
			);

			setTimeout(() => {
				props.updateCalloutPanel && props.updateCalloutPanel('krDrawer');
				setApiCallWip(false);
			}, 1500);
		}
		//type === 3 =======> is for standalone
	};

	return (
		<>
			{checkPermission(props.getPermissionResult?.employeePermissions, editOkrs) ? (
				<Box className='okr-field-actions'>
					{isOnlyEdit === true && (
						<OKRButton
							className={`edit-btn ${keyData.edit ? 'edit-active' : ''} `}
							icon={<EditIcon />}
							title={'Edit'}
							handleClick={(e: any) => handleListAction(e, okr, kr, type)}
						/>
					)}
					{!isOnlyEdit && (
						<OKRButton
							className={`edit-btn ${keyData.edit ? 'edit-active' : ''} `}
							icon={<EditIcon />}
							title={'Edit'}
							handleClick={(e: any) => handleListAction(e, okr, kr, type)}
						/>
					)}
					{!isOnlyEdit && (
						<OKRButton
							className={settingBtnclassName ? settingBtnclassName : 'settings-btn'}
							icon={<SettingsIcon />}
							title={`${type === 1 ? 'Objective Attributes' : 'Key Result Attributes'}`}
							handleClick={(e: any) => {
								if (!apiCallWip) {
									props.updateCalloutPanel('');

									// Call API
									//setApiCallWip(true);
									//callAPIForOkr(e);
									showGoalAndKrAttribute(e, okr, kr, type);
									removeLocalStorageItem('showCallouts');
								}
							}}
						/>
					)}
					{!isOnlyEdit && showEditLoader && id === showEditLoader.id && showEditLoader.status === 'pending' && (
						<Box className='spinner'>
							<Box className='bounce1'></Box>
							<Box className='bounce2'></Box>
							<Box className='bounce3'></Box>
						</Box>
					)}
				</Box>
			) : (
				<></>
			)}
		</>
	);
};
