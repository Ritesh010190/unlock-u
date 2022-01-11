import { Box, IconButton, Tooltip, Typography } from '@material-ui/core';
import React from 'react';
import '../../../../styles/alignmentMap.scss';
import OKRFlag from '../../../../images/okrFlag.svg';
import { IndividualSmallIcon, PrivateIcon } from '../../../config/svg/CommonSvg';
import krFlag from '../../../../images/krFlag.svg';
import CircularProgress from '../../OkrAction/CircularProgress';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import { Enums } from '../../../config/enums';
import { getMonthDate } from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { OkrPopperMenu } from '../../OkrAction/OkrPopperMenu';
import { GoalAttributes } from '../AlignmentListing/GoalAttributes';
import { getDifferenceBetweenDates } from '../../../config/utils';
import { OkrProgressBar } from '../../OkrAction/OkrProgressBar';
import moment from 'moment';
import { getLocalStorageItem } from '../../../services/StorageService';
import AlertDialog from '../../Common/Dialog';
import StandaloneCard from '../AlignmentListing/StandaloneCard';
import { DiagramJsonHelper } from './diagram-json-helper';
import { ListTooltip } from '../../OkrAction/ListTooltip';
import { Collapse } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import { checkPermission } from '../../../config/rolePermission';
import { editOkrs } from '../../Admin/AdminConstant';

export class DiagramTemplateHelper {
	props: any;
	userDetail: any;
	keyAttribute: any = {};
	keyRes: boolean = false;
	public dataUpdated: any = {};
	defaultGaolDateError = { error: '', helperText: '', type: '' };
	showKr: boolean = false;
	goalAttrDateError: any = this.defaultGaolDateError;
	snackbarProps: any = {};
	keyData: any = {};
	defaultKRDateError: any = { error: '', helperText: '', type: '' };
	krAttrDateError: any = this.defaultKRDateError;
	year: any;
	krLoader: boolean = false;
	objectiveDetail: any;
	okr: any;
	modalPropsKR: any = { open: false, type: '', message: '' };
	goalsAttribute: any = {};
	openObjectAttribute: boolean = false;
	loader: boolean = false;
	isSaveDisabled: boolean = true;
	constructor(properties: any) {
		this.props = properties;
		this.dataUpdated = {};
		this.objectiveDetail = {
			...this.props.goalDetailObject,
			myGoalsDetails: [{ ...this.props.keyDetailObject }],
		};
		this.userDetail = JSON.parse(getLocalStorageItem('userDetail') || '{}');
		this.year = getLocalStorageItem('currentYear');
	}
	public getTemplate(node: any) {
		let okr = node.data;

		let nodeTemplate = null;
		if (node.id.indexOf('okrFirstRow') >= 0) {
			nodeTemplate = getFirstRowTemplate(node.data, this);
		} else if (node.id.indexOf('okrKrItem') >= 0) {
			nodeTemplate = getKrItemTemplate(node.data, this);
		} else if (node.id.indexOf('_contributorIcon') >= 0) {
			nodeTemplate = getContributorIconTemplate(node.data);
		} else if (node.id.indexOf('_sourceIcon') >= 0) {
			nodeTemplate = getSourceIconTemplate(node.data);
		} else if (node.data && node.data.objectiveType === 2) {
			nodeTemplate = (
				<StandaloneCard
					{...this.props}
					data={node}
					userDetail={this.props.userDetail}
					handleDeleteOkr={this.props.handleDeleteOkr}
					setOpenDrawer={this.props.setOpenDrawer}
					setModalProps={this.props.setModalProps}
					updateProgress={this.props.updateProgress}
					showEditLoader={this.props.showEditLoader}
				/>
			);
		}
		return nodeTemplate;
	}
	setIsSaveDisabled(value: boolean) {
		this.isSaveDisabled = value;
	}
	setLoader(value: boolean) {
		this.loader = value;
	}
	setOpenObjectAttribute(value: boolean) {
		this.openObjectAttribute = value;
	}
	setGoalsAttribute(value: any) {
		this.goalsAttribute = value;
	}
	setmodalPropsKR(value: any) {
		this.modalPropsKR = value;
	}
	setObjectiveDetail(value: any) {
		this.objectiveDetail = value;
	}
	setKrLoader(value: any) {
		this.krLoader = true;
	}
	setKRAttrDateError(value: any) {
		this.krAttrDateError = value;
	}
	setKeyData(value: any) {
		this.keyData = value;
	}
	setSnackbarProps(value: any) {
		this.snackbarProps = value;
	}
	setKeyAttribute(value: any) {
		this.keyAttribute = value;
	}
	setKeyRes(value: boolean) {
		this.keyRes = value;
	}
	setdataUpdated(value: any) {
		this.dataUpdated(value);
	}
	setShowKr(value: boolean) {
		this.showKr = value;
	}
	setGaolAttrDateError(value: any) {
		this.goalAttrDateError = value;
	}
	handleAcceptDeclineClick = (open: Boolean, okr: any, kr: any, type: String, KRType: String) => {
		let t = this.props.t;
		if (okr.objectiveId > 0) {
			Promise.allSettled([
				this.props.getOkrDetail(okr.objectiveId),
				this.props.getKrDetail(kr[DiagramJsonHelper.bindProps.krId]),
			]).then((response: any) => {
				if (response) {
					let getOKRDetail =
						Boolean(response) && response.length && response[0] && response[0].value ? response[0].value : '';
					let getKRDetail =
						Boolean(response) && response.length && response[1] && response[1].value ? response[1].value : '';
					if (getOKRDetail.status === 200 && getKRDetail.status === 200) {
						if (getKRDetail.data.entity.krStatusId === Enums.KR_STATUS_PENDING) {
							this.props.setOpenDrawer({
								open: true,
								okr: getOKRDetail.data.entity,
								kr: getKRDetail.data.entity,
								type: type,
								KRType: 'WithParent',
							});
						} else {
							this.props.setModalProps({
								open: true,
								type: 'AcceptKR',
								message: t('actionAlreadyTaken'),
								module: 'user',
								isCancel: true,
							});
						}
					}
				}
			});
		}
	};
	handleKRClick = async (krObj: any, okrObj: any) => {
		let okrs = JSON.parse(JSON.stringify(this.props.listOkrResult));
		let currentORK = okrs.myGoalOkrResponses.filter((item: any) => item.goalObjectiveId === okrObj.objectiveId);
		let getKR = currentORK[0].myGoalsDetails.filter(
			(kr: any) => kr.goalKeyId === krObj[DiagramJsonHelper.bindProps.krId]
		);
		let obj = {
			kr: getKR[0],
			okr: currentORK[0],
			actionType: 'editKR',
			goalDetail: {},
			showAttributeDrawer: true,
		};
		getKR[0] = {
			...getKR[0],
			contributors: getKR[0].contributors.filter(
				(item: any) => !item.isSource && item.employeeId !== this.userDetail.employeeId
			),
		};
		this.setKeyRes(true);
		this.setKeyAttribute(getKR[0]);
		this.setdataUpdated(obj);
	};
	handleDrawerClose = async (_event: any, type: String) => {
		this.setShowKr(false);
		this.setGaolAttrDateError(this.defaultGaolDateError);
		let keyAttribute = this.keyAttribute;
		let t = this.props.t;
		if (type === 'save') {
			this.setSnackbarProps({});
			const datesDifferenceInDays = moment(
				new Date(keyAttribute.startDate ? keyAttribute.startDate : this.keyData?.startDate || new Date())
			).isAfter(new Date(keyAttribute.dueDate ? keyAttribute.dueDate : this.keyData.dueDate || new Date()), 'days');
			if (Boolean(datesDifferenceInDays)) {
				this.setGaolAttrDateError({
					error: t('startDateDueDateError'),
					helperText: t('startDateDueDateError'),
					type: 'dueDate',
				});
			} else {
				let year = this.year;
				const { showAttributeDrawer, actionType } = this.dataUpdated || {};
				if (showAttributeDrawer && actionType === 'editKR') {
					const data = { ...keyAttribute, year };
					if (this.validateAddKRForm(data)) {
						this.setKrLoader(true);
						const response = await this.props.updateKrAttributes(data);
						if (response && response.data && response.data.status === 200) {
							this.setSnackbarProps({ show: true, message: response?.data?.messageList?.Result, variant: 'success' });
							this.setKrLoader(false);
							this.props.setGoalDetail({});
							this.setdataUpdated({});
							this.setShowKr(false);
							this.props.fetchOkr();
							this.props.getAlignmentData();
						} else {
							this.setSnackbarProps({ show: true, message: response?.data?.messageList, variant: 'error' });
							this.setKrLoader(false);
						}
						this.setKRAttrDateError(this.defaultKRDateError);
						this.props.setOpenDrawer(false);
						this.setKeyAttribute({});
					}
				} else {
					if (this.validateAddKRForm(keyAttribute)) {
						let dataUpdated = this.dataUpdated;
						if (showAttributeDrawer && actionType === 'addNewKr') {
							this.setdataUpdated({ ...dataUpdated, kr: { ...dataUpdated.kr, ...keyAttribute }, saved: true });
							this.setKRAttrDateError(this.defaultKRDateError);
							this.props.setOpenDrawer(false);
							this.setKeyAttribute({});
							this.setShowKr(false);
						} else {
							this.updateFormDetail(this.keyData, '', '', true, keyAttribute);
							this.setKRAttrDateError(this.defaultKRDateError);
							this.props.setOpenDrawer(false);
							this.setKeyAttribute({});
							this.setShowKr(false);
						}
					}
				}
			}
		} else if (type === 'close') {
			if (!this.isKRAttributeUpdated()) {
				this.setmodalPropsKR({
					open: true,
					type: 'editKR',
					message: t('unSavedItemAlert'),
					module: 'user',
					details: { id: '' },
				});
			} else {
				this.setKeyRes(false);
				this.setGoalsAttribute({});
				this.props.setOpenDrawer(false);
			}
		}
	};
	isKRAttributeUpdated = () => {
		let dataUpdated = this.dataUpdated;
		if ((dataUpdated && dataUpdated.actionType === 'editKR') || dataUpdated.actionType === 'addNewKr') {
			const keyDetailsRes = dataUpdated?.okr.assignmentTypeId === 1 ? dataUpdated.okr : dataUpdated.kr;
			return this.checkFormValues(keyDetailsRes);
		} else {
			return this.checkFormValues(this.keyData);
		}
	};

	checkFormValues = (keyData: any) => {
		let keyAttribute = this.keyAttribute;
		return (keyAttribute.startDate && !getDifferenceBetweenDates(keyData.startDate, keyAttribute.startDate)) ||
			(keyAttribute.dueDate && !getDifferenceBetweenDates(keyAttribute.dueDate, keyData.dueDate)) ||
			(keyAttribute.metricId && keyAttribute.metricId !== keyData.metricId) ||
			(keyAttribute.currencyId && keyAttribute.currencyId !== keyData.currencyId) ||
			(keyAttribute.startValue && keyAttribute.startValue !== keyData.startValue) ||
			(keyAttribute.targetValue && keyAttribute.targetValue !== keyData.targetValue) ||
			(keyAttribute?.keyNotes && keyAttribute?.keyNotes !== keyData.keyNotes) ||
			(keyAttribute?.keyDescription && keyAttribute?.keyDescription !== keyData.keyDescription) ||
			(keyAttribute.contributors && keyAttribute.contributors.length !== keyData.contributors.length - 1)
			? false
			: true;
	};
	updateFormDetail = (item: any, key: any, value: any, isKeyData: Boolean, keyAttribute: any) => {
		const { myGoalsDetails } = this.objectiveDetail;
		let updatedDetail = [];
		if (isKeyData) {
			let keyAttribute = this.keyAttribute;
			updatedDetail = myGoalsDetails.map((element: any) => {
				if (element.id === item.id) {
					element.startDate = keyAttribute.startDate ? keyAttribute.startDate : element.startDate;
					element.dueDate = keyAttribute.dueDate ? keyAttribute.dueDate : element.dueDate;
					element.startValue = keyAttribute.startValue ? keyAttribute.startValue : element.startValue;
					element.targetValue = keyAttribute.targetValue ? keyAttribute.targetValue : element.targetValue;
					element.metricId = keyAttribute.metricId ? keyAttribute.metricId : element.metricId;
					element.currencyId = keyAttribute.currencyId ? keyAttribute.currencyId : element.currencyId;
					element.showCurrentTarget = keyAttribute.showCurrentTarget
						? keyAttribute.showCurrentTarget
						: element.showCurrentTarget;
					element.metricName = keyAttribute.metricName ? keyAttribute.metricName : element.metricName;
					element.contributors = keyAttribute.contributors ? keyAttribute.contributors : element.contributors;
					element.keyNotes = keyAttribute.keyNotes ? keyAttribute.keyNotes : element.keyNotes;
					element.keyDescription = keyAttribute.keyDescription ? keyAttribute.keyDescription : element.keyDescription;
					element.isNewKey = false;
				}
				return element;
			});
		} else {
			updatedDetail = myGoalsDetails.map((element: any) => {
				if (element.id === item.id) {
					if (key === 'keyDescription' || key === 'dueDate') {
						element.isTyped = true;
						element.isNewKey = false;
					}
					element[key] = value;
				} else {
					element.isTyped = false;
				}
				return element;
			});
		}

		this.setObjectiveDetail({ ...this.objectiveDetail, isTyped: false, myGoalsDetails: updatedDetail });
		// if (key === 'keyDescription' || key === 'dueDate') {
		// 	getCallAutoSave({ ...objectiveDetail, isTyped: false, myGoalsDetails: updatedDetail });
		// }
	};
	validateAddKRForm = (formData: any) => {
		let t = this.props.t;
		if (formData?.metricId === Enums.ONE || formData?.metricId === Enums.TWO || formData?.metricId === Enums.THREE) {
			if (formData.startValue === formData.targetValue) {
				this.setKRAttrDateError({
					error: t('startCurrentSameError'),
					helperText: t('startCurrentSameError'),
					type: 'targetValue',
				});
				return false;
			}
		}
		if (formData.keyDescription === '') {
			this.setKRAttrDateError({
				error: t('keyResultError'),
				helperText: t('keyResultError'),
				type: 'keyDescription',
			});
			return false;
		} else if (formData.keyDescription.trim() === '') {
			this.setKRAttrDateError({
				error: t('keyResultError'),
				helperText: t('keyResultError'),
				type: 'keyDescription',
			});
			return false;
		}
		return true;
	};
	handleKebabClick = (kr: any, type: any) => {
		// let krDlt = okr.filter((item:any ) => item.goalObjectiveId)
		if (type === 2) {
			this.setKeyData(this.okr);
		} else if (type === 4) {
			this.setKeyData(kr);
		}
	};
	isGoalAttributeUpdated = () => {
		let objectiveDetail = this.objectiveDetail;
		let isSaveDisabled = this.isSaveDisabled;
		let goalsAttribute = this.goalsAttribute;
		return objectiveDetail &&
			!isSaveDisabled &&
			((goalsAttribute.objectiveDescription &&
				objectiveDetail.objectiveDescription !== goalsAttribute.objectiveDescription) ||
				objectiveDetail.name !== goalsAttribute.name ||
				objectiveDetail.isPrivate !== goalsAttribute?.isPrivate ||
				(goalsAttribute.startDate && !getDifferenceBetweenDates(objectiveDetail.startDate, goalsAttribute.startDate)) ||
				(goalsAttribute.endDate && !getDifferenceBetweenDates(goalsAttribute.endDate, objectiveDetail.endDate)))
			? false
			: isSaveDisabled
			? true
			: true;
	};
	validGoalAttributeAlignmentForm = (formAlignData: any) => {
		let t = this.props.t;
		if (!formAlignData.objectiveName) {
			this.setGaolAttrDateError({
				helperText: t('objectiveNameError'),
				type: 'objectiveName',
				error: t('objectiveNameError'),
			});
			return false;
		} else if (formAlignData.objectiveName?.trim() === '') {
			this.setGaolAttrDateError({
				type: 'objectiveName',
				helperText: t('objectiveNameError'),
				error: t('objectiveNameError'),
			});
			return false;
		}
		return true;
	};
	handleCloseObjectiveAttribute = async (event: any, type: String) => {
		this.setShowKr(false);
		this.setGaolAttrDateError(this.defaultGaolDateError);
		let t = this.props.t;
		if (type === 'save') {
			this.setSnackbarProps({});
			let goalsAttribute = this.goalsAttribute;
			let objectiveDetail = this.objectiveDetail;
			const datesDifferenceInDays = moment(
				new Date(goalsAttribute.startDate ? goalsAttribute.startDate : objectiveDetail.startDate || new Date())
			).isAfter(
				new Date(goalsAttribute.endDate ? goalsAttribute.endDate : objectiveDetail.endDate || new Date()),
				'days'
			);
			if (Boolean(datesDifferenceInDays)) {
				this.setGaolAttrDateError({
					error: t('startDateDueDateError'),
					helperText: t('startDateDueDateError'),
					type: 'dueDate',
				});
			} else {
				let goalDetail = this.props.goalDetail;
				if (goalDetail && goalDetail.showAttributeDrawer && goalDetail.actionType === 'editGoal') {
					if (this.validGoalAttributeAlignmentForm(goalsAttribute)) {
						this.setLoader(true);
						const data = { ...goalsAttribute };
						const response = await this.props.updateGoalAttributes(data);
						if (response && response.data && response.data.status === 200) {
							this.setSnackbarProps({ show: true, message: response?.data?.messageList?.Result, variant: 'success' });
							this.setLoader(false);
							this.setIsSaveDisabled(true);
							this.setGaolAttrDateError(this.defaultGaolDateError);
							// setOpenDrawer(false);
							this.setOpenObjectAttribute(false);
							this.setGoalsAttribute({});
							this.props.setGoalDetail({});
							this.props.fetchOkr();
							this.props.getAlignmentData();
						} else if (response && response.data && response.data.status === 400) {
							this.setKrLoader(false);
							const { enqueueSnackbar } = useSnackbar();
							const responseAPI = response.data.messageList;
							const keys = Object.keys(responseAPI);
							const messages = keys.map((item) => responseAPI[item]);
							enqueueSnackbar(`${messages} `, {
								variant: 'error',
								autoHideDuration: 5000,
								TransitionComponent: Collapse,
							});
						}
					}
				} else {
					if (this.validGoalAttributeAlignmentForm(goalsAttribute)) {
						if (goalsAttribute.teamOkrRequests?.length > 0) {
							objectiveDetail.goalTypeId = 1;
						}
						this.setObjectiveDetail({
							...objectiveDetail,
							objectiveName: goalsAttribute.objectiveName
								? goalsAttribute.objectiveName
								: objectiveDetail.objectiveName,
							isPrivate:
								goalsAttribute.isPrivate === false
									? goalsAttribute.isPrivate
									: objectiveDetail.isPrivate
									? objectiveDetail.isPrivate
									: goalsAttribute.isPrivate,
							objectiveDescription: goalsAttribute.objectiveDescription
								? goalsAttribute.objectiveDescription
								: objectiveDetail.objectiveDescription,
							startDate: goalsAttribute.startDate ? goalsAttribute.startDate : objectiveDetail.startDate,
							endDate: goalsAttribute.endDate ? goalsAttribute.endDate : objectiveDetail.endDate,
							myGoalsDetails: goalsAttribute.myGoalsDetails
								? goalsAttribute.myGoalsDetails
								: objectiveDetail.myGoalsDetails,
							teamOkrRequests: goalsAttribute.teamOkrRequests
								? goalsAttribute.teamOkrRequests
								: objectiveDetail.teamOkrRequests,
						});
						this.setIsSaveDisabled(true);
						this.setGaolAttrDateError(this.defaultGaolDateError);
						this.props.setOpenDrawer(false);
						this.setGoalsAttribute({});
					}
				}
			}
		} else if (type === 'close') {
			this.setShowKr(false);
			this.props.setGoalDetail({});
			if (!this.isGoalAttributeUpdated()) {
				this.props.setModalProps({
					open: true,
					type: 'GoalAttr',
					message: t('unSavedItemAlert'),
					module: 'user',
					details: { id: '' },
				});
			} else {
				this.setGoalsAttribute({});
				this.props.setOpenDrawer(false);
				this.props.setOpenDrawer(false);
			}
		}
	};
	handleCloseModal = async (event: any, type: Number) => {
		if (type === 1) {
			this.setmodalPropsKR({ open: false, type: '', message: '', module: '' });
			this.setKeyRes(false);
		} else {
			this.setmodalPropsKR({ open: false, type: '', message: '', module: '' });
		}
	};
	openSettingsDrawer = async () => {
		const okrDtl = await this.props.getOkrDetail(this.okr.objectiveId);
		this.setGoalsAttribute(okrDtl.data.entity);
		this.setOpenObjectAttribute(true);
	};
}
function getKrItemTemplate(data: any, relaxMapContext: any) {
	let context = relaxMapContext.diagramTemplateHelperContext;
	let props = context.props;
	let okr = data.okr;
	context.okr = okr;
	let kr = data.kr;
	let t = props.t;
	let currentUser = props.currentUser;
	let handleDeleteOkr = props.handleDeleteOkr.bind(context);
	let handleAcceptDeclineClick = context.handleAcceptDeclineClick.bind(context);
	let handleKRClick = context.handleKRClick.bind(context);
	let keyAttribute = context.keyAttribute;
	let setKeyAttribute = context.setKeyAttribute.bind(context);
	let keyRes = context.keyRes;
	let dataUpdated = context.dataUpdated;
	let setdataUpdated = context.setdataUpdated.bind(context);
	let handleDrawerClose = context.handleDrawerClose.bind(context);
	let krLoader = context.krLoader;
	let showKr = context.showKr;
	let handleKebabClick = context.handleKebabClick.bind(context);
	let openObjectAttribute = context.openObjectAttribute;
	let objectiveDetail = context.objectiveDetail;
	let modalPropsKR = context.modalPropsKR;
	let handleCloseModal = context.handleCloseModal.bind(context);
	let handleCloseObjectiveAttribute = context.handleCloseObjectiveAttribute.bind(context);
	let isGoalAttributeUpdated = context.isGoalAttributeUpdated;
	let setIsSaveDisabled = context.setIsSaveDisabled.bind(context);
	let setGoalsAttribute = context.setGoalsAttribute.bind(context);
	let goalsAttribute = context.goalsAttribute;
	let goalAttrDateError = context.goalAttrDateError;
	let setGaolAttrDateError = context.setGaolAttrDateError.bind(context);
	return (
		<Box>
			<Box className='alignment-kr kr-list'>
				<Box
					className='kr-item'
					id={`kr_${kr[DiagramJsonHelper.bindProps.krId]}`}
					key={`kr_${kr[DiagramJsonHelper.bindProps.krId]}`}
				>
					{/* {okr?.parent !== '' && (
						<IconButton className='connect-icon connect-icon-link'>
							<LinkIcon />
						</IconButton>
					)} */}
					<Box className='kr-item-col1'>
						<img src={krFlag} alt='kr flag' />
						{kr?.krName.length > 40 ? (
							<Tooltip arrow placement='top' title={kr?.krName}>
								<Typography variant='h4' className='kr-details'>
									{kr?.krName.substring(0, 40)}...
								</Typography>
							</Tooltip>
						) : (
							<Typography variant='h4' className='kr-details'>
								{kr?.krName}
							</Typography>
						)}
					</Box>
					<Box className='kr-item-col2'>
						<OkrProgressBar
							parentOkr={okr}
							okr={kr}
							type={'krAlignmentMap'}
							t={t}
							updateProgress={props.updateProgress}
							showEditLoader={props.showEditLoader}
							currentUser={currentUser}
							okrMasterData={props.okrMasterData}
							isScoreLocked={props.listOkrResult.isScoreLocked}
						/>

						{kr.krStatusId === Enums.KR_STATUS_PENDING ? (
							<OkrPopperMenu
								{...props}
								poperClassName={'alignment-popper-menu popper-menu-list okr-list-popper-menu'}
								okr={okr}
								kr={kr}
								type={4}
								t={t}
								handleDeleteOkr={handleDeleteOkr}
								KRType={'WithParent'}
								alignmentMap={true}
								handleAcceptDeclineClick={handleAcceptDeclineClick}
								currentUser={currentUser}
								poperPlacement={'bottom-start'}
								poperContainer={false}
								handleKRClick={handleKRClick}
								keyAttribute={keyAttribute}
								setKeyAttribute={setKeyAttribute}
								keyRes={keyRes}
								// setKeyRes={setKeyRes}
								dataUpdated={dataUpdated}
								setdataUpdated={setdataUpdated}
								goalDetail={dataUpdated}
								setGoalDetail={setdataUpdated}
								handleDrawerClose={handleDrawerClose}
								keyData={dataUpdated.kr}
								handleKebabClick={handleKebabClick}
								loader={krLoader}
								showKr={showKr}
							/>
						) : (
							<OkrPopperMenu
								// key={kr[DiagramJsonHelper.bindProps.krId]}
								{...props}
								poperClassName={'alignment-popper-menu popper-menu-list okr-list-popper-menu'}
								okr={okr}
								kr={kr}
								type={2}
								t={t}
								handleDeleteOkr={handleDeleteOkr}
								alignmentMap={true}
								currentUser={currentUser}
								poperPlacement={'bottom-start'}
								poperContainer={false}
								handleKRClick={handleKRClick}
								keyAttribute={keyAttribute}
								setKeyAttribute={setKeyAttribute}
								keyRes={keyRes}
								// setKeyRes={setKeyRes}
								showKr={showKr}
								dataUpdated={dataUpdated}
								setdataUpdated={setdataUpdated}
								goalDetail={dataUpdated}
								setGoalDetail={setdataUpdated}
								handleDrawerClose={handleDrawerClose}
								keyData={dataUpdated.kr}
								loader={krLoader}
								handleKebabClick={handleKebabClick}
							/>
						)}
					</Box>
					{openObjectAttribute && (
						<GoalAttributes
							durationCycleDetail={props.durationCycleDetail}
							currentCycleEndDate={props.currentCycleEndDate}
							open={openObjectAttribute}
							handleDrawerClose={handleCloseObjectiveAttribute}
							objectiveDetail={objectiveDetail}
							t={t}
							{...props}
							isGoalAttributeUpdated={isGoalAttributeUpdated}
							setIsSaveDisabled={setIsSaveDisabled}
							setGoalsAttribute={setGoalsAttribute}
							goalsAttribute={goalsAttribute}
							loader={krLoader}
							goalAttrDateError={goalAttrDateError}
							setGaolAttrDateError={setGaolAttrDateError}
						/>
					)}
				</Box>
			</Box>
			{modalPropsKR.open && (
				<AlertDialog
					module={modalPropsKR.module ? modalPropsKR.module : 'user'}
					message={modalPropsKR.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalPropsKR.open}
				/>
			)}
		</Box>
	);
}
function getContributorIconTemplate(okr: any) {
	return (
		<Box>
			{okr?.isContributorExist === true && (
				<IconButton className='connect-icon connect-icon-first connect-icon-syncfusion'>
					<IndividualSmallIcon />
				</IconButton>
			)}
		</Box>
	);
}
function getSourceIconTemplate(okr: any) {
	return (
		<Box>
			{okr?.isSourceExist === true && (
				<IconButton className='connect-icon connect-icon-arrow connect-icon-syncfusion'>
					<RightArrowIcon />
				</IconButton>
			)}
		</Box>
	);
}
function getFirstRowTemplate(okr: any, relaxMapContext: any) {
	let context = relaxMapContext.diagramTemplateHelperContext;
	context.okr = okr;
	let props = context.props;
	let t = props.t;
	let currentUser = props.currentUser;
	let handleDeleteOkr = props.handleDeleteOkr;
	let openSettingsDrawer = context.openSettingsDrawer;
	return (
		<Box className='alignment-card relaxed-card alignmentmap-card-wrap'>
			<Box className='objective-section'>
				<Box className='cardHeader'>
					{/* {okr?.isContributorExist === true && (
						<IconButton className='connect-icon connect-icon-first'>
							<IndividualSmallIcon />
						</IconButton>
					)} */}
					{/* {okr?.isSourceExist === true && (
						<IconButton className='connect-icon connect-icon-arrow'>
							<RightArrowIcon />
						</IconButton>
					)} */}
					<Box className='cardHeader-col1'>
						<Box className='okr-nature-type-tag'>
							<Typography className='operational'>{t('operationalLevel')}</Typography>
							<Typography className='aspirational'>{t('aspirationalLevel')}</Typography>
						</Box>
						<Box display='flex'>
							<Box className='cardFlag'>
								<img src={OKRFlag} alt={'Okr flag'} />
							</Box>
							<Box className='okr-after-edit'>
								<ListTooltip
									objName={okr?.name || ''}
									description={okr?.objectiveDescription || ''}
									alignmentMapDescription={true}
									characterCount={86}
									titleClassName={'cardTitle'}
									currentUser={currentUser}
								/>
							</Box>
						</Box>
					</Box>
					<Box className='cardHeader-col2'>
						{/* {okr.okrViewKeyResults &&
				okr.okrViewKeyResults.find((item: any) => item.krStatusId === 0 || item.krStatusId === 2) && ( */}
						<OkrPopperMenu
							{...props}
							poperClassName={'alignment-popper-menu popper-menu-list okr-list-popper-menu'}
							okr={okr}
							type={1}
							t={t}
							currentUser={currentUser}
							handleDeleteOkr={handleDeleteOkr}
							alignmentMap={true}
							poperPlacement={'bottom-start'}
							poperContainer={false}
						/>
						{/* )} */}
					</Box>
				</Box>
				<Box className='card-toggle'>
					{okr?.isPrivate === false ? (
						<OKRButton className='button-gray-kr ' text={'Individual'} icon={<IndividualSmallIcon />} />
					) : (
						<OKRButton className='button-gray-kr ' text={'Private'} icon={<PrivateIcon />} />
					)}
					{checkPermission(props.getPermissionResult?.employeePermissions, editOkrs) ? (
						<Box className='okr-field-actions' onClick={openSettingsDrawer.bind(context)}>
							<OKRButton className='settings-btn' icon={<SettingsIcon />} title={'Attributes'} />
						</Box>
					) : (
						<></>
					)}
				</Box>
				<Box className='alignedRow'>
					<Box className='usersAligned'>
						<UserAvatarGroup
							{...props}
							loginUserAvatar={okr.okrViewContributors && okr.okrViewContributors[0]}
							contributorDetails={
								okr.okrViewContributors && okr.okrViewContributors.filter((item: any, idx: any) => idx !== 0)
							}
							addButtonClassName='add-btn'
							avatarClassName=''
							isButtonVisible={false}
							max={3}
							currentUser={currentUser}
							contributorDetailsType={true}
							isOnHoverVisible={true}
							poperContainer={false}
						/>
					</Box>

					<Box className='cycleProgress'>
						<Box className='quaterCycle'>
							<Box className='date-settings alignment-date-settings'>
								<Box className='calender-date'>{getMonthDate(okr?.dueDate)}</Box>
								<Typography variant='body2'>{`${t('cycle')}: ${okr?.cycle}`}</Typography>
							</Box>
						</Box>

						<Box className='progressChart'>
							<CircularProgress percentage={okr?.score} score={okr.score} dueDate={okr.dueDate} />
						</Box>
					</Box>
				</Box>
			</Box>
		</Box>
	);
}
