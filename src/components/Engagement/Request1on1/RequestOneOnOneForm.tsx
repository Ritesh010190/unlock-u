import React, { useEffect } from 'react';
import { Box, Typography, FormControl, InputLabel, Avatar, TextField } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import GlobalSearch from '../../Common/GlobalSearch';
// import { getLocalStorageItem } from '../../../services/StorageService';
import { useDispatch } from 'react-redux';
import { globalSearchAPIWithTeam, searchEmployee } from '../../../action/search';
import { getUserById, updatePage } from '../../../action/common';
import { getUserName } from '../../../config/utils';
import { DocumentIcon } from '../../../config/svg/CommonSvgIcon';
import CkEditor from '../../Common/CkEditor/CkEditor';
import { roleRemovePlugin } from '../../Common/CkEditor/CkEditorEnums';
import { ErrorIcon } from '../../../config/svg/formElementIcons';

export const RequestOneOnOneForm = (props: any) => {
	const { formData, setFormData, setIsFormEdited, isEdit, editableDetails, oneToOneTitleError, oneToOneUserError } =
		props;
	const { t } = useTranslation();
	const dispatch = useDispatch();

	// const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser') || '') : null;
	// console.log('Detail===>', formData, isEdit, editableDetails);

	useEffect(() => {
		if (isEdit && editableDetails) {
			setFormData({
				requestId: editableDetails?.oneToOneDetailId || 0,
				oneToOneTitle: editableDetails?.title || '',
				onetoOneRemark: editableDetails?.oneToOneRemark || null,
				// selectedUser: [editableDetails],
				// requestedTo: editableDetails?.employeeId || 0,
			});
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isEdit, editableDetails]);

	const onSelectedUser = async (selected: any) => {
		const isExist =
			formData.selectedUser &&
			formData.selectedUser.find(
				(item: any) => item.employeeId === Boolean(selected) && selected.length && selected[0].employeeId
			);
		if (selected.length > 0 && !isExist) {
			const allUser = [...formData.selectedUser, { ...formData.selectedUser, ...selected[0] }];
			const allUserIds = Boolean(allUser) && allUser.length && allUser[0].employeeId ? allUser[0].employeeId : 0;
			setFormData(() => ({
				...formData,
				selectedUser: allUser,
				requestedTo: allUserIds,
				isError: false,
			}));
			// setFormDataUpdated(true);
		} else {
			setFormData(() => ({
				...formData,
				selectedUser: [],
				raisedForId: 0,
			}));
			// setFormDataUpdated(false);
		}
	};
	const searchCustomEmployee = (searchStr: any, page: any, pageSize: any) => {
		return dispatch(searchEmployee(searchStr, page, pageSize));
	};
	const updateCustomPage = (page: any) => {
		return dispatch(updatePage(page));
	};
	const globalSearchWithTeam = (searchStr: any, page: any, pageSize: any, type: any) => {
		return dispatch(globalSearchAPIWithTeam(searchStr, page, pageSize, type));
	};
	const getCustomUserById = (data: any) => {
		return dispatch(getUserById(data));
	};
	const handleTitleChange = (e: any) => {
		const { name, value } = e?.target || {};
		setFormData({ ...formData, [name]: value });
	};
	const handleAgendaChange = (value: any) => {
		setFormData({ ...formData, onetoOneRemark: value });
	};

	return (
		<>
			<form className='okr-form-fields personal-feedback-form' noValidate autoComplete='off'>
				{!isEdit ? (
					<Box
						className={` drawer-field-bottom helperText-bottom ${
							oneToOneUserError && oneToOneUserError?.error ? 'error-search' : ''
						} `}
					>
						<FormControl variant='outlined' style={{ width: '100%' }}>
							<InputLabel htmlFor='ask-feedback-from'>{'1-on-1 with'}</InputLabel>
							<GlobalSearch
								{...props}
								module={'feedback'}
								onSelectedUser={onSelectedUser}
								fetchCycleUsers={true}
								customClass={'user-quick-search-type2'}
								customId={'give-pf-src'}
								multiple={false}
								defaultValue={null}
								defaultFocus={null}
								placeHolderText={null}
								searchEmployee={searchCustomEmployee}
								updatePage={updateCustomPage}
								globalSearchAPIWithTeam={globalSearchWithTeam}
								getUserById={getCustomUserById}
							/>
							{oneToOneUserError && oneToOneUserError.error ? (
								<Typography className='error-field' variant='caption' color='error'>
									{oneToOneUserError?.helperText || t('selectEmployee')}
								</Typography>
							) : (
								''
							)}
						</FormControl>
					</Box>
				) : (
					<Box className='personal-feed-col1 user-info drawer-field-bottom'>
						<Box className='user-img'>
							{Boolean(editableDetails?.imagePath) ? (
								<Avatar
									alt={`${editableDetails?.firstName} ${editableDetails?.lastName}`}
									src={editableDetails?.imagePath}
								/>
							) : (
								<Avatar>{getUserName(editableDetails)}</Avatar>
							)}
						</Box>
						<Box className='user-details'>
							<Typography variant='h4'>
								{editableDetails?.firstName || ''} {editableDetails?.lastName || ''}
							</Typography>
							<Typography variant='subtitle2'>{editableDetails?.emailId || ''}</Typography>
						</Box>
					</Box>
				)}
				<Box>
					<TextField
						fullWidth
						className='helperText-bottom'
						label={
							<>
								<DocumentIcon />
								{`Title`}
							</>
						}
						placeholder={t('enterQuestion')}
						value={formData?.oneToOneTitle || ''}
						onChange={handleTitleChange}
						name={`oneToOneTitle`}
						InputLabelProps={{
							shrink: true,
						}}
						InputProps={{ 'aria-label': t('enterQuestion'), disableUnderline: true }}
						error={oneToOneTitleError?.error || false}
						helperText={
							(oneToOneTitleError?.error && (
								<>
									<ErrorIcon />
									{oneToOneTitleError?.helperText || ''}
								</>
							)) ||
							''
						}
					/>
				</Box>
				<Box>
					<CkEditor
						{...props}
						className={'inactive' || ''}
						value={formData?.onetoOneRemark || ''}
						skipBlankCheck={true}
						handleEditorChange={(value: string) => {
							setIsFormEdited(true);
							handleAgendaChange(value);
						}}
						editorId={`requestOneOnOneAgenda`}
						removedPlugins={roleRemovePlugin}
						placeHolderText={'Testing test....'}
					/>
				</Box>
			</form>
		</>
	);
};
