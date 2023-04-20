import React, { FC, useState, useEffect } from 'react';
import { useSnackbar } from 'notistack';
import { useDispatch } from 'react-redux';
import { Box, FormControlLabel, Switch, Typography, Tooltip, Avatar } from '@material-ui/core';
import { AddIconSvg, AutoRollUp, ManualUpdate, UserCirclePlaceholderIcon } from '../../../../config/svg/CommonSvg';
import { OKRButton } from '../../../Common/OKRButton';
import { NoUnitsIcon, TeamIcon } from '../../../../config/svg/MyGoalSvg';
import { UserIcon } from '../../../../config/svg/CommonSvgIcon';
import { SearchUserPopover } from '../../../Common/SearchUserPopover';
import { useTranslation } from 'react-i18next';
import LinearLoader from '../../../Common/Loader';
import { getUserName } from '../../../../config/utils';
import { getAdminSOSettings } from '../../../../action/strategicObjective';
import { Enums } from '../../../../config/enums';
import { UserAvatarGroup } from '../../CommonComponent/UserAvatarGroup';
import { MainDrawer } from '../../CommonComponent/MainDrawer';
import { SoAddUserDrawer } from './SoAddUserDrawer';

export const StrategicObjectiveSettingDetails: FC<any> = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { enqueueSnackbar } = useSnackbar();

	const [initialSoSettings, setInitialSoSettings] = useState<any>(null);
	const [initialDefaultSoSettings, setInitialDefaultSoSettings] = useState<any>(null);
	const [loader, setLoader] = useState<boolean>(false);
	const [customStyle, setCustomStyle] = useState<Boolean>(false);
	const [addCreatorAnchorEl, setAddCreatorAnchorEl] = useState<HTMLElement | null>(null);
	const [addCreatorOpen, setAddCreatorOpen] = useState<boolean>(false);
	const [selectedUser, setSelectedUser] = useState<any>(null);
	const [openUserDrawer, setOpenUserDrawer] = useState<any>(null);

	useEffect(() => {
		getSoBaseSettings();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const getSoBaseSettings = async () => {
		try {
			setLoader(true);
			const response: any = await dispatch(getAdminSOSettings());

			if (response && response?.data && response?.data?.status === Enums.STATUS_SUCCESS) {
				const { entity } = response?.data || {};
				const { firstName, lastName, fullName, emailId, imagePath, soCreatorEmployeeId } = entity || {};
				setInitialSoSettings(entity || null);
				setInitialDefaultSoSettings(entity || null);
				setSelectedUser([
					{
						firstName: firstName || '',
						lastName: lastName || '',
						fullName: fullName || '',
						emailId: emailId || '',
						imagePath: imagePath || '',
						employeeId: soCreatorEmployeeId || 0,
					},
				]);
			} else {
				const { messageList } = response?.data || {};
				const keys = messageList ? Object.keys(messageList) : [];
				const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
				enqueueSnackbar(messages || `Error occurred while updating perspective.`, {
					variant: 'error',
					autoHideDuration: 3000,
				});
			}
			setLoader(false);
		} catch (error) {
			console.error(error);
			setLoader(false);
		}
	};
	const handleAddCreatorClick = (event: any) => {
		setAddCreatorAnchorEl(addCreatorAnchorEl ? null : event.currentTarget);
		setAddCreatorOpen(true);
	};

	const onSelectedUser = async (selected: any) => {
		if (Boolean(selected) && selected.length) {
			const selectedUserDetails = selected[0];
			const contributors: any = selectedUser && selectedUser.length ? selectedUser : [];
			const isExist =
				contributors && contributors.length
					? contributors.find((item: any) => item.employeeId === selectedUser.employeeId)
					: null;
			if (!isExist) {
				setSelectedUser([{ ...selectedUserDetails }]);
			}
			setAddCreatorOpen(false);
			setAddCreatorAnchorEl(null);
			setCustomStyle(false);
		}
	};
	const handleSearchUserInputChange = (input: any, _searchUserRef: any) => {
		if (input === '') {
			setCustomStyle(false);
		} else {
			setCustomStyle(true);
		}
	};
	const updateInitialSetting = (keyName: string, value: any) => {
		let updatedInitialSoSettings = { ...initialSoSettings };
		updatedInitialSoSettings = { ...updatedInitialSoSettings, [keyName]: value };
		setInitialSoSettings(updatedInitialSoSettings);
	};
	const handleChangeSoVisibility = (event: any, keyName: string, value: any) => {
		updateInitialSetting(keyName, value);
	};
	const handleChangeSoVisibilityForUser = (event: any, keyName: string, value: number) => {
		if (keyName) {
			updateInitialSetting(keyName, value);
		}
	};
	const handleChangeSoProgressForUser = (event: any, keyName: string, value: number) => {
		if (keyName) {
			updateInitialSetting(keyName, value);
		}
	};
	const handleChangeSoVisibilityProgressForUser = (event: any, keyName: string, value: number) => {
		if (keyName) {
			updateInitialSetting(keyName, value);
		}
	};
	const handleResetSoSettingsForUser = (event: any) => {
		const { firstName, lastName, fullName, emailId, imagePath, soCreatorEmployeeId } = initialDefaultSoSettings || {};
		setInitialSoSettings({ ...initialDefaultSoSettings });
		setSelectedUser([
			{
				firstName: firstName || '',
				lastName: lastName || '',
				fullName: fullName || '',
				emailId: emailId || '',
				imagePath: imagePath || '',
				employeeId: soCreatorEmployeeId || 0,
			},
		]);
	};
	const handleSaveSoSettingsForUser = (event: any) => {
		try {
			setLoader(true);
			console.log(initialSoSettings);
			const requestPayload = {
				isSofeature: initialSoSettings?.isSofeature || false,
				soCreatorEmployeeId:
					selectedUser && selectedUser.length ? selectedUser[0]?.employeeId : initialSoSettings?.soCreatorEmployeeId,
				progressVisibilityTypeId: initialSoSettings?.progressVisibilityTypeId || Enums.TWO,
				progressVisibilityUsers: initialSoSettings?.progressVisibilityUsers || [],
				notesVisibilityTypeId: initialSoSettings?.notesVisibilityTypeId || Enums.ONE,
				notesVisibilityUsers: initialSoSettings?.notesVisibilityUsers || [],
				soVisibilityTypeId: initialSoSettings?.soVisibilityTypeId || Enums.TWO,
				soVisibilityUsers: initialSoSettings?.soVisibilityTypeId === Enums.THREE ? [] : [],
				calculationTechniqueTypeId: initialSoSettings?.calculationTechniqueTypeId || Enums.ONE,
			};
			console.log(requestPayload);
			setLoader(false);
		} catch (error) {
			console.error(error);
			setLoader(false);
		}
	};
	const handleAddUserClick = (event: any) => {
		setOpenUserDrawer({ open: true });
	};
	const handleDrawerClose = (event: any, type: string) => {
		setOpenUserDrawer({ open: false });
	};

	console.log('StrategicObjectiveSettingDetails ===> ', selectedUser, initialSoSettings);

	return (
		<>
			{loader && (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			)}
			<Box className='so-setting-card full-rectangular-card'>
				<Box className='so-setting-head'>
					<Box>
						<Typography variant='h4' className='font-weight-normal'>
							{t('strategicObjectiveLabel')}
						</Typography>
						<Typography variant='subtitle2' className='subtitle3'>
							{t('soSettingSubHead')}
						</Typography>
					</Box>
				</Box>
				<Box className='so-setting-switch'>
					<FormControlLabel
						control={
							<Switch
								name='isSofeature'
								checked={initialSoSettings?.isSofeature || false}
								onChange={(event) => handleChangeSoVisibility(event, 'isSofeature', event?.target?.checked)}
							/>
						}
						label={t('setStrategicObjectiveLabel')}
					/>
				</Box>
				<Box className='so-setting-card-row'>
					<Box className='so-setting-card-col so-creator-col'>
						<Typography variant='h5' className='font-weight-normal'>
							{t('addCreatorSoLabel')}
						</Typography>
						<Box className='creator-info'>
							{selectedUser && selectedUser.length ? (
								<Box className='user-info'>
									<Box className='user-img'>
										<Tooltip arrow title={`${selectedUser[0]?.firstName} ${selectedUser[0]?.lastName}`}>
											{selectedUser[0]?.imagePath && selectedUser[0]?.imagePath.trim() !== '' ? (
												<Avatar className='avatar-default' src={selectedUser[0].imagePath} />
											) : selectedUser[0].firstName ? (
												<Avatar className='avatar-default'>{getUserName(selectedUser[0])}</Avatar>
											) : (
												<></>
											)}
										</Tooltip>
									</Box>
								</Box>
							) : (
								<UserCirclePlaceholderIcon />
							)}
							<OKRButton
								id='add-creator'
								className='add-btn2'
								icon={<AddIconSvg />}
								handleClick={handleAddCreatorClick}
							/>
							{addCreatorOpen && (
								<SearchUserPopover
									{...props}
									addContributorAnchorEl={addCreatorAnchorEl}
									addContributorOpen={addCreatorOpen}
									setAddContributorOpen={setAddCreatorOpen}
									setAddContributorAnchorEl={setAddCreatorAnchorEl}
									isCustomStyle={customStyle}
									onSelectedUser={onSelectedUser}
									handleSearchUserInputChange={handleSearchUserInputChange}
									popperAddClassName={'user-quick-search-popover check-ins-quick-search'}
									customId={'role-card-src-field'}
								/>
							)}
						</Box>
						<Typography variant='subtitle1'>{t('addCreatorSoNotes')}</Typography>
					</Box>
					<Box className='so-setting-card-col'>
						<Typography variant='h5' className='font-weight-normal'>
							{t('visibiltySoSettingLabel')}
						</Typography>
						<Box className='setting-box-list'>
							<OKRButton
								className={`setting-box ${initialSoSettings?.progressVisibilityTypeId === Enums.ONE ? 'active' : ''}`}
								icon={<NoUnitsIcon />}
								text={'None'}
								handleClick={(event) => handleChangeSoVisibilityForUser(event, 'progressVisibilityTypeId', 1)}
							/>
							<OKRButton
								className={`setting-box ${initialSoSettings?.progressVisibilityTypeId === Enums.TWO ? 'active' : ''}`}
								icon={<TeamIcon />}
								text={'All Users'}
								handleClick={(event) => handleChangeSoVisibilityForUser(event, 'progressVisibilityTypeId', 2)}
							/>
							<OKRButton
								className={`setting-box ${initialSoSettings?.progressVisibilityTypeId === Enums.THREE ? 'active' : ''}`}
								icon={<UserIcon />}
								text={'Specific Users'}
								handleClick={(event) => handleChangeSoVisibilityForUser(event, 'progressVisibilityTypeId', 3)}
							/>
						</Box>
						{initialSoSettings?.progressVisibilityTypeId === Enums.THREE ? (
							<UserAvatarGroup
								{...props}
								assignedUserDetails={initialSoSettings?.progressVisibilityUsers}
								isUserPlaceholder={true}
								subTitle={' '}
								helpText={' '}
								max={6}
								handleAddUserClick={handleAddUserClick}
							/>
						) : (
							<></>
						)}
						{openUserDrawer && openUserDrawer?.open && (
							<MainDrawer
								open={openUserDrawer?.open || false}
								transitionDuration={{ enter: 500, exit: 1000 }}
								headerTitle={t('addUserLabel')}
								children={
									<Box className='drawer-inner-content'>
										<SoAddUserDrawer {...props} />
									</Box>
								}
								saveButtonText={t('saveBtn')}
								rightCloseBtn={false}
								drawerClassName={'main-drawer-panel '}
								isSaveButtonVisible={false}
								handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
								handleSaveClick={(event: any) => handleDrawerClose(event, 'exclude')}
								handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
							/>
						)}
					</Box>
				</Box>
				<Box className='so-setting-card-separator'></Box>
				<Box className='progress-setting-area'>
					<Box className='so-setting-head'>
						<Typography variant='h4' className='font-weight-normal'>
							{t('progress')}
						</Typography>
					</Box>
					<Box className='so-setting-switch'>
						<FormControlLabel
							control={
								<Switch
									name='Set Strategic Objective'
									checked={initialSoSettings?.calculationTechniqueTypeId === Enums.ZERO ? false : true}
									onChange={(event) =>
										handleChangeSoProgressForUser(event, 'calculationTechniqueTypeId', event?.target?.checked ? 1 : 0)
									}
								/>
							}
							label={t('setProgressLabel')}
						/>
					</Box>
					<Box className='so-setting-card-row'>
						<Box className='so-setting-card-col so-creator-col'>
							<Box className='setting-box-list'>
								<OKRButton
									className={`setting-box ${
										initialSoSettings?.calculationTechniqueTypeId === Enums.ONE ? 'active' : ''
									}`}
									icon={<AutoRollUp />}
									text={'Auto Roll-up'}
									disabled={initialSoSettings?.calculationTechniqueTypeId === Enums.ZERO}
									handleClick={(event) => handleChangeSoProgressForUser(event, 'calculationTechniqueTypeId', 1)}
								/>
								<OKRButton
									className={`setting-box ${
										initialSoSettings?.calculationTechniqueTypeId === Enums.TWO ? 'active' : ''
									}`}
									icon={<ManualUpdate />}
									text={'Manual Update'}
									disabled={initialSoSettings?.calculationTechniqueTypeId === Enums.ZERO}
									handleClick={(event) => handleChangeSoProgressForUser(event, 'calculationTechniqueTypeId', 2)}
								/>
							</Box>
						</Box>
						<Box className='so-setting-card-col'>
							<Typography variant='h5' className='font-weight-normal'>
								{t('visibiltyProgresLabel')}
							</Typography>
							<Box className='setting-box-list'>
								<OKRButton
									className={`setting-box ${initialSoSettings?.progressVisibilityTypeId === Enums.ONE ? 'active' : ''}`}
									icon={<NoUnitsIcon />}
									text={'None'}
									handleClick={(event) => handleChangeSoVisibilityProgressForUser(event, 'progressVisibilityTypeId', 1)}
								/>
								<OKRButton
									className={`setting-box  ${
										initialSoSettings?.progressVisibilityTypeId === Enums.TWO ? 'active' : ''
									}`}
									icon={<TeamIcon />}
									text={'All Users'}
									handleClick={(event) => handleChangeSoVisibilityProgressForUser(event, 'progressVisibilityTypeId', 2)}
								/>
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='so-setting-card-actions'>
					<Box className='so-setting-card-actions-left'></Box>
					<Box className='so-setting-card-actions-right'>
						<OKRButton className='btn-link' text={t('resetLabel')} handleClick={handleResetSoSettingsForUser} />
						<OKRButton className='btn-primary' text={t('saveBtn')} handleClick={handleSaveSoSettingsForUser} />
					</Box>
				</Box>
			</Box>
		</>
	);
};
