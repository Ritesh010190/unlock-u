/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState, Fragment, useRef } from 'react';
import { useSnackbar } from 'notistack';
import clone from 'clone';
import { Typography, Button, Dialog, DialogContent, DialogContentText } from '@material-ui/core';
import { getLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';
import { useHistory } from 'react-router-dom';
import AlignmentImage from '../../images/alignment-bg.svg';
import { CancelIcon } from '../../config/svg/Action';
import AlignmentTree from '../ChartD3/AlignmentTree';
import MyGoalHead from '../MyGoal/MyGoalsHead';
import MyNode from './Node';
import AlertDialog from '../Common/Dialog';
import { getQuarterStartEnd, findById, toAlignTree, toAlignGoalTree } from '../../config/utils';
import '../../styles/alignment.scss';
import { useTranslation } from 'react-i18next';
import { ALIGNMENT_MAP } from '../../config/app-url';
import { AnimatedIcon } from '../Common/AnimatedIcon';

export let prevData = [];
export default function AlignmentMap(props) {
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const {
		alignResult,
		getAlignmentList,
		getAlignmentGraphList,
		resetAlignment,
		addGoalsStatus,
		resetFeedback,
		askFeedbackStatus,
		giveFeedbackStatus,
		commentFeedbackStatus,
		resetOkr,
		getOkrStatusList,
		alignStatus,
		updateStatus,
		updateAlignmentStatus,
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
	const [transitionDuration, setTransitionDuration] = useState(10);
	const [showText, setShowText] = useState(true);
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
		if (commentFeedbackStatus === 'success') {
			enqueueSnackbar(t('commentAddedSuccess'), {
				variant: 'success',
				autoHideDuration: 3000,
			});
		} else if (commentFeedbackStatus === 'error') {
			enqueueSnackbar(t('errorAddingComment'), {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}
	}, [commentFeedbackStatus]);

	useEffect(() => {
		if (addGoalsStatus === 'success') {
			enqueueSnackbar(t('goalAddedSuccess'), {
				variant: 'success',
				autoHideDuration: 3000,
			});
		} else if (addGoalsStatus === 'error') {
			enqueueSnackbar(t('goalAddedFail'), {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}
	}, [addGoalsStatus]);

	useEffect(() => {
		prevData = [];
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
			enqueueSnackbar(t('orgCycleInvalid'), {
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
		if (alignStatus === 'success') {
			updateAlignmentStatus();

			if (alignResult && alignResult.myGoalOkrResponses && alignResult.myGoalOkrResponses.length > 0) {
				updateStatus();
				updateAlignmentList(alignResult.myGoalOkrResponses);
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
			enqueueSnackbar(t('internalServerError'), {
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

		if (history.location.pathname !== ALIGNMENT_MAP) {
			const data = `emailId=kriti.malhotra@infoprolearning.com`;
			getAlignmentGraphList(data);
		} else {
			const data = `empId=${userDetail && userDetail.employeeId}&cycle=${cycleId}&orgId=${
				userDetail && userDetail.organisationId
			}&year=${selectedYear}`;
			getAlignmentList(data);
		}
		try {
			const dimensions = treeRef?.current?.getBoundingClientRect();
			setTranslate({
				x: dimensions && dimensions.width ? dimensions.width / 2 - 150 : 500,
				y: 20,
			});
		} catch (e) {}
	};

	const getMinY = (data) => data.reduce((min, p) => (p.alignLevel < min ? p.alignLevel : min), data[0].alignLevel);

	const updateAlignmentList = (arr) => {
		const minAlignLevel = getMinY(arr); //arr[0].alignLevel;
		const { state } = history?.location;

		const tree = toAlignGoalTree(arr, state);

		if (minAlignLevel < 0) {
			const addParentNode = tree.filter((item) => item.alignLevel > minAlignLevel);
			const updatedList = addParentNode.map((item, indexVal) => {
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
					item = { ...pTree[0] };
				}
				return item;
			});
			setData([...tree.filter((item) => item.alignLevel <= minAlignLevel), ...updatedList]);
		} else {
			setData(tree);
		}
	};

	const [openKeyResult, setOpenKeyResult] = useState({
		open: false,
		objective: '',
		type: '',
	});

	const openAddKeyResult = (e, open, okr, type, okrType, id) => {
		setTransitionDuration(0);
		setOpenKeyResult({ open, objective: { ...okr }, type, okrType, id });
	};

	const sendUnlockRequest = () => {
		setTransitionDuration(0);
		setModalProps({
			open: true,
			message: t('request4Editing'),
			unlockRequest: true,
		});
	};

	const handleDeleteObjective = (id, type, objective) => {
		let idToDelete = id;
		let message = t('deleteConfirmationForAlignment', {
			type: `${type === 'okr' ? t('objective') : t('keyResultTab')}`,
		});
		if (type === 'kr') {
			const findKrLength = objective.myGoalsDetails.length;
			if (findKrLength === 1) {
				message = t('onlyKrMsg');
				// idToDelete = objective.goalObjectiveId;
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
					let message = t('okr');
					if (modalProps.type === 'okr') {
						message = t('objective');
						data = `goalType=1&goalId=${modalProps.id}&employeeId=${userDetail && userDetail.employeeId}&status=1`;
					} else {
						message = t('keyResultTab');
						data = `goalType=2&goalId=${modalProps.id}&employeeId=${userDetail && userDetail.employeeId}&status=1`;
					}
					setModalProps({ open: false, message: '' });
					const response = await props.deleteObjective(data);
					if (response.data.status === 200) {
						enqueueSnackbar(t('deletedMessage', { message: `${message}` }), {
							variant: 'success',
							autoHideDuration: 5000,
						});
						getAlignmentData();
					} else {
						enqueueSnackbar(t('deletedMessageFail', { message: `${message}` }), {
							variant: 'error',
							autoHideDuration: 5000,
						});
					}
				} catch (err) {
					enqueueSnackbar(t('someErrorOccurred'), {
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
						enqueueSnackbar(t('unlockRequestRaised'), {
							variant: 'success',
							autoHideDuration: 5000,
						});
					} else {
						enqueueSnackbar(t('unlockRequestFail'), {
							variant: 'error',
							autoHideDuration: 5000,
						});
					}
				} catch (err) {
					enqueueSnackbar(t('unlockRequestFail'), {
						variant: 'error',
						autoHideDuration: 5000,
					});
				}
			}
		}
		setModalProps({ open: false, message: '' });
	};

	const updatePrevData = (data, node) => {
		if (node) {
			const resp = alignResult.myGoalOkrResponses.find((item) => item.goalObjectiveId === node.goalObjectiveId);
			if (resp) {
				resp.parentOpen = node.parentOpen;
			}
		}
		prevData = clone([...data]);
		setData(data);
	};

	const handleChange = (e, obj) => {
		e.preventDefault();
		setShowText(false);
		setTransitionDuration(0);

		if (prevData.length === 0) {
			updatePrevData(data);
		}
		if (checked.id !== obj.goalObjectiveId) {
			setChecked({ isOpen: true, nodeData: obj, id: obj.goalObjectiveId });
			if (!obj.parentItem) {
				let dataForKeyResult = [];
				dataForKeyResult = [...data];
				const updated = dataForKeyResult.map(function iter(item) {
					if (item.goalObjectiveId === obj.goalObjectiveId) {
						if (item.parent) {
							item.parent._collapsed = false;
						}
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
						item._children = item.children;
					} else {
						if (item.showKr || (item._children && item._children.findIndex((el) => el.goalKeyId) > -1)) {
							item.showKr = false;
							item._collapsed = true;
							item.highlight = false;
							item.children = item._children_okr ? item._children_okr : [];
							item._children = item.children;
						}
					}
					if (Array.isArray(item.children)) {
						item.children.map(iter);
					} else {
						item._children && item._children.map(iter);
					}
					return item;
				});
				setData(updated);
			} else {
				obj.showKr = true;
				obj.children = [...obj.myGoalsDetails].map((keys) => {
					keys.type = 'kr';
					keys.dueCycle = obj.dueCycle;
					keys.isCurrent = obj.isCurrent;
					keys.objectiveId = obj.goalObjectiveId;
					return keys;
				});
				setData([{ ...obj }]);
			}
		} else {
			obj.showKr = false;
			obj.highlight = false;

			const original = clone(prevData).map(function iter(item) {
				if (item.goalObjectiveId === obj.goalObjectiveId) {
					item.showKr = false;
					if (!obj.parentItem) {
						item._collapsed = obj._collapsed;
					}
					item.children = obj._children_okr ? [...obj._children_okr] : [];
					item._children = item.children;
				} else {
					if (item._children && item._children.findIndex((el) => el.goalKeyId) > -1) {
						item.showKr = false;
						item._collapsed = true;
						item.highlight = false;
						item.children = item._children_okr ? item._children_okr : [];
						item._children = item.children;
					}
				}

				if (Array.isArray(item.children)) {
					item.children.map(iter);
				} else {
					item._children && item._children.map(iter);
				}
				return item;
			});
			setData(original);
			setChecked({ isOpen: false, nodeData: {}, id: 0 });

			prevData = [];
		}
	};

	const updateObjectiveSlider = (newOkr, id, value) => {
		const updatedList = data.map(function iter(okr) {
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
			if (Array.isArray(okr.children)) {
				okr.children.map(iter);
			}
			return okr;
		});
		setData(updatedList);
	};

	const locateMe = () => {
		setTransitionDuration(0);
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
							{currentUser ? t('watchingGoal', { name: `${currentUser.firstName} ${currentUser.lastName}` }) : ''}
							<Button autoFocus onClick={handleDialogClose} color='primary'>
								<CancelIcon />
							</Button>
						</DialogContentText>
					</DialogContent>
				</Dialog>
			)}
			{alignResult && alignResult.myGoalOkrResponses && (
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
					setTransitionDuration={setTransitionDuration}
				/>
			)}

			<div className='goal-map-area' ref={treeRef}>
				{data && data.length > 0 ? (
					<Fragment>
						<AlignmentTree
							initialDepth={1}
							useCollapseData={true}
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
							alignResult={alignResult}
							handleDeleteObjective={handleDeleteObjective}
							openAddKeyResult={openAddKeyResult}
							handleChange={handleChange}
							checked={checked}
							updateObjectiveSlider={updateObjectiveSlider}
							getObjectiveByObjectiveId={getObjectiveByObjectiveId}
							pathFunc={'diagonal'}
							resetFeedback={props.resetFeedback}
							locateMe={locateMe}
							currentUser={currentUser}
							transitionDuration={transitionDuration}
							updatePrevData={updatePrevData}
							setTransitionDuration={setTransitionDuration}
							showText={showText}
							setShowText={setShowText}
							t={t}
							{...props}
						/>
					</Fragment>
				) : (
					dataFound && (
						<div className='inner-wrapper' id='custom-scroll'>
							<div className='welcome-content'>
								<div align='center'>
									<AnimatedIcon
										className=''
										width='519'
										type='image/svg+xml'
										alt='Alignment'
										imagePath={AlignmentImage}
									/>
									<Typography variant='h2'>{t('noDataAlignmentPrimary')}</Typography>
									<Typography>{t('noDataAlignmentSecondary')}</Typography>
								</div>
							</div>
						</div>
					)
				)}
				{data && data.length > 0 && (
					<div className='scroll-drag-info'>
						<Typography variant='body2'>{t('scrollZoomLabel')}</Typography>
						<Typography variant='body2'>{t('dragToMoveView')}</Typography>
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
