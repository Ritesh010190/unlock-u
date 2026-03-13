import React, { useState, useEffect, Fragment } from 'react';
import { OKRButton } from '../common/GoalsButton';
import { Enums } from '../../../config/enums';
import '../style.scss';
import { OKRDrawer } from '../common/GoalsDrawer';
import AlertDialog from '../common/GoalsDialog';
import { ErrorIcon } from '../../../config/svg/formElementIcons';

export const TeamContributorDetail: React.FC<any> = (props) => {
	const {
		keyData,
		onSaveContributorDetailClick,
		selectedContributorDetails,
		okrMasterData,
		keyAttribute,
		objectiveDetail,
		t,
		type,
		setKRContributorDetailDashboard,
		krContributorDetailDashboard,
		handleBack,
		handleCancel,
	} = props;
	const defaultKRDateError = { error: '', helperText: '', type: '' };
	const [krContributorDetail, setKRContributorDetail] = useState<any>(selectedContributorDetails);
	const [krAssignmentTypes, setKRAssignmentTypes] = useState<any>(selectedContributorDetails);
	const [contributorDetail, setContributorDetail] = useState<any>([]);
	const [krAttrDateError, setKRAttrDateError] = useState<any>(defaultKRDateError);
	const [defaultDetails, setDefaultDetails] = useState<any>(null);
	const [subModalProps, setSubModalProps] = useState<any>(null);

	useEffect(() => {
		if (selectedContributorDetails && defaultDetails === null) {
			let defDetails = Object.assign({}, selectedContributorDetails);
			setDefaultDetails(defDetails);
		}
	}, [selectedContributorDetails]);

	useEffect(() => {
		const { metricId, keyDescription } = keyAttribute;
		const contributorDefaultData = selectedContributorDetails ? selectedContributorDetails : krContributorDetail;

		let myObj = {
			keyResult: selectedContributorDetails?.keyResult || keyData?.keyDescription,
			objectiveName: selectedContributorDetails?.objectiveName || objectiveDetail?.objectiveName || '',
		};
		if (keyData) {
			myObj = {
				...myObj,
				keyResult: selectedContributorDetails?.keyResult || keyData?.keyDescription,
				objectiveName: selectedContributorDetails?.objectiveName || objectiveDetail?.objectiveName || '',
			};
		}
		if (keyDescription) {
			myObj = {
				...myObj,
				keyResult: keyDescription,
			};
		}
		const { metricMasters } = okrMasterData;
		const selectedMetricId = metricId ? metricId : keyData?.metricId === 0 ? 5 : keyData?.metricId;
		const selectedMetric =
			metricMasters && metricMasters.length
				? metricMasters.find((item: any) => item.metricId === selectedMetricId)
				: null;

		setKRContributorDetail({
			...contributorDefaultData,
			...myObj,
			assignmentTypeId: Enums.ONE,
			metricName: selectedMetric && selectedMetric?.name ? selectedMetric?.name : '',
		});

		if (okrMasterData) {
			const { assignmentTypes } = okrMasterData;
			const updatedData =
				assignmentTypes && assignmentTypes.length
					? assignmentTypes.map((item: any) => {
							item.activeButton = '';
							if (item.isDefault && selectedContributorDetails?.assignmentTypeId === Enums.ZERO) {
								item.activeButton = Enums.ACTIVE;
							}
							return item;
					  })
					: [];
			setKRAssignmentTypes([...updatedData]);
		}
		selectedContributorDetails && setContributorDetail([{ ...selectedContributorDetails }]);
	}, [keyAttribute, keyData, selectedContributorDetails, okrMasterData, type]);

	const validateAddContributorForm = (formData: any) => {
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

		if (!formData.keyResult) {
			setKRAttrDateError({
				error: t('keyResultError'),
				helperText: t('keyResultError'),
				type: 'keyResult',
			});
			return false;
		} else if (formData.keyResult.trim() === '') {
			setKRAttrDateError({
				error: t('keyResultError'),
				helperText: t('keyResultError'),
				type: 'keyResult',
			});
			return false;
		}
		return true;
	};
	const onHandleSaveClick = (event: any) => {
		if (validateAddContributorForm(krContributorDetail)) {
			setKRAttrDateError(defaultKRDateError);
			onSaveContributorDetailClick && onSaveContributorDetailClick(event, krContributorDetail);
		}
		/*props.updateCalloutPanel && props.updateCalloutPanel('');
		setTimeout(() => {
			props.updateCalloutPanel && props.updateCalloutPanel('krDrawer');
		}, 500);*/
	};

	const onHandleAssignmentTypeClick = (event: any, item: any) => {
		if (type === 3) {
			if (item.name === 'WithParentObjective') {
				setKRContributorDetail({
					...krContributorDetail,
					goalObjectiveId: selectedContributorDetails.goalObjectiveId,
					assignmentTypeId: item?.assignmentTypeId ? item?.assignmentTypeId : 0,
				});
			} else {
				setKRContributorDetail({
					...krContributorDetail,
					goalObjectiveId: Enums.ZERO,
					assignmentTypeId: item?.assignmentTypeId ? item?.assignmentTypeId : 0,
				});
			}
		} else {
			setKRContributorDetail({
				...krContributorDetail,
				assignmentTypeId: item?.assignmentTypeId ? item?.assignmentTypeId : 0,
			});
		}

		type === 1 &&
			setKRContributorDetailDashboard({
				...krContributorDetailDashboard,
				assignmentTypeId: item?.assignmentTypeId ? item?.assignmentTypeId : 0,
			});
		if (okrMasterData) {
			const { assignmentTypes } = okrMasterData;
			const updatedData =
				assignmentTypes && assignmentTypes.length
					? assignmentTypes.map((assignmentType: any) => {
							assignmentType.activeButton = '';
							if (item.assignmentTypeId === assignmentType.assignmentTypeId) {
								assignmentType.activeButton = Enums.ACTIVE;
							}
							return assignmentType;
					  })
					: [];
			setKRAssignmentTypes([...updatedData]);
		}
	};

	const getBecomeAContributor = () => {
		return (
			<div className='kr-assign-contributor-attr'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					{krContributorDetail?.goalTypeId !== 1 && (
						<div className='drawer-input-field kr-assign-type'>
							{/* <FormLabel component='legend'>{t('KRAssignmentType')}</FormLabel> */}
							{krAssignmentTypes && krAssignmentTypes.length ? (
								<div className='button-group kr-btn-group'>
									{krAssignmentTypes.map((item: any) =>
										krContributorDetail?.goalTypeId === 1 && item.assignmentTypeId === 1 ? (
											<></>
										) : (
											<OKRButton
												key={`assignmentType-${item.assignmentTypeId}`}
												className={item.activeButton ? item.activeButton : 2 === item.assignmentTypeId ? 'active' : ''}
												disabled={true}
												text={item.description}
												handleClick={(event: any) => onHandleAssignmentTypeClick(event, item)}
											/>
										)
									)}
								</div>
							) : (
								<></>
							)}
						</div>
					)}
					<div className='drawer-input-field kr-no-edit-field helperText-bottom'>
						<input
							className='kr-text-field'
							value={krContributorDetail?.objectiveName || ''}
							onChange={(event: any) => {
								const { value } = event.target;
								setKRContributorDetail({ ...krContributorDetail, objectiveName: value });
								type === 1 &&
									setKRContributorDetailDashboard({
										...krContributorDetailDashboard,
										objectiveName: value,
									});
								setKRAttrDateError(defaultKRDateError);
							}}
						/>
					</div>

					<div className='drawer-input-field kr-no-edit-field helperText-bottom'>
						<input
							className='kr-text-field'
							value={krContributorDetail.keyResult}
							onChange={(event: any) => {
								const { value } = event.target;
								setKRContributorDetail({ ...krContributorDetail, keyResult: value });
								setKRAttrDateError(defaultKRDateError);
								type === 1 &&
									setKRContributorDetailDashboard({
										...krContributorDetailDashboard,
										keyResult: value,
									});
							}}
						/>
					</div>
					<div className='drawer-input-field'>
						<input
							className='kr-text-field'
							value={krContributorDetail?.krAssignerMessage}
							onChange={(event: any) => {
								const { value } = event.target;
								selectedContributorDetails.krAssignerMessage = value;
								setKRContributorDetail({ ...krContributorDetail, krAssignerMessage: value });
								type === 1 &&
									setKRContributorDetailDashboard({
										...krContributorDetailDashboard,
										krAssignerMessage: value,
									});
							}}
						/>
					</div>
				</form>
			</div>
		);
	};
	const handleCloseSubModal = (event: any, type: number) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 1) {
			props.updateCalloutPanel && props.updateCalloutPanel('');
			setTimeout(() => {
				props.updateCalloutPanel && props.updateCalloutPanel('krDrawer');
			}, 500);
			handleCancel(event);
		}
		setSubModalProps(false);
	};
	const checkDetailsChanged = (e: any) => {
		if (
			defaultDetails.objectiveName !== krContributorDetail?.objectiveName ||
			defaultDetails.keyResult !== krContributorDetail?.keyResult ||
			defaultDetails.krAssignerMessage !== krContributorDetail?.krAssignerMessage
		) {
			setSubModalProps(true);
		} else {
			handleCancel(e);
			props.updateCalloutPanel && props.updateCalloutPanel('');
			setTimeout(() => {
				props.updateCalloutPanel && props.updateCalloutPanel('krDrawer');
			}, 500);
		}
	};
	return (
		<Fragment>
			<OKRDrawer
				open={true}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={t('assignTeamsKr')}
				children={
					<div className='drawer-inner-content'>
						<div className='drawer-content-subpanel'>
							<div className='kr-assign-contributor'>
								<div className=''>{getBecomeAContributor()}</div>
							</div>
						</div>
					</div>
				}
				moreButton={false}
				handleDrawerClose={(e: any) => {
					checkDetailsChanged(e);
				}}
				handleSaveClick={onHandleSaveClick}
				handleCancelClick={(e: any) => {
					checkDetailsChanged(e);
				}}
				hideDefaultButton={false}
				isSaveButtonDisabled={false}
				saveButtonText={'Assign'}
				showBackButton={true}
				backButton={
					<button
						className='btn-link'
						onClick={() => {
							handleBack(1);
						}}
					>
						{
							<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='currentColor'>
								<path d='M21 11H6.83l3.58-3.59L9 6l-6 6 6 6 1.41-1.41L6.83 13H21v-2z' />
							</svg>
						}
						{t('back')}
					</button>
				}
				drawerClassName={'main-drawer-panel main-drawer-subpanel'}
				// hideCloseIcon={true}
				isAnyDrawerOpened={props.isAnyDrawerOpened}
				appDrawerInfo={props.appDrawerInfo}
			/>
			{subModalProps && (
				<AlertDialog
					module='myGoal'
					message={t('unSavedItemAlert')}
					handleCloseModal={handleCloseSubModal}
					modalOpen={subModalProps}
				/>
			)}
		</Fragment>
	);
};
