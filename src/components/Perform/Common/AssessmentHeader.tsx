import { Box, Button, ClickAwayListener, List, ListItem, Typography } from '@material-ui/core';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
	CommittedColoredIcon,
	FinalAssessmentIcon,
	ManagerAssessmentIcon,
	PerformanceIcon,
	SelfAssessmentIcon,
} from '../../../config/svg/AssessmentSvg';
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';
import { BottomArrowIcon } from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { UserSnapshotDrawer } from '../Snapshot/UserSnapshotDrawer';
import { getUserDetails } from '../../../config/utils';

export const AssessmentHeader = (props: any) => {
	const { employeeAssessmentResponse } = props;
	const { userSelectedCycle, currentEngageTab, dashboardCurrentTab } = useSelector((state: any) => state.commonReducer);
	const { teamAssessmentResponse, performanceCycle } = useSelector((state: any) => state.performReducer);
	const dispatch = useDispatch();
	let userDetail = getUserDetails();
	const { t } = useTranslation();
	useEffect(() => {
		if(props.isFinalRating){
			setOpen(true);
		}
	}, [props.isFinalRating]);
	const [open, setOpen] = React.useState<Boolean>(false);
	const [openFinalRating, setOpenFinalRating] = React.useState<Boolean>(false);
	const [openSnapshot, setOpenSnapshot] = useState(false);
	const [selectedUser, setSelectedUser] = useState<any>(userDetail);

	const handleClick = (type: number) => {
		setOpen(true);
	};
	const handleClickAway = () => {
		setOpen(false);
		setOpenFinalRating(false);
	};
	const handleRatingDropdown = () => {
		setOpenFinalRating((prev: Boolean) => !prev);
	};
	const handleRatingClickAway = () => {
		setOpenFinalRating(false);
	};

	const handleSnapshot = (e: any) => {
		if (props.fromTeamAssessment) {
			setSelectedUser(employeeAssessmentResponse?.employeeDetailsResponse);
		}
		setOpenSnapshot(true);
	};

	const handleDrawerClose = (e: any, type: any) => {
		setOpenSnapshot(false);
	};

	return (
		<Box className='assessment-area-top'>
			<Box className='assessment-area-top-left'>
				<Box
					className={`assessment-box assessment-box-type-1 ${
						!props.fromTeamAssessment || (props.fromTeamAssessment && props.showManagerEvaluation) ? 'active' : ''
					}`}
					onClick={() => {
						props.fromTeamAssessment && employeeAssessmentResponse.isSelfAssessmentDone &&
							props.setShowManagerEvaluation(!props.showManagerEvaluation);
					}}
				>
					<Box className='box-head'>
						<SelfAssessmentIcon />
						<Typography variant='h2'>
							{employeeAssessmentResponse.selfAssessmentScore ? employeeAssessmentResponse.selfAssessmentScore : '- -'}
						</Typography>
					</Box>
					<Box className='box-setting-des'>
						<Typography variant='h6' className='font-weight-normal'>
							{t('20% to be considered for final rating')}
						</Typography>
					</Box>
					<Box className='box-content'>
						<Typography variant='h5'>{t('selfAssessment')}</Typography>
						<Typography variant='h6'>{t('selfAssessmentDes')}</Typography>
					</Box>
				</Box>
				<Box
					className={`assessment-box assessment-box-type-1 ${
						props.fromTeamAssessment || (!props.fromTeamAssessment && props.showManagerEvaluation) ? 'active' : ''
					}`}
					onClick={() => {
						!props.fromTeamAssessment && employeeAssessmentResponse.isManagerAssessmentDone &&
							props.setShowManagerEvaluation(!props.showManagerEvaluation);
					}}
				>
					<Box className='box-head'>
						<ManagerAssessmentIcon />
						<Typography variant='h2'>
							{employeeAssessmentResponse.managerAssessmentScore
								? employeeAssessmentResponse.managerAssessmentScore
								: '- -'}
						</Typography>
					</Box>
					<Box className='box-setting-des'>
						<Typography variant='h6' className='font-weight-normal'>
							{t('20% to be considered for final rating')}
						</Typography>
					</Box>
					<Box className='box-content'>
						<Typography variant='h5'>{t('managerAssessment')}</Typography>
						<Typography variant='h6'>{t('managerAssessmentDes')}</Typography>
					</Box>
				</Box>
				<Box className='assessment-box assessment-box-type-2'>
					<Box className='box-head'>
						<CommittedColoredIcon />
						<Typography variant='h2'>
							{employeeAssessmentResponse.okrScore ? employeeAssessmentResponse.okrScore : '- -'}
						</Typography>
					</Box>
					<Box className='box-setting-des'>
						<Typography variant='h6' className='font-weight-normal'>
							{t('20% to be considered for final rating')}
						</Typography>
					</Box>
					<Box className='box-content'>
						<Typography variant='h5'>{t('committedOKRs')}</Typography>
						<Typography variant='h6'>{t('committedOKRsDes')}</Typography>
					</Box>
				</Box>
				<ClickAwayListener onClickAway={handleClickAway}>
					<Box
						className={`assessment-box assessment-box-type-2 ${open ? 'open-final-rating' : ''}`}
						onClick={(e: any) => handleClick(e)}
					>
						<Box className='default-final-rating'>
							<Box className='box-head'>
								<FinalAssessmentIcon />
								<Typography variant='h2'>
									{employeeAssessmentResponse.finalRating ? employeeAssessmentResponse.finalRating : '- -'}
									<sub className='final-rating-text'>Outstanding</sub>
								</Typography>
							</Box>

							<Box className='box-content'>
								<Typography variant='h5'>{t('finalRating')}</Typography>
								<Typography variant='h6'>{t('finalRatingDes1')}</Typography>
							</Box>
						</Box>
						{open && (
							<Box className='expand-final-rating'>
								<Box className='box-head'>
									<FinalAssessmentIcon />
									<Typography variant='h2'>
										{employeeAssessmentResponse.finalRating ? employeeAssessmentResponse.finalRating : '- -'}
										{open && <span className='overall-txt'>{t('overallLabel')}</span>}
									</Typography>
								</Box>
								<Box className='box-content'>
									<Typography variant='h5'>{t('finalRating')}</Typography>
									<Box className='final-assessment-selection-box'>
										<Box className={`ques-type-selection custom-type-dropdown-top ${openFinalRating ? 'active' : ''}`}>
											<OKRButton
												className={'dropdown-button button-placeholder'}
												text={'- Select -'}
												icon={<BottomArrowIcon />}
												handleClick={() => handleRatingDropdown()}
											></OKRButton>
											{openFinalRating && (
												<ClickAwayListener onClickAway={handleRatingClickAway}>
													<Box className='ques-type-dropdown'>
														<List component='div' disablePadding>
															<ListItem component='div'>
																<Typography>3.0</Typography>
															</ListItem>
															<ListItem component='div'>
																<Typography>4.0</Typography>
															</ListItem>
															<ListItem component='div'>
																<Typography>5.0</Typography>
															</ListItem>
														</List>
													</Box>
												</ClickAwayListener>
											)}
										</Box>
										<Typography variant='h6'>{t('finalRatingDes')}</Typography>
										<Box className='final-rating-action'>
											<OKRButton className={'btn-link'} text={t('cancelBtn')} />
											<OKRButton className='btn-primary' text={t('submit')} />
										</Box>
									</Box>
								</Box>
							</Box>
						)}
					</Box>
				</ClickAwayListener>
			</Box>
			<Box className='assessment-area-top-right'>
				<Box className='assessment-right-box' onClick={handleSnapshot}>
					<Box className='box-content'>
						<Box className='icon performance-icon'>
							<PerformanceIcon />
						</Box>
						<Typography variant='h5'>{t('performanceSnapshot')}</Typography>
					</Box>
				</Box>
				<Box className='assessment-right-box'>
					<Box className='box-content'>
						<Box className='icon request-1on1-icon'>
							<RequestOneOnOneIcon2 />
						</Box>
						<Typography variant='h5'>{t('requestOnetoOne')}</Typography>
					</Box>
				</Box>
			</Box>

			<UserSnapshotDrawer
				openSnapshot={openSnapshot}
				selectedUser={selectedUser}
				performanceCycle={performanceCycle}
				handleDrawerClose={handleDrawerClose}
				isTeamAssessment={props.fromTeamAssessment ? true : false}
			/>
		</Box>
	);
};
