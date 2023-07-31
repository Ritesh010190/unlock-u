import React, { Fragment, useEffect, useState } from 'react';
import { Box, FormControlLabel, Link, Switch, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import * as Moment from 'moment';
import { extendMoment } from 'moment-range';
import { useSnackbar } from 'notistack';
import { BackArrow } from '../../../../../config/svg/GlobalSvg';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import { useDispatch, useSelector } from 'react-redux';
import { getLocalStorageItem } from '../../../../../services/StorageService';
import AlertDialog from '../../../../Common/Dialog';

export const AddAssessmentForm: React.FC<any> = (props: any) => {
	const {
		setLoader,
		loader,
		setIsAssessmentFormEdited,
		isAssessmentFormEdited,
		refObjectAssessmentForm,
		handleBacAssessmentFormButtonClick,
	} = props;

	const { competencyRatingSettingTabValue } = useSelector((state: any) => state?.adminSettingReducer);
	const moment = extendMoment(Moment);
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const dispatch = useDispatch();
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 12);

	const {
		performanceReviewRoleList,
		performanceReviewRoleError,
		performanceReviewCoreValueList,
		performanceReviewCoreValueError,
	} = useSelector((state: any) => state?.adminSettingReducer);

	const staticErrorObj = {
		error: '',
		helperText: '',
		type: '',
	};
	const staticData = {
		selectedUser: [],
		raisedForId: [],
	};
	const currentCycleDetails = getLocalStorageItem('currentCycle');

	const [modalProps, setModalProps] = useState<any>({ open: false, message: '', details: '' });

	const handleBackButtonOnClick = () => {
		// console.log('handleBackButtonOnClick ===>', isPerformanceFormEdited);
		if (isAssessmentFormEdited) {
			setModalProps({ open: true, message: t('taskUnsavedChanges'), details: '' });
		} else {
			setIsAssessmentFormEdited(false);
			handleBacAssessmentFormButtonClick();
		}
	};
	const handleCloseModal = async (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			setIsAssessmentFormEdited(false);
			handleBacAssessmentFormButtonClick();
			setModalProps({ open: false, message: '', details: '' });
		} else {
			setModalProps({ open: false, message: '', details: '' });
		}
	};
	return (
		<>
			<div ref={refObjectAssessmentForm}>
				<Box className='add-perform-review'>
					<Box className='admin-tabpanel-inner'>
						<Box className='admin-tabpanel-head'>
							<Box className='back-to-main'>
								<Typography variant='body2'>
									<Link id='back-btn' onClick={handleBackButtonOnClick}>
										<BackArrow /> {t('back')}
									</Link>
								</Typography>
							</Box>
							<Typography variant='h2'>{'Assessment Form'}</Typography>
						</Box>
					</Box>
				</Box>
			</div>

			{modalProps && modalProps.open && (
				<AlertDialog
					module='PerformanceReviewList'
					isCancel={false}
					message={modalProps?.message || ''}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</>
	);
};
