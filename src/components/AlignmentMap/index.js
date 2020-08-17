/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react';
import { useSnackbar } from 'notistack';
import { getLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';
import { getQuarterStartEnd } from '../../config/utils';
import { useHistory } from 'react-router-dom';
import AlertDialog from '../Common/Dialog';
import { AddObjective } from '../MyGoal/AddObjective';
import Chart from '../Chart/Alignment/';
import MyNode from './Node';
import '../../styles/mygoal.scss';
import '../../styles/alignment.scss';
import MyGoalHead from '../MyGoal/MyGoalsHead';

export default function AlignmentMap(props) {
	const { enqueueSnackbar } = useSnackbar();
	const {
		alignResult,
		getAlignmentList,
		getAlignmentObjectivesList,
		resetAlignment,
		addGoalsStatus,
		resetFeedback,
		askFeedbackStatus,
		giveFeedbackStatus,
		commentFeedbackStatus,
		feedbackOneOnOneStatus,
	} = props;
	let userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const history = useHistory();
	console.log(history);
	if (getLocalStorageItem('currentUser')) {
		userDetail = JSON.parse(getLocalStorageItem('currentUser'));
	}

	const [data, setData] = useState([]);
	let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
	const cycleId = getLocalStorageItem('cycleId') || 0;

	useEffect(() => {
		if (giveFeedbackStatus === 'success') {
			enqueueSnackbar('Feedback has been given successfully', {
				variant: 'success',
			});
		} else if (giveFeedbackStatus === 'error') {
			enqueueSnackbar('Error while giving feedback', { variant: 'error' });
		}

		return () => {
			try {
				resetFeedback();
			} catch (e) {}
		};
	}, [giveFeedbackStatus]);

	useEffect(() => {
		if (askFeedbackStatus === 'success') {
			enqueueSnackbar('Feedback has been requested successfully', {
				variant: 'success',
				autoHideDuration: 3000,
			});
		} else if (askFeedbackStatus === 'error') {
			enqueueSnackbar('Error while requesting feedback', {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}

		return () => {
			try {
				resetFeedback();
			} catch (e) {}
		};
	}, [askFeedbackStatus]);

	useEffect(() => {
		if (feedbackOneOnOneStatus === 'success') {
			enqueueSnackbar('Request 1:1 has raised successfully', {
				variant: 'success',
				autoHideDuration: 3000,
			});
		} else if (feedbackOneOnOneStatus === 'error') {
			enqueueSnackbar('Error while raising Request 1:1', {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}
	}, [feedbackOneOnOneStatus]);

	useEffect(() => {
		if (commentFeedbackStatus === 'success') {
			enqueueSnackbar('Comment added successfully', {
				variant: 'success',
				autoHideDuration: 3000,
			});
		} else if (commentFeedbackStatus === 'error') {
			enqueueSnackbar('Error while adding comment', {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}
	}, [commentFeedbackStatus]);

	useEffect(() => {
		if (addGoalsStatus === 'success') {
			enqueueSnackbar('Goal added successfully', {
				variant: 'success',
				autoHideDuration: 3000,
			});
		} else if (addGoalsStatus === 'error') {
			enqueueSnackbar('Error while adding Goal', {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}
	}, [addGoalsStatus]);

	useEffect(() => {
		getAlignmentData();
		return () => {
			removeLocalStorageItem('currentUser');
			resetAlignment();
		};
	}, [history.location]);

	useEffect(() => {
		const { state } = history?.location;
		//	console.log(alignResult);
		if (alignResult && alignResult.myGoalOkrResponses && alignResult.myGoalOkrResponses.length > 0) {
			if (state && state.objective) {
				updateAlignmentList(
					alignResult.myGoalOkrResponses.filter((item) => item.goalObjectiveId === state.objective?.goalObjectiveId)
				);
			} else {
				updateAlignmentList(alignResult.myGoalOkrResponses);
			}
		}
	}, [alignResult]);

	const getAlignmentData = () => {
		const data = `empId=${userDetail.employeeId}&cycle=${cycleId}&orgId=${userDetail.organisationId}&year=${selectedYear}`;
		getAlignmentList(data);
	};
	const updateAlignmentList = (arr, current, child) => {
		//	console.log(arr, current, child);

		const list = arr.map((item) => {
			if (item.employeeId === userDetail.employeeId) {
				item.isCurrent = true;
			} else {
				item.isCurrent = false;
			}
			if (item.isAssigned && item.contributors.length > 0) {
				item.isChild = true;
			}
			if (item.importedId !== 0) {
				item.isParent = true;
			}

			return item;
		});
		setData(list);
	};

	const getChildOrParent = async (item, type, isExpand) => {
		console.log(item, type, isExpand);
		if (!isExpand) {
			let isAligned = false;
			let objId = item.goalObjectiveId;
			if (item.importedId !== 0 && type === 'parent') {
				objId = item.importedId;
				isAligned = true;
			}
			const param = `objId=${objId}&cycle=${cycleId}&orgId=${userDetail.organisationId}&year=${selectedYear}&isAligned=${isAligned}`;
			const response = await getAlignmentObjectivesList(param, type);
			if (response.data && response.data.entity) {
				const list = response.data.entity.map((ele) => {
					if (ele.isAssigned && ele.contributors.length > 0 && type !== 'parent') {
						ele.isChild = true;
						ele.isParent = false;
					} else if (isAligned && ele.importedId !== 0 && type === 'parent') {
						ele.isChild = false;
						ele.isParent = true;
					}
					return ele;
				});
				if (item.isAssigned && type === 'children') {
					item.children = list;
				}
				if (item.importedId !== 0 && type === 'parent') {
					item.parent = list;
				}
				updateAlignmentList(data, item, list);
			}
		} else {
			item[type] = [];
			updateAlignmentList(data, item, []);
		}
	};

	console.log(data);

	const [openKeyResult, setOpenKeyResult] = useState({
		open: false,
		objective: '',
		type: '',
	});

	const openAddKeyResult = (e, open, okr, type, okrType, id) => {
		setOpenKeyResult({ open, objective: { ...okr }, type, okrType, id });
	};
	const sendUnlockRequest = () => {
		setModalProps({
			open: true,
			message: `Are you sure you want to send a request for editing the objectives to your Manager?`,
			unlockRequest: true,
		});
	};

	const [modalProps, setModalProps] = useState({ open: false, message: '' });
	const handleDeleteObjective = (id, type) => {
		setModalProps({
			open: true,
			message: `Are you sure you want to delete the ${type === 'okr' ? 'Objective' : 'Key Result'}?`,
			id,
			type,
			isDeleteApiCalled: true,
		});
	};

	const handleCloseModal = async (e, type) => {
		if (type === 1) {
			if (modalProps.isDeleteApiCalled) {
				try {
					let data = '';
					let message = 'okr';
					if (modalProps.type === 'okr') {
						message = 'Objective';
						data = `goalKeyId=0&goalObjectiveId=${modalProps.id}`;
					} else {
						message = 'Key Result';
						data = `goalKeyId=${modalProps.id}&goalObjectiveId=0`;
					}
					setModalProps({ open: false, message: '' });
					const response = await props.deleteObjective(data);
					if (response.data.status === 200) {
						enqueueSnackbar(`${message} deleted successfully`, {
							variant: 'success',
							autoHideDuration: 5000,
						});
					} else {
						enqueueSnackbar(`Problem while deleting ${message}`, {
							variant: 'error',
							autoHideDuration: 5000,
						});
					}
				} catch (e) {
					enqueueSnackbar(`Some error occurred`, {
						variant: 'error',
						autoHideDuration: 5000,
					});
				}
			} else if (modalProps.unlockRequest) {
				const data = `employeeId=${userDetail.employeeId}`;
				try {
					setModalProps({ open: false });
					const response = await props.unlockRequest(data);
					if (response.data.status === 200) {
						enqueueSnackbar(`Unlock request raised successfully`, {
							variant: 'success',
							autoHideDuration: 5000,
						});
					} else {
						enqueueSnackbar(`Problem while raising Unlock request`, {
							variant: 'error',
							autoHideDuration: 5000,
						});
					}
				} catch (e) {
					enqueueSnackbar(`Problem while raising Unlock request`, {
						variant: 'error',
						autoHideDuration: 5000,
					});
				}
			}
		}
		setModalProps({ open: false, message: '' });
	};

	const handleDrawerClose = (e, status) => {
		openAddKeyResult(e, false, '', '');
	};
	const [checked, setChecked] = useState({ isOpen: false, nodeData: {}, classes: '' });
	const handleChange = (nodeData, classes) => {
		setChecked({ isOpen: !checked.isOpen, nodeData, classes });
	};

	return (
		<div className='alignemnt-bg'>
			{/**<div className='global-header'>
				<div className='global-head-info'>
					<div className='global-head-title'>
						<Typography variant='h2'>Alignment Map</Typography>
						<List className=''>
							<ListItem>
								<ListItemText>
									<Typography>
										Objectives <span>{alignResult && alignResult.okrCount}</span>
									</Typography>
								</ListItemText>
							</ListItem>
							<ListItem>
								<ListItemText>
									<Typography>
										Key Results <span>{alignResult && alignResult.keyCount}</span>
									</Typography>
								</ListItemText>
							</ListItem>
						</List>
					</div>
				</div>

				<div className='global-head-action'>
					<Button className='download-btn' color='primary'>
						<DownloadIcon />
					</Button>
					<Button color='primary' className='add-btn'>
						<AddIconWhite />
					</Button>
				</div>
			</div>

			<div className='align-center'>
				<Typography variant='body1'>
					See how you aligned to your Organization’s Objectives.
					<br />2 of these Objectives are aligned with others.
				</Typography>
			</div>**/}
			<MyGoalHead
				{...props}
				isDeleteApiCalled={modalProps.isDeleteApiCalled}
				openKeyResult={openKeyResult}
				openAddKeyResult={openAddKeyResult}
				fetchOkr={getAlignmentData}
				sendUnlockRequest={sendUnlockRequest}
				isDashboard={false}
				userDetail={userDetail}
				listOkrResult={alignResult}
				alignmentMap={true}
			/>
			{data && data.length > 0 && (
				<Chart
					{...props}
					isChildrenCollapsed={true}
					datasource={data}
					chartClass='myChart'
					draggable={false}
					NodeTemplate={MyNode}
					pan={true}
					zoom={true}
					getChildOrParent={getChildOrParent}
					alignResult={alignResult}
					resetFeedback={props.resetFeedback}
					handleDeleteObjective={handleDeleteObjective}
					openAddKeyResult={openAddKeyResult}
					handleChange={handleChange}
					checked={checked}
				/>
			)}
			{modalProps.open && (
				<AlertDialog
					module='myGoal'
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
			{openKeyResult.open && (
				<AddObjective
					handleDrawerClose={handleDrawerClose}
					addKey={openKeyResult}
					openDrawer={true}
					objective={openKeyResult.objective}
					{...props}
				/>
			)}
		</div>
	);
}
