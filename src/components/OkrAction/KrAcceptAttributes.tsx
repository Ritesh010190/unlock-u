import React, { Fragment, useEffect, useState } from 'react';
import clone from 'clone';
import { OKRDrawer } from '../Common/OKRDrawer';
import { KrAcceptAttributeDetail } from './KrAcceptAttributesDetail';
import '../Goals/OkrListing/style.scss';
import { Enums } from '../../config/enums';
import { getUserDetails } from '../../config/utils';
import AlertDialog from '../Common/Dialog';
import { OKRButton } from '../Common/OKRButton';
import { checkPermission } from '../../config/rolePermission';
import { OneToOneModule } from '../Admin/AdminConstant';

export const KrAcceptAttributes: React.FC<any> = (props) => {
	const { open, handleDrawerClose, okr, loader, setIsAcceptKRFormUpdated, kr, KRType, t } = props;
	const keyData = KRType === 'WithParent' ? clone(kr) : clone(okr);
	const [orphanKRData, setOrphanKRData] = useState<any>({});
	const loggedInUserDetail = getUserDetails();
	const [krAttrDateError, setKRAttrDateError] = useState<any>({
		error: '',
		helperText: '',
		type: '',
	});
	const [modalProps, setModalProps] = useState<any>({
		open: false,
		data: null,
		message: '',
	});
	useEffect(() => {
		const objectiveData = clone(okr);
		const myObj =
			KRType === 'WithParent'
				? {
						objectiveName: objectiveData?.objectiveName || '',
						goalObjectiveId: objectiveData?.goalObjectiveId,
						goalTypeId: okr.goalTypeId,
						objectiveDescription: objectiveData?.objectiveDescription,
				  }
				: {};
		setOrphanKRData({ ...keyData, ...myObj });
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const validateAddContributorForm = (formData: any) => {
		if (formData.assignmentTypeId === Enums.TWO) {
			if (!formData.objectiveName) {
				setKRAttrDateError({
					error: t('objectiveNameError'),
					helperText: t('objectiveNameError'),
					type: 'objectiveName',
				});
				return false;
			} else if (formData.objectiveName.trim() === '') {
				setKRAttrDateError({
					error: t('objectiveNameError'),
					helperText: t('objectiveNameError'),
					type: 'objectiveName',
				});
				return false;
			}
		}
		if (!formData.keyDescription) {
			setKRAttrDateError({
				error: t('keyResultError'),
				helperText: t('keyResultError'),
				type: 'keyResult',
			});
			return false;
		} else if (formData.keyDescription.trim() === '') {
			setKRAttrDateError({
				error: t('keyResultError'),
				helperText: t('keyResultError'),
				type: 'keyResult',
			});
			return false;
		}
		if (okr.goalTypeId === Enums.ONE && !formData.GoalTypeId) {
			setKRAttrDateError({
				error: t('selectionTypeError'),
				helperText: t('selectionTypeError'),
				type: 'assignment_error',
			});
			return false;
		}
		if (formData.GoalTypeId === 1 && !formData.TeamId) {
			setKRAttrDateError({
				error: t('errorTeamRequired'),
				helperText: t('errorTeamRequired'),
				type: 'assignment_error',
			});
			return false;
		}
		if (formData?.metricId === Enums.ONE || formData?.metricId === Enums.TWO || formData?.metricId === Enums.THREE) {
			formData.startValue = !formData.startValue ? 0 : formData.startValue;
			formData.targetValue = !formData.targetValue ? 0 : formData.targetValue;
			if (formData.startValue === formData.targetValue) {
				setKRAttrDateError({
					error: t('startCurrentSameError'),
					helperText: t('startCurrentSameError'),
					type: 'targetValue',
				});
				return false;
			}
		}
		return true;
	};
	const handleDrawerCloseClick = (event: any, type: any) => {
		if (type === 'close' || type === 'requestOneOnOne') {
			setKRAttrDateError({
				error: '',
				helperText: '',
				type: '',
			});
			handleDrawerClose(event, type, orphanKRData);
		} else if (validateAddContributorForm(orphanKRData)) {
			let contributorsList = [];
			if (KRType === 'WithParent' && okr && okr.myGoalsDetails && okr.myGoalsDetails.length > 0) {
				contributorsList = okr.myGoalsDetails.filter((kr: any) => {
					let hasContributor = kr.contributors.filter(
						(items: any) =>
							items.employeeId === loggedInUserDetail.employeeId && items.krStatusId === Enums.KR_STATUS_ACCEPTED
					);
					return hasContributor.length > 0;
				});
			}
			setKRAttrDateError({
				error: '',
				helperText: '',
				type: '',
			});
			if (contributorsList.length > 0) {
				setModalProps({ open: true, data: '', message: t('alertMyKr') });
			} else {
				handleDrawerClose(event, type, orphanKRData);
			}
		}
	};
	const handleCloseModal = (e: any, action: any) => {
		if (action === 1) {
			handleDrawerClose(e, 'save', orphanKRData);
		}
		setModalProps({ open: false, data: '', type: '' });
	};

	return (
		<Fragment>
			<OKRDrawer
				open={open}
				drawerClassName={'main-drawer-panel main-drawer-titlepanel'}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={'Accepting a Key Result'}
				children={
					<KrAcceptAttributeDetail
						{...props}
						orphanKRData={orphanKRData}
						setOrphanKRData={setOrphanKRData}
						krAttrDateError={krAttrDateError}
						setKRAttrDateError={setKRAttrDateError}
						setIsAcceptKRFormUpdated={setIsAcceptKRFormUpdated}
						t={t}
					/>
				}
				moreButton={false}
				showBackButton={true}
				backButton={
					checkPermission(props.getPermissionResult?.employeePermissions, OneToOneModule) ? (
						<OKRButton
							className={'request-btn request11Btn'}
							text={t('Request11')}
							handleClick={(event) => handleDrawerCloseClick(event, 'requestOneOnOne')}
						/>
					) : (
						<></>
					)
				}
				handleDrawerClose={(event: any) => handleDrawerCloseClick(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerCloseClick(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerCloseClick(event, 'close')}
				hideDefaultButton={false}
				loader={loader}
				isSaveButtonDisabled={false}
				saveButtonText={'Accept'}
			/>

			{modalProps.open && (
				<AlertDialog
					module={'accept'}
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
					isCancel={false}
				/>
			)}
		</Fragment>
	);
};
