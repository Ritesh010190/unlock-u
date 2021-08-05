import React, { Fragment, useEffect, useState } from 'react';
import clone from 'clone';
import { OKRDrawer } from '../Common/OKRDrawer';
import { KrAcceptAttributeDetail } from './KrAcceptAttributesDetail';
import './../V2/Goals/OkrListing/style.scss';
import { Enums } from '../../config/enums';

export const KrAcceptAttributes: React.FC<any> = (props) => {
	const { open, handleDrawerClose, okr, loader, setIsAcceptKRFormUpdated, kr, KRType, t } = props;
	const keyData = KRType === 'WithParent' ? clone(kr) : clone(okr);
	const [orphanKRData, setOrphanKRData] = useState<any>(keyData);
	const [krAttrDateError, setKRAttrDateError] = useState<any>({
		error: '',
		helperText: '',
		type: '',
	});
	useEffect(() => {
		const objectiveData = clone(okr);
		const myObj =
			KRType === 'WithParent'
				? { objectiveName: objectiveData?.objectiveName || '', goalObjectiveId: objectiveData?.goalObjectiveId }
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
		if (formData.metricId !== Enums.FOUR && formData.metricId !== Enums.FIVE) {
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
		if (type === 'close') {
			setKRAttrDateError({
				error: '',
				helperText: '',
				type: '',
			});
			handleDrawerClose(event, type, orphanKRData);
		} else if (validateAddContributorForm(orphanKRData)) {
			setKRAttrDateError({
				error: '',
				helperText: '',
				type: '',
			});
			handleDrawerClose(event, type, orphanKRData);
		}
	};

	return (
		<Fragment>
			<OKRDrawer
				open={open}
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
				handleDrawerClose={(event: any) => handleDrawerCloseClick(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerCloseClick(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerCloseClick(event, 'close')}
				hideDefaultButton={false}
				loader={loader}
				isSaveButtonDisabled={false}
				saveButtonText={'Accept'}
			/>
		</Fragment>
	);
};
