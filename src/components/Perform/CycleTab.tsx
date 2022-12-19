import React, { useState, useEffect } from 'react';
import { Enums } from '../../config/enums';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Box, MobileStepper, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { getPerfomanceCycleList, setPerformaceCurrentCycle } from '../../action/perform';
import { DownArrowIcon, LeftArrow, RightArrow } from '../../config/svg/ArrowSvg';
import { getMonthDateYear } from '../../config/utils';

export const CycleTab = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { employeeAssessmentCycleList } = useSelector((state: any) => state.performReducer);
	const maxSteps = employeeAssessmentCycleList ? employeeAssessmentCycleList.length : 0;
	const [activeStep, setActiveStep] = useState(employeeAssessmentCycleList && employeeAssessmentCycleList.length > 0 ? employeeAssessmentCycleList.findIndex((item: any) => item.status === 3) : {});

	useEffect(() => {
		if (employeeAssessmentCycleList && employeeAssessmentCycleList[activeStep]) {
			dispatch(setPerformaceCurrentCycle(employeeAssessmentCycleList[activeStep]))
		}
	}, [activeStep]);

	useEffect(() => {
		dispatch(getPerfomanceCycleList());
	}, []);

	useEffect(() => {
		if (employeeAssessmentCycleList && employeeAssessmentCycleList.length > 0) {
			setActiveStep(employeeAssessmentCycleList.findIndex((item: any) => item.status === 3));
		}
	}, [employeeAssessmentCycleList]);

	const handleNext = () => {
		setActiveStep((prevActiveStep: number) => prevActiveStep + 1);
	};

	const handleBack = () => {
		setActiveStep((prevActiveStep: number) => prevActiveStep - 1);
	};

	return (
		<>
			{(employeeAssessmentCycleList && employeeAssessmentCycleList.length > 0) && <Box className='tenure-navigation'>
				<Box
					className={`tenure-stepper not-current-cycle`}
				>
					<OKRButton
						title={`${props.userSelectedCycle?.cycleStatus === Enums.FUTURE_CYCLE_ID
							? t('futureCycle')
							: props.userSelectedCycle?.cycleStatus === Enums.PAST_CYCLE_ID
								? t('pastCycle')
								: t('currentCycle')
							}`}
						text={employeeAssessmentCycleList[activeStep] ? (getMonthDateYear(employeeAssessmentCycleList[activeStep].startDate) + ' - ' + getMonthDateYear(employeeAssessmentCycleList[activeStep].endDate)) : ''}
						className='tenure-stepper-text'
						handleClick={() => {
						}}
						id='tenure-btn'
					/>

					<MobileStepper
						steps={maxSteps}
						position='static'
						variant='progress'
						activeStep={activeStep}
						nextButton={
							<OKRButton
								title={`${t('nextCycle')}`}
								className='tenure-next'
								id='tenure-btn-next'
								handleClick={handleNext}
								disabled={activeStep === maxSteps - 1}
								icon={<RightArrow />}
							/>
						}
						backButton={
							<OKRButton
								title={`${t('previousCycle')}`}
								className='tenure-previous'
								id='tenure-btn-previous'
								handleClick={handleBack}
								disabled={activeStep === 0}
								icon={<LeftArrow />}
							/>
						}
					/>
				</Box>
			</Box>}
		</>
	);
};
