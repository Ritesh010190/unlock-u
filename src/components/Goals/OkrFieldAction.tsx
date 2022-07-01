import { Box } from '@material-ui/core';
import React, { useEffect, useState } from 'react';
import { Enums } from '../../config/enums';
import { checkPermission } from '../../config/rolePermission';
import { EditIcon, NotesIcon, TasksIcon } from '../../config/svg/CommonSvg';
import { SettingsIcon } from '../../config/svg/MyGoalSvg';
import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from '../../services/StorageService';
import { editOkrs } from '../Admin/AdminConstant';
import { OKRButton } from '../Common/OKRButton';
import { OKRDrawer } from '../Common/OKRDrawer';
import './style.scss';

export const OkrFieldActions: React.FC<any> = (props) => {
	const {
		t,
		handleListAction,
		okr,
		kr,
		type,
		showGoalAndKrAttribute,
		showEditLoader,
		isOnlyEdit,
		settingBtnclassName,
		peopleViewActions,
		handleCfrOpen,
		getCycleDetails,
	} = props;
	const keyData = type === 2 ? kr : okr;
	const id = type === 1 ? okr.goalObjectiveId : keyData.goalKeyId;

	// commented for now as YW suggested to open Drawer Fast
	const [apiCallWip, setApiCallWip] = useState(false);
	const userDetail: any = JSON.parse(getLocalStorageItem('userDetail') || '{}');
	const [organizationCycle, setOrganizationCycle] = useState([]);
	const [currentCycleId, setCurrentCycleId] = useState(0);
	const [modalProps, setModalProps] = useState({ open: false, message: '' });
	const selectedCycleId = parseInt(localStorage.getItem('cycleId') || '');
	const [readOnlyCfr, setReadOnlyCfr] = useState<boolean>(false);

	useEffect(() => {
		if (userDetail) {
			if (!getLocalStorageItem('cycleDetail')) {
				getCycleDetails &&
					getCycleDetails(`organisationId=${userDetail.organisationId}`).then((resp: any) => {
						if (resp.status === 200) {
							try {
								if (resp.data.entity && resp.data.entity.cycleStart === 'Active') {
									setLocalStorageItem('cycleDetail', JSON.stringify(resp.data.entity));
									setOrganizationCycle(resp.data.entity);
								} else if (resp.data.entity && resp.data.entity.cycleStart === 'InActive') {
									showErrorPopup();
								}
							} catch (err) {}
						}
					});
			} else {
				const cycleList = JSON.parse(getLocalStorageItem('cycleDetail') || '{}');
				setOrganizationCycle(cycleList);
				if (cycleList) {
					const cycleDetails = cycleList.cycleDetails.find((item: any) => item.isCurrentYear);
					if (cycleDetails) {
						const currentDetail = cycleDetails.quarterDetails.find((item: any) => item.isCurrentQuarter);
						const { organisationCycleId } = currentDetail;
						setCurrentCycleId(organisationCycleId);
					}
				}
			}
		}
	}, []);

	useEffect(() => {
		if (currentCycleId === selectedCycleId) {
			setReadOnlyCfr(false);
		} else if (currentCycleId !== selectedCycleId && props.userSelectedCycle?.cycleStatus !== Enums.FUTURE_CYCLE_ID) {
			setReadOnlyCfr(true);
		}
	}, [currentCycleId, selectedCycleId]);

	const showErrorPopup = () => {
		if (getLocalStorageItem('LoginAs') === 'user') {
			setModalProps({
				open: true,
				message: t('notStardedCycle'),
			});
		}
	};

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
	const handleOpen = (event: any, tabToOpen?: string) => {
		handleCfrOpen(event, type, kr, okr, tabToOpen);
	};

	return (
		<>
			{checkPermission(props.getPermissionResult?.employeePermissions, editOkrs) ? (
				<Box className='okr-field-actions'>
					{!peopleViewActions && isOnlyEdit === true && !readOnlyCfr ? (
						<OKRButton
							className={`edit-btn ${keyData.edit ? 'edit-active' : ''} `}
							id={`edit-btn-${id}`}
							icon={<EditIcon />}
							title={'Edit'}
							handleClick={(e: any) => handleListAction(e, okr, kr, type)}
						/>
					) : readOnlyCfr ? (
						<></>
					) : null}
					{!peopleViewActions && !isOnlyEdit && !readOnlyCfr ? (
						<OKRButton
							className={`edit-btn ${keyData.edit ? 'edit-active' : ''} `}
							id={`edit-btn-${id}`}
							icon={<EditIcon />}
							title={'Edit'}
							handleClick={(e: any) => handleListAction(e, okr, kr, type)}
						/>
					) : readOnlyCfr ? (
						<></>
					) : null}
					{!peopleViewActions && !isOnlyEdit && !readOnlyCfr ? (
						<OKRButton
							className={settingBtnclassName ? settingBtnclassName : 'settings-btn'}
							id={`setting-btn-${id}`}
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
					) : readOnlyCfr ? (
						<></>
					) : null}
					<OKRButton
						className={`task-btn`}
						id={`task-btn-${id}`}
						icon={<TasksIcon />}
						title={
							(type === 2 ? kr.totalTask : okr.totalTask) === 0
								? t('zeroTask')
								: t('taskCompletedText', {
										currentTask: type === 2 ? kr.taskCompleted : okr.taskCompleted,
										totalTask: type === 2 ? kr.totalTask : okr.totalTask,
								  })
						}
						handleClick={(e: any) => handleOpen(e, 'task')}
					/>
					<OKRButton
						className={`note-btn`}
						id={`note-btn-${id}`}
						icon={<NotesIcon />}
						title={t('notesNumberText', { toalNotes: type === 2 ? kr.totalNotes : okr.totalNotes })}
						handleClick={(e: any) => handleOpen(e, 'notes')}
					/>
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
