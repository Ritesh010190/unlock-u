import { Box } from '@material-ui/core';
import React from 'react';
import { EditIcon } from '../../../config/svg/CommonSvg';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { removeLocalStorageItem } from '../../../services/StorageService';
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
	// const isAddToObjVisible = Boolean(okr.krStatusId === Enums.KR_STATUS_ACCEPTED);
	const keyData = type === 2 ? kr : okr;
	const id = type === 1 ? okr.goalObjectiveId : keyData.goalKeyId;
	return (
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
						props.updateCalloutPanel('');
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
							}, 500);
						} else {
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
							}, 500);
						}

						removeLocalStorageItem('showCallouts');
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

			{/* Not in Scope */}
			{/* {isAddToObjVisible ? (
				<OKRButton
					className='add-objective-btn'
					icon={<AddObjectivesIcon />}
					title={'Add to Objective'}
					handleClick={(e: any) => props.showAddToObjective(e, okr, kr, type)}
				/>
			) : (
				<></>
			)} */}
		</Box>
	);
};
