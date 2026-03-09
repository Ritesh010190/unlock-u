import React, { Fragment, useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from 'notistack';
import { Box, Button, FormControl, TextField, Typography } from '@material-ui/core';
import AssignContributor from '../OkrAction/AssignContributor';
import { ErrorIcon } from '../../config/svg/formElementIcons';
import { useDispatch } from 'react-redux';
import { askDetailsPersonalFeedback, askPersonalFeedback } from '../../action/personalFeedback';
import { Enums } from '../../config/enums';
import { globalSearchAPIWithTeam, searchEmployee } from '../../action/search';
import { getUserById, updatePage } from '../../action/common';

const CreateRequestPersonalFeedback = (props) => {
	const {
		changeTabValue,
		userDetail,
		setLoader,
		loader,
		handleDrawerConfirmation,
		setFormDataUpdated,
		loggedInUser,
		currentUser,
		handlePersonalFeedbackClose,
		selectedDateRange,
	} = props;

	const dispatch = useDispatch();
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const staticData = {
		raisedTypeId: 1,
		raisedForId: loggedInUser ? [] : [Boolean(currentUser) && currentUser.employeeId],
		feedbackById: userDetail ? userDetail.employeeId : '',
		feedbackOnTypeId: 3,
		requestRemark: t('askingForMsgPF'),
		selectedUser: [],
		submit: false,
	};
	const [formData, setFormData] = useState(staticData);
	const [askPFList, setAskPFList] = useState([]);
	const [sortFeedback, setSortFeedback] = useState(true);
	const [searchFeedback, setSearchFeedback] = useState('');
	const [maxFeedbackRequestId, setMaxFeedbackRequestId] = useState(0);
	const [pageIndex, setPageIndex] = useState(0);
	const [showLoadMore, setShowLoadMore] = useState(false);

	// Reset focus on textbox on drawer open
	const callbackRef = useCallback((inputElement) => {
		setTimeout(() => {
			if (inputElement) {
				inputElement.value = '';
				inputElement.value = formData.requestRemark;
				inputElement.focus();
			}
		}, 100);
	}, []);

	// useEffect(() => {
	// 	selectedDateRange && getAPICall();
	// 	// eslint-disable-next-line react-hooks/exhaustive-deps
	// }, [selectedDateRange]);
	useEffect(() => {
		if (formData.requestRemark === t('askingForMsgPF') && formData.raisedForId && formData.raisedForId.length <= 0) {
			setFormDataUpdated(false);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [formData]);

	// const getAPICall = () => {
	// 	setSearchFeedback('');
	// 	fetchAskFeedback({
	// 		sort: sortFeedback,
	// 		search: '',
	// 		pgIndex: 0,
	// 		reset: true,
	// 	});
	// };
	const setMessageValue = (event) => {
		setFormDataUpdated(true);
		event.preventDefault();
		event.stopPropagation();
		setFormData({ ...formData, requestRemark: event.target.value });
	};
	const deleteJsonKey = (data) => {
		delete data['selectedUser'];
		delete data['submit'];
		return data;
	};

	const submitRequest = async (event, type) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 2) {
			handleDrawerConfirmation(event);
		} else {
			try {
				const maxFeedbackRequestId = Math.max(...askPFList.map((o) => o.feedbackRequestId), 0);
				setMaxFeedbackRequestId(maxFeedbackRequestId || -10);

				setFormData({ ...formData, submit: true });

				if (formData.requestRemark.trim() !== '' && formData.raisedForId.length > 0) {
					setLoader(true);
					deleteJsonKey(formData);
					dispatch(askPersonalFeedback(formData))
						.then((response) => {
							if (response && response.data && response.data.status === 200) {
								setLoader(false);
								// enqueueSnackbar(t('askingForSuccess'), {
								// 	variant: 'success',
								// 	autoHideDuration: 5000,
								// });

								setFormData(staticData);
								setSortFeedback(true);
								setSearchFeedback('');
								// if (loggedInUser) {
								// 	changeTabValue(1);
								// 	fetchAskFeedback({
								// 		sort: true,
								// 		search: '',
								// 		pgIndex: 0,
								// 	});
								// } else {
								// 	handlePersonalFeedbackClose();
								// }
								handlePersonalFeedbackClose('AskFeedback', 'save');
							} else {
								setLoader(false);
								enqueueSnackbar(t('askingForFail'), {
									variant: 'error',
									autoHideDuration: 5000,
								});
							}
							setFormDataUpdated(false);
						})
						.catch((error) => {
							setLoader(false);
							setFormDataUpdated(false);
							console.error(error);
						});
				}
			} catch (e) {
				setLoader(false);
				console.error(e);
			}
		}
	};
	const removeUser = async ({ employeeId }) => {
		const user = formData.selectedUser.filter((item) => item.employeeId !== employeeId);
		const userIds = formData.selectedUser.filter((item) => item.employeeId !== employeeId);

		setFormData({
			...formData,
			selectedUser: user,
			raisedForId: [...userIds.map((item) => item.employeeId)],
		});
	};
	const onSelectedUser = async (selected) => {
		const isExist =
			formData.selectedUser && formData.selectedUser.find((item) => item.employeeId === selected[0].employeeId);
		if (selected.length > 0 && !isExist) {
			const allUser = [...formData.selectedUser, { ...formData.selectedUser, ...selected[0] }];
			const allUserIds = allUser.map((item) => item.employeeId);

			setFormData(() => ({
				...formData,
				selectedUser: allUser,
				raisedForId: allUserIds,
			}));
			setFormDataUpdated(true);
		}
	};

	const searchCustomEmployee = (searchStr, page, pageSize) => {
		return dispatch(searchEmployee(searchStr, page, pageSize));
	};
	const updateCustomPage = (page) => {
		return dispatch(updatePage(page));
	};
	const globalSearchWithTeam = (searchStr, page, pageSize, type) => {
		return dispatch(globalSearchAPIWithTeam(searchStr, page, pageSize, type));
	};
	const getCustomUserById = (data) => {
		return dispatch(getUserById(data));
	};

	return (
		<Fragment>
			<form className='drawer-form-fields feedback-drawer' noValidate autoComplete='off'>
				{loggedInUser && (
					<FormControl
						className='drawer-field-bottom drawer-search-field helperText-bottom'
						variant='outlined'
						style={{ width: '100%' }}
					>
						<AssignContributor
							{...props}
							goal={formData}
							onSelectedUser={onSelectedUser}
							removeUser={removeUser}
							addKey={''}
							fieldLabel={t('askingForLabelPF')}
							// onSelectedUser={onSelectedUser}
							// module={'feedback'}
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
						{formData.raisedForId.length === 0 && formData.submit && (
							<Typography variant='caption' className='error-field'>
								<ErrorIcon /> {t('selectEmployee')}
							</Typography>
						)}
					</FormControl>
				)}

				<TextField
					style={{ width: '100%' }}
					className='feedback-message helperText-bottom'
					id='request-pf-msg'
					label={t('askingForMsgLabelPF')}
					multiline
					rows={4}
					placeholder={t('typeMessageHere')}
					value={formData.requestRemark}
					inputRef={callbackRef}
					onChange={setMessageValue}
					error={formData.requestRemark.trim() === ''}
					helperText={
						formData.requestRemark.trim() === '' ? (
							<>
								<ErrorIcon />
								{t('enterValidMessage')}
							</>
						) : (
							''
						)
					}
				/>

				<Box className='okr-form-action feedback-action'>
					<Button
						id='req-pf-cancel'
						className='cancel-btn btn-link'
						onClick={(event) => submitRequest(event, 2)}
						color='primary'
					>
						{t('cancelBtn')}
					</Button>
					<Button
						className='submitBtn btn-primary'
						id='req-pf-send'
						disabled={formData.requestRemark.trim() === '' || formData.raisedForId.length === 0 || loader}
						onClick={(event) => submitRequest(event, 1)}
						color='primary'
					>
						{t('send')}
					</Button>
				</Box>
			</form>
		</Fragment>
	);
};

export default CreateRequestPersonalFeedback;
