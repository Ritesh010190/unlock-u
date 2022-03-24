import { Box } from '@material-ui/core';
import React, { useEffect, useState } from 'react';
import { checkPermission } from '../../../config/rolePermission';
import { EditIcon, NotesIcon, TasksIcon } from '../../../config/svg/CommonSvg';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { removeLocalStorageItem } from '../../../services/StorageService';
import { editOkrs } from '../../Admin/AdminConstant';
import { OKRButton } from '../../Common/OKRButton';
import { OKRDrawer } from '../../Common/OKRDrawer';
import { Cfr } from './Cfr';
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
		openCFR,
		setOpenCFR,
		peopleViewActions,
	} = props;
	const keyData = type === 2 ? kr : okr;
	const id = type === 1 ? okr.goalObjectiveId : keyData.goalKeyId;

	// commented for now as YW suggested to open Drawer Fast
	const [apiCallWip, setApiCallWip] = useState(false);
	const [currentTab, setCurrentTab] = useState<string>('');
	const [isCfrUpdated, setIsCfrUpdated] = useState<boolean>(false);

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
	const [open, setOpen] = useState<boolean>(false);
	const handleOpen = (event: any, tabToOpen?: string) => {
		setOpen(true);
		if (tabToOpen) {
			setCurrentTab(tabToOpen);
		}
	};
	const handleDrawerClose = (event: any) => {
		event.preventDefault();
		setOpen(false);
		setOpenCFR(false);
	};

	useEffect(() => {
		if (!open && isCfrUpdated){
			props.fetchOkr();
		}
	}, [open]);

	return (
		<>
			{checkPermission(props.getPermissionResult?.employeePermissions, editOkrs) ? (
				<Box className='okr-field-actions'>
					{!peopleViewActions && isOnlyEdit === true && (
						<OKRButton
							className={`edit-btn ${keyData.edit ? 'edit-active' : ''} `}
							icon={<EditIcon />}
							title={'Edit'}
							handleClick={(e: any) => handleListAction(e, okr, kr, type)}
						/>
					)}
					{!peopleViewActions && !isOnlyEdit && (
						<OKRButton
							className={`edit-btn ${keyData.edit ? 'edit-active' : ''} `}
							icon={<EditIcon />}
							title={'Edit'}
							handleClick={(e: any) => handleListAction(e, okr, kr, type)}
						/>
					)}
					{!peopleViewActions && !isOnlyEdit && (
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
					<OKRButton
						className={`task-btn`}
						icon={<TasksIcon />}
<<<<<<< HEAD
						title={t('taskCompletedText', { currentTask: type === 2 ? kr.taskCompleted : okr.taskCompleted, toalTask: type === 2 ? kr.totalTask : okr.totalTask })}
=======
						title={t('taskCompletedText', {
							currentTask: type === 2 ? kr.taskCompleted : okr.taskCompleted,
							toalTask: type === 2 ? kr.totalTask : okr.totalTask,
						})}
>>>>>>> 43979eb7ac7c4098de56f591d1717bc616f1f9a2
						handleClick={(e: any) => handleOpen(e, 'task')}
					/>
					<OKRButton
						className={`note-btn`}
						icon={<NotesIcon />}
						title={t('notesNumberText', { toalNotes: 3 })}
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
			<OKRDrawer
				open={open}
				drawerClassName='okr-right-panel ok-cfr-panel'
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={''}
				drawerHead={false}
				// loader={loader}
				children={<Cfr setIsCfrUpdated={setIsCfrUpdated} selectTab={currentTab} {...props} />}
				moreButton={false}
				handleDrawerClose={(event: any) => handleDrawerClose(event)}
				handleSaveClick={(event: any) => handleDrawerClose(event)}
				handleCancelClick={(event: any) => handleDrawerClose(event)}
				hideDefaultButton={true}
			/>
		</>
	);
};
