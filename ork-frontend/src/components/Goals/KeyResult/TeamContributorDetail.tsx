import React, { useState, useEffect, Fragment } from 'react';
import { OKRButton } from '../common/GoalsButton';
import { Enums } from '../../../config/enums';
import '../style.scss';

export const TeamContributorDetail: React.FC<any> = (props) => {
	const {
		keyData,
		onHandleCancelClick,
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
	} = props;
	const defaultKRDateError = { error: '', helperText: '', type: '' };
	const [krContributorDetail, setKRContributorDetail] = useState<any>(selectedContributorDetails);
	const [krAssignmentTypes, setKRAssignmentTypes] = useState<any>(selectedContributorDetails);
	const [contributorDetail, setContributorDetail] = useState<any>([]);
	const [krAttrDateError, setKRAttrDateError] = useState<any>(defaultKRDateError);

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
				<form className='' noValidate autoComplete='off'>
					<div className='kr-field-row kr-assign-type'>
						<label>{t('KRAssignmentType')}</label>
						{krAssignmentTypes && krAssignmentTypes.length ? (
							<div className='button-group kr-btn-group'>
								{krAssignmentTypes.map((item: any) => (
									<OKRButton
										key={`assignmentType-${item.assignmentTypeId}`}
										id={`assignment-type-${item.assignmentTypeId}`}
										className={item.activeButton ? item.activeButton : 2 === item.assignmentTypeId ? 'active' : ''}
										disabled={true}
										text={item.description}
										handleClick={(event: any) => onHandleAssignmentTypeClick(event, item)}
									/>
								))}
							</div>
						) : (
							<></>
						)}
					</div>
					<div className='kr-field-row kr-no-edit-field'>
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

					<div className='kr-field-row kr-no-edit-field'>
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
					<div className='kr-field-row flex items-center justify-between'>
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
	return (
		<Fragment>
			<Fragment>
				<div className=''>{getBecomeAContributor()}</div>
				<div className='teams-okr-btns contributorPopup'>
					<button type='button' className='btn-link' onClick={handleBack}>
						{
							<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='currentColor'>
								<path d='M21 11H6.83l3.58-3.59L9 6l-6 6 6 6 1.41-1.41L6.83 13H21v-2z' />
							</svg>
						}
						{t('back')}
					</button>
					<div className='flex justify-end'>
						<OKRButton className='btn-link' text={t('cancelBtn')} handleClick={onHandleCancelClick} />
						<OKRButton disabled={false} className='btn-primary' text={t('assignBtn')} handleClick={onHandleSaveClick} />
					</div>
				</div>
			</Fragment>
		</Fragment>
	);
};
