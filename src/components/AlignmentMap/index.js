/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState, Fragment, useRef } from 'react';
import { useSnackbar } from 'notistack';
import clone from 'clone';
import { Typography, Button, Dialog, DialogContent, DialogContentText } from '@material-ui/core';
import { getLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';
import { getQuarterStartEnd, findById, toAlignTree, toAlignGoalTree } from '../../config/utils';
import { useHistory } from 'react-router-dom';
import { AlignmentImage } from '../../config/svg/AlignmentSvg';
import { CancelIcon } from '../../config/svg/Action';
import AlignmentTree from '../ChartD3/AlignmentTree';
import MyGoalHead from '../MyGoal/MyGoalsHead';
import MyNode from './Node';
import AlertDialog from '../Common/Dialog';
import '../../styles/alignment.scss';

export let prevData = [];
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
		resetOkr,
		getOkrStatusList,
		alignStatus,
		updateStatus,
	} = props;

	let userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;
	const history = useHistory();
	if (currentUser) {
		userDetail = currentUser;
	}

	const [data, setData] = useState([]);
	let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const [checked, setChecked] = useState({ isOpen: false, nodeData: {}, classes: '' });
	const [modalProps, setModalProps] = useState({ open: false, message: '' });
	const [dataFound, setDataFound] = useState(false);
	const [translate, setTranslate] = useState({ x: 0, y: 0 });
	const [transitionDuration, setTransitionDuration] = useState(0);
	const [callZoom, setCallZoom] = useState(false);
	const treeRef = useRef();

	useEffect(() => {
		return () => {
			try {
				resetFeedback();
				resetOkr();
				updateStatus();
			} catch (err) {}
		};
	}, [giveFeedbackStatus]);

	useEffect(() => {
		return () => {
			try {
				resetFeedback();
			} catch (err) {}
		};
	}, [askFeedbackStatus]);

	useEffect(() => {
		return () => {
			try {
				resetFeedback();
			} catch (err) {}
		};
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
		setData([]);
		setOpenKeyResult({
			open: false,
			objective: '',
			type: '',
		});
		setChecked({});
		removeLocalStorageItem('originalData');
		getOkrStatusList(`organisationId=${userDetail && userDetail.organisationId}`);
		if (cycleId !== 0) {
			getAlignmentData();
		} else {
			enqueueSnackbar('Organizational cycle Id is incorrect', {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}
		return () => {
			resetAlignment();
			updateStatus();
		};
	}, [history.location]);

	/** find by id */
	const getObjectiveByObjectiveId = (id) => {
		const result = findById(id)(data);
		return result;
	};

	useEffect(() => {
		const { state } = history?.location;
		if (alignStatus === 'success') {
			if (alignResult && alignResult.myGoalOkrResponses && alignResult.myGoalOkrResponses.length > 0) {
				if (state && state.objective) {
					updateAlignmentList(
						alignResult.myGoalOkrResponses.filter((item) => item.goalObjectiveId === state.objective?.goalObjectiveId)
					);
				} else {
					updateAlignmentList(alignResult.myGoalOkrResponses);
				}
			}

			if (alignResult && alignResult.myGoalOkrResponses && alignResult.myGoalOkrResponses.length === 0) {
				setData([]);
				setDataFound(true);
			}
			if (currentUser) {
				setOpenDialog(true);
				setTimeout(() => {
					setOpenDialog(false);
				}, 3000);
			}
		} else if (alignStatus === 'error') {
			enqueueSnackbar('Internal server error, Problem while fetching data from sever ', {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}
	}, [alignStatus]);

	const getAlignmentData = () => {
		removeLocalStorageItem('alignment_scale');
		setData([]);
		setOpenKeyResult({
			open: false,
			objective: '',
			type: '',
		});
		setChecked({});
		removeLocalStorageItem('originalData');
		const data = `empId=${userDetail && userDetail.employeeId}&cycle=${cycleId}&orgId=${
			userDetail && userDetail.organisationId
		}&year=${selectedYear}`;
		getAlignmentList(data);
		try {
			const dimensions = treeRef?.current?.getBoundingClientRect();
			setTranslate({
				x: dimensions && dimensions.width ? dimensions.width / 2 - 150 : 500,
				y: -300,
			});
		} catch (e) {}
	};

	const updateAlignmentList = (arr) => {
		const minAlignLevel = arr[0].alignLevel;
		// const list = arr.map((item) => {
		// 	if (item.employeeId === userDetail.employeeId) {
		// 		item.isCurrent = true;
		// 	} else {
		// 		item.isCurrent = false;
		// 	}
		// 	if (item.isAssigned && item.contributors.length > 0) {
		// 		item.isChild = true;
		// 	}
		// 	if (item.importedId !== 0) {
		// 		item.isParent = true;
		// 	}

		// 	item.type = 'okr';

		// 	return item;
		// });
		const tree = clone(toAlignGoalTree(arr));
		if (minAlignLevel < 0) {
			const addParentNode = clone(tree).filter((item) => item.alignLevel > minAlignLevel);
			const updatedList = addParentNode.map((item) => {
				const diff = Math.abs(minAlignLevel) - Math.abs(item.alignLevel);

				if (diff > 0) {
					const parent = [...Array(diff)].map((i, index) => {
						const d = { name: 'parent', id: index + 1, parentId: index };
						if (index === diff - 1) {
							d.children = [{ ...item }];
						}
						return d;
					});
					const pTree = toAlignTree(parent);
					item.parent = { ...pTree[0] };
				}
				return item.parent;
			});
			console.log(updatedList, tree);
			setData([...tree.filter((item) => item.alignLevel <= minAlignLevel), ...updatedList]);
		} else {
			setData(tree);
		}
		console.log(data);

		// setData(list);
		// if (prevData.length > 0) {
		// 	prevData = [...clone(data)];
		// }
		// setTransitionDuration(50);
	};

	const getChildOrParent = async (item, type, isExpand) => {
		//
		removeLocalStorageItem('originalData');
		if (!isExpand) {
			// item.children = [];
			let isAligned = false;
			let objId = item.goalObjectiveId;

			if (item.importedId !== 0 && type === 'parent') {
				objId = item.importedId;
				isAligned = true;
			}
			const param = `objId=${objId}&cycle=${cycleId}&orgId=${
				userDetail && userDetail.organisationId
			}&year=${selectedYear}&isAligned=${isAligned}`;
			const response = await getAlignmentObjectivesList(param, type);
			if (item.relationship === '000' || item.employeeId === userDetail.employeeId) {
				item.rootNode = item.goalObjectiveId;
			}
			if (response.data && response.data.entity) {
				const list = response.data.entity.map((ele) => {
					ele.type = 'okr';
					ele.rootNode = item.rootNode;
					if (type === 'parent') {
						ele.parentItem = true;
					} else {
						ele.parentItem = false;
					}
					if (ele.isAssigned && ele.contributors.length > 0 && type !== 'parent') {
						ele.isChild = true;
						ele.isParent = false;
						ele._collapsed = false;
					} else if (isAligned && ele.importedId !== 0 && type === 'parent') {
						ele.isChild = false;
						ele.isParent = true;
						ele._collapsed = false;
					}
					return ele;
				});
				if (item.isAssigned && type === 'children') {
					if ((item.children || item._children) && item._children.length > 0) {
						const index = Math.round((list.length - 1) / 2);
						const parentNodeItem = item._children.filter((item) => item.parentItem);
						list.splice(index, 0, { ...parentNodeItem[0] });
						item.children = [...list];
					} else {
						item.children = [...list];
					}

					item.showKr = false;
					item.childOpen = true;
					item._collapsed = false;
					updateAlignmentList(data, item, list, type);
				}
				if (item.importedId !== 0 && type === 'parent') {
					if (list && list.length > 0) {
						item.parentOpen = true;
						item._collapsed = false;
						const revList = list;
						const parentTree = revList.length > 1 ? toAlignTree(revList) : revList;
						if ((item.children || item._children) && item._children.length > 0) {
							let childNodeItem = [];
							if (item.showKr) {
								childNodeItem = item._children ? item._children.filter((items) => items.type === 'kr') : [];
							} else {
								childNodeItem = item._children.filter((item) => !item.parentItem);
							}
							const index = Math.round((childNodeItem.length - 1) / 2);
							childNodeItem.splice(index, 0, { ...parentTree[0] });
							item.children = [...childNodeItem];
						} else {
							item.children = [...parentTree];
						}

						updateAlignmentList(data, item, list, type);
					}
				}
				setCallZoom(true);
			}
		} else {
			if (type === 'parent') {
				item.parentOpen = false;
				if (item._children) {
					if (item.showKr) {
						item._children = item._children.filter((item) => item.type === 'kr');
						item.children = item._children;
					} else {
						item._children = item._children.filter((item) => !item.parentItem);
						item.children = item._children;
					}
				}
			} else if (type === 'children') {
				item.childOpen = false;
				item.showKr = false;
				if (item._children) {
					item._children = item._children.filter((item) => item.parentItem);
					item.children = item._children;
				}
			}
			updateAlignmentList(data, item, []);
			setCallZoom(true);
		}
	};

	const [openKeyResult, setOpenKeyResult] = useState({
		open: false,
		objective: '',
		type: '',
	});

	const openAddKeyResult = (e, open, okr, type, okrType, id) => {
		setCallZoom(false);
		setOpenKeyResult({ open, objective: { ...okr }, type, okrType, id });
	};

	const sendUnlockRequest = () => {
		setModalProps({
			open: true,
			message: `Are you sure you want to send a request for editing the objectives to your Manager?`,
			unlockRequest: true,
		});
	};

	const handleDeleteObjective = (id, type, objective) => {
		let idToDelete = id;
		let message = `Are you sure you want to delete the ${type === 'okr' ? 'Objective' : 'Key Result'}?`;
		if (type === 'kr') {
			const findKrLength = objective.myGoalsDetails.length;
			if (findKrLength === 1) {
				message =
					'Its the only key result aligned to this objective, if you delete this. Objective will also be deleted. Are you still want to delete this objective';
				idToDelete = objective.goalObjectiveId;
			}
		}
		setModalProps({
			open: true,
			message,
			id: idToDelete,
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
						data = `goalType=1&goalId=${modalProps.id}&employeeId=${userDetail && userDetail.employeeId}`;
					} else {
						message = 'Key Result';
						data = `goalType=2&goalId=${modalProps.id}&employeeId=${userDetail && userDetail.employeeId}`;
					}
					setModalProps({ open: false, message: '' });
					const response = await props.deleteObjective(data);
					if (response.data.status === 200) {
						enqueueSnackbar(`${message} deleted successfully`, {
							variant: 'success',
							autoHideDuration: 5000,
						});
						getAlignmentData();
					} else {
						enqueueSnackbar(`Problem while deleting ${message}`, {
							variant: 'error',
							autoHideDuration: 5000,
						});
					}
				} catch (err) {
					enqueueSnackbar(`Some error occurred`, {
						variant: 'error',
						autoHideDuration: 5000,
					});
				}
			} else if (modalProps.unlockRequest) {
				const data = {
					year: selectedYear,
					cycle: cycleId,
					employeeId: userDetail && userDetail.employeeId,
				};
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
				} catch (err) {
					enqueueSnackbar(`Problem while raising Unlock request`, {
						variant: 'error',
						autoHideDuration: 5000,
					});
				}
			}
		}
		setModalProps({ open: false, message: '' });
	};

	const handleChange = (e, obj) => {
		e.preventDefault();

		if (prevData.length === 0) {
			prevData = [...clone(data)];
		}
		if (checked.id !== obj.goalObjectiveId) {
			setChecked({ isOpen: true, nodeData: obj, id: obj.goalObjectiveId });
			if (!obj.parentItem) {
				let dataForKeyResult = [];
				dataForKeyResult = [...data];
				const updated = dataForKeyResult.map(function iter(item) {
					if (item.goalObjectiveId === obj.goalObjectiveId) {
						item.showKr = true;
						item.highlight = true;
						item._collapsed = false;

						item.children = [...item.myGoalsDetails].map((keys) => {
							keys.type = 'kr';
							keys.dueCycle = obj.dueCycle;
							keys.isCurrent = obj.isCurrent;
							keys.objectiveId = obj.goalObjectiveId;
							keys._collapsed = false;
							return keys;
						});
						if (item.parentOpen) {
							const index = Math.round((item.myGoalsDetails.length - 1) / 2);
							const parentNodeItem = item._children.filter((item) => item.parentItem);
							item.children.splice(index, 0, { ...parentNodeItem[0] });
						}
					} else {
						if (item.showKr || (item._children && item._children.findIndex((el) => el.goalKeyId) > -1)) {
							item.showKr = false;
							item.children = [];
							item._children = [];
							item._collapsed = true;
						}
					}
					Array.isArray(item._children) && item._children.map(iter);
					return item;
				});
				setData(updated);
				setCallZoom(true);
			} else {
				obj.showKr = true;
				obj._children = [...obj.myGoalsDetails].map((keys) => {
					keys.type = 'kr';
					keys.dueCycle = obj.dueCycle;
					keys.isCurrent = obj.isCurrent;
					keys.objectiveId = obj.goalObjectiveId;
					keys._collapsed = false;
					return keys;
				});
				obj.children = obj._children;
				setData([{ ...obj }]);
				setCallZoom(true);
			}
		} else {
			setChecked({ isOpen: false, nodeData: {}, id: 0 });
			obj.showKr = false;
			obj.highlight = false;
			const original = clone(prevData);
			const goalKeyIds = original.map(function iter(items) {
				if (items.goalObjectiveId === obj.goalObjectiveId && !obj.parentItem) {
					items.childOpen = false;
					if (items.parentOpen && items._children) {
						items.children = items._children.filter((item) => item.parentItem);
					} else {
						items.children = [];
						items._children = [];
					}
					items.showKr = false;
					items.highlight = false;
				}
				Array.isArray(items.children) && items.children.map(iter);
				return items;
			});
			setData(goalKeyIds);
			prevData = [];
			setCallZoom(true);
		}
	};

	const updateObjectiveSlider = (newOkr, id, value) => {
		const updatedList = data.map((okr) => {
			if (okr.goalObjectiveId === newOkr.goalObjectiveId) {
				let progressKeys = 0;
				okr.myGoalsDetails.map((kr) => {
					if (kr.goalKeyId === id) {
						kr.score = value;
					}
					progressKeys = progressKeys + parseInt(kr.score);
					return kr;
				});
				okr.score = progressKeys / okr.myGoalsDetails.length;
			}
			return okr;
		});
		setData(updatedList);
	};

	const locateMe = () => {
		let dataForKeyResult = [];
		const user = JSON.parse(getLocalStorageItem('userDetail'));
		dataForKeyResult = [...data];
		const updated = dataForKeyResult.map(function iter(item) {
			if (user && item.employeeId === user.employeeId && !item.locateMe) {
				item.locateMe = true;
			} else {
				item.locateMe = false;
			}
			Array.isArray(item.children) && item.children.map(iter);
			Array.isArray(item._parent) && item._parent.map(iter);
			return item;
		});

		setData(updated);
	};

	/*====== Dialog show ===== */
	const [openDialog, setOpenDialog] = useState(false);
	const handleDialogClose = () => {
		setOpenDialog(false);
	};
	/*==========================*/
	return (
		<Fragment>
			{currentUser && (
				<Dialog
					className='search-dialog'
					open={openDialog}
					onClose={handleDialogClose}
					aria-labelledby='responsive-dialog-title'
				>
					<DialogContent>
						<DialogContentText>
							{currentUser ? `You are watching ${currentUser.firstName} ${currentUser.lastName}'s Goals Map ` : ''}
							<Button autoFocus onClick={handleDialogClose} color='primary'>
								<CancelIcon />
							</Button>
						</DialogContentText>
					</DialogContent>
				</Dialog>
			)}
			{alignStatus === 'success' && (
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
			)}

			<div className='alignment-map-area'>
				{data && data.length > 0 ? (
					<Fragment>
						<AlignmentTree
							ref={treeRef}
							data={[{ name: 'parent', children: [...data] }]}
							allowForeignObjects
							nodeLabelComponent={{
								render: <MyNode {...props} />,
							}}
							translate={translate}
							orientation={'vertical'}
							nodeSvgShape={{
								shape: 'none',
							}}
							nodeSize={{ x: 300, y: 450 }}
							separation={{ siblings: 1.1, nonSiblings: 1.1 }}
							styles={{
								links: {
									stroke: '#39A3FA',
									strokeWidth: 2,
								},
							}}
							transitionDuration={transitionDuration}
							initialDepth={1}
							getChildOrParent={getChildOrParent}
							alignResult={alignResult}
							handleDeleteObjective={handleDeleteObjective}
							openAddKeyResult={openAddKeyResult}
							handleChange={handleChange}
							checked={checked}
							updateObjectiveSlider={updateObjectiveSlider}
							getObjectiveByObjectiveId={getObjectiveByObjectiveId}
							useCollapseData={true}
							pathFunc={'diagonal'}
							resetFeedback={props.resetFeedback}
							locateMe={locateMe}
							currentUser={currentUser}
							callZoom={callZoom}
							{...props}
						/>
						{/**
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
								updateObjectiveSlider={updateObjectiveSlider}
								getObjectiveByObjectiveId={getObjectiveByObjectiveId}
							/>
						 */}
					</Fragment>
				) : (
					dataFound && (
						<div className='inner-wrapper' id='custom-scroll'>
							<div className='welcome-content'>
								<div align='center'>
									<AlignmentImage />
									<Typography variant='h2'>A good objective alignment goes a long way!</Typography>
									<Typography>Start adding contributors to see your focused goal map</Typography>
								</div>
							</div>
						</div>
					)
				)}
				{data && data.length > 0 && (
					<div className='scroll-drag-info'>
						<Typography variant='body2'>Scroll to zoom In/Out</Typography>
						<Typography variant='body2'>Drag to move view Left/Right</Typography>
					</div>
				)}
			</div>
			{modalProps.open && (
				<AlertDialog
					module='myGoal'
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Fragment>
	);
}
