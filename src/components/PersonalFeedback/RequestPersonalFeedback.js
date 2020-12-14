import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from 'notistack';
import { Avatar, Box, Button, FormControl, InputBase, TextField, Typography, Tooltip } from '@material-ui/core';
import AssignContributor from '../MyGoal/AssignContributor';
import { SearchIcon } from '../../config/svg/CommonSvg';
import { Link } from 'react-router-dom';
import { getMonthDate, getUserName } from '../../config/utils';
import { CancelRequest, RequestFeedbackAgain, RequestOneOnOneIcon2 } from '../../config/svg/PersonalFeedbackSvg';

const AskPersonalFeedback = (props) => {
	const {
		tabValue,
		setTabValue,
		userDetail,
		handleDrawerConfirmation,
		setFormDataUpdated,
		askDetailsPersonalFeedback,
		askPersonalFeedback,
		requestOneToOnePersonalFeedback,
		requestAgainPersonalFeedback,
		cancelRequestPersonalFeedback,
	} = props;
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const staticData = {
		raisedTypeId: 1,
		raisedForId: [],
		feedbackById: userDetail ? userDetail.employeeId : '',
		feedbackOnTypeId: 3,
		requestRemark: t('askingForMsgPF'),
		selectedUser: [],
		submit: false,
	};
	const [formData, setFormData] = useState(staticData);
	const [askPFList, setAskPFList] = useState([]);

	useEffect(() => {
		fetchAskFeedback(false);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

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
			setFormData({ ...formData, submit: true });

			if (formData.requestRemark.trim() !== '' && formData.raisedForId.length > 0) {
				deleteJsonKey(formData);
				const response = await askPersonalFeedback(formData);
				if (response.data.status === 200) {
					enqueueSnackbar(t('askingForSuccess'), {
						variant: 'success',
						autoHideDuration: 5000,
					});
					setTabValue(1);
					setFormData(staticData);
					fetchAskFeedback(false);
				} else {
					enqueueSnackbar(t('askingForFail'), {
						variant: 'error',
						autoHideDuration: 5000,
					});
				}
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
		}
	};
	const fetchAskFeedback = async (sort) => {
		const response = await askDetailsPersonalFeedback(`employeeId=${userDetail.employeeId}&sortOrder=${sort}`);
		if (response.data.status === 200) {
			setAskPFList(response.data.entityList);
		}
	};

	const requestOneOnOnePF = async (employeeId) => {
		const requestData = {
			requestType: 4,
			requestedTo: [794],
			requestedFrom: userDetail ? userDetail.employeeId : '',
			onetoOneRemark: t('appreciateTimeOnetoOne'),
		};
		const response = await requestOneToOnePersonalFeedback(requestData);
		if (response.data.status === 200) {
			setAskPFList(response.data.entityList);
		}
	};

	const requestAgainPF = async (feedbackRequestId) => {
		const response = await requestAgainPersonalFeedback(`feedbackRequestId=${feedbackRequestId}`);
		if (response.data.status === 200) {
			setAskPFList(response.data.entityList);
		}
	};

	const cancelRequestPF = async (feedbackRequestId) => {
		const response = await cancelRequestPersonalFeedback(`feedbackRequestId=${feedbackRequestId}`);
		if (response.data.status === 200) {
			setAskPFList(response.data.entityList);
		}
	};

	return (
		<Fragment>
			{tabValue === 0 ? (
				<form className='okr-form-fields' noValidate autoComplete='off'>
					<FormControl className='assign-contributor' variant='outlined' style={{ width: '100%' }}>
						<AssignContributor
							{...props}
							goal={formData}
							onSelectedUser={onSelectedUser}
							removeUser={removeUser}
							addKey={''}
							fieldLabel={t('askingForLabelPF')}
						/>
						{formData.raisedForId.length === 0 && formData.submit && (
							<Typography variant='caption' color='error'>
								{t('selectEmployee')}
							</Typography>
						)}
					</FormControl>

					<TextField
						style={{ width: '100%' }}
						className='feedback-message'
						label={t('askingForMsgLabelPF')}
						multiline
						rows={4}
						placeholder={t('typeMessageHere')}
						value={formData.requestRemark}
						onChange={setMessageValue}
						error={formData.submit && formData.requestRemark.trim() === ''}
						helperText={formData.submit && formData.requestRemark.trim() === '' ? t('enterValidMessage') : ''}
					/>
					<div className='okr-form-action feedback-action'>
						<Button
							className='submitBtn btn1'
							disabled={formData.requestRemark.trim() === '' || formData.raisedForId.length === 0}
							onClick={(event) => submitRequest(event, 1)}
							color='primary'
						>
							{t('send')}
						</Button>
						<Button className='cancel-btn btn2' onClick={(event) => submitRequest(event, 2)} color='primary'>
							{t('cancel')}
						</Button>
					</div>
				</form>
			) : (
				<Fragment>
					<Box className='pf-filter-actions' display='flex' justifyContent='space-between' alignItems='center'>
						<Box className='search-btn'>
							<Box className='search-icon'>
								<SearchIcon />
							</Box>
							<InputBase placeholder='Search…' inputProps={{ 'aria-label': 'search' }} />
						</Box>
						<Box className='sorting-action' display='flex'>
							<Link className='active' href='#'>
								Newest
							</Link>
							<Link href='#'>Oldest</Link>
						</Box>
					</Box>
					{/* <Box className='personal-feed-list' display='flex' alignItems='center' justifyContent='space-between'>
						<Box className='personal-feed-col1' display='flex' alignItems='center'>
							<Avatar>RS</Avatar>
							<Box>
								<Typography>Rahul Papnoi</Typography>
								<Typography variant='body2'>Senior Software Engineer</Typography>
							</Box>
						</Box>
						<Box className='personal-feed-col2'>
							<Typography>Dec 10</Typography>
							<Typography variant='body2'>Asked on</Typography>
						</Box>
						<Box className='personal-feed-col3' display='flex' alignItems='center' justifyContent='flex-end'>
							<Tooltip title='Request 1:1' arrow>
								<Button>
									<RequestOneOnOneIcon2 />
								</Button>
							</Tooltip>
							<Link>Received</Link>
						</Box>
					</Box> */}
					{askPFList && askPFList.length > 0 ? (
						askPFList.map((data) => (
							<Box className='personal-feed-list' display='flex' alignItems='center' justifyContent='space-between'>
								<Box className='personal-feed-col1' display='flex' alignItems='center'>
									{data.imagePath ? (
										<Avatar alt={`${data.firstName} ${data.lastName}`} src={data.imagePath} />
									) : (
										<Avatar>{getUserName(data)}</Avatar>
									)}
									<Box>
										<Typography>
											{data.firstName} {data.lastName}
										</Typography>
										<Typography variant='body2'>{data.designation}</Typography>
									</Box>
								</Box>
								<Box className='personal-feed-col2'>
									<Typography>{getMonthDate(data.date)}</Typography>
									<Typography variant='body2'>Asked on</Typography>
								</Box>
								<Box className='personal-feed-col3' display='flex' alignItems='center' justifyContent='flex-end'>
									<Tooltip title='Request 1:1' arrow>
										<Button onClick={() => requestOneOnOnePF()}>
											<RequestOneOnOneIcon2 />
										</Button>
									</Tooltip>
									{data.status === 1 ? (
										<Link>Received</Link>
									) : (
										<Typography>
											<Tooltip title='Cancel Request' arrow>
												<Button onClick={() => cancelRequestPF(data.feedbackRequestId)}>
													<CancelRequest />
												</Button>
											</Tooltip>
											<Tooltip title='Request feedback again' arrow>
												<Button onClick={() => requestAgainPF(data.feedbackRequestId)}>
													<RequestFeedbackAgain />
												</Button>
											</Tooltip>
										</Typography>
									)}
								</Box>
							</Box>
						))
					) : (
						<Typography></Typography>
					)}
				</Fragment>
			)}
		</Fragment>
	);
};

export default AskPersonalFeedback;
