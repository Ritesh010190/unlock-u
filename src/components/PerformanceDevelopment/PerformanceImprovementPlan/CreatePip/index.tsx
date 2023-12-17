import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Accordion, AccordionDetails, AccordionSummary, Box, Link, Typography } from '@material-ui/core';
import { BackArrow } from '../../../../config/svg/GlobalSvg';
import CkEditor from '../../../Common/CkEditor/CkEditor';
import { PipDetails } from './PipDetails';
import { Enums } from '../../../../config/enums';
import LinearLoader from '../../../Common/Loader';
import { PipTaskDetails } from './PipTaskDetails';
import { RightArrowIcon } from '../../../../config/svg/CommonSvgIcon';

export const CreatePip = (props: any) => {
	const { t } = useTranslation();
	const staticErrorObj = {
		error: '',
		helperText: '',
		type: '',
	};

	const [loader, setLoader] = useState<boolean>(false);
	const [cycleDurationError, setCycleDurationError] = useState<any>(staticErrorObj);
	const [selectedDateRange, setSelectedDateRange] = useState<any>(null);
	const [pipFormDetails, setPIPFormDetails] = useState<any>({
		nomineeId: Enums.ZERO,
		title: '',
		summary: '',
		timeframeStartDate: '',
		timeframeEndDate: '',
		areaOfImprovements: '',
		performanceImprovementPlanStatusId: Enums.ONE, // Draft = 1, Submitted = 2, Active = 3, SuccessfullyCleared = 4, Terminate = 5
		FeedbackIds: [], // [1, 2]
		performanceImprovementPlanReviewDates: [
			{
				performanceImprovementPlanReviewDateId: 0,
				reviewDate: '',
				reviewerIds: [], // [1, 2, 3]
			},
		],
		documents: [
			// {
			// 	uploadFileName: '',
			// 	filePath: '',
			// 	storageFileName: '',
			// },
		],
		tasks: [
			{
				taskId: Enums.ZERO,
				goalTypeId: Enums.ZERO,
				goalId: Enums.ZERO,
				taskName: 'TaskName PIP',
				isCompleted: false,
				taskType: Enums.FIVE,
				assignedTo: Enums.ZERO,
				startDate: '',
				dueDate: '',
				priority: Enums.ONE,
				sourceMappingId: Enums.ZERO,
				reviewerIds: [620],
				isCheckedInLinked: true,
			},
		],
	});
	const [expanded, setExpanded] = useState<any>('panel1');

	const handleChange = (panel: any) => (event: any, newExpanded: any) => {
		setExpanded(newExpanded ? panel : false);
	};
	const updatePipFormDetails = (keyName: string, value: any) => {
		try {
			if (keyName === 'nomineeId') {
				const nomineeDetails = { nomineeId: value ? value[0]?.employeeId : Enums.ZERO, nomineeInfo: value || null };
				setPIPFormDetails({ ...pipFormDetails, ...nomineeDetails });
			} else if (keyName === 'timeFrameDates') {
				setPIPFormDetails({ ...pipFormDetails, ...value });
			} else {
				setPIPFormDetails({ ...pipFormDetails, [keyName]: value });
			}
		} catch (error) {
			console.error(error);
		}
	};

	console.log('pipFormDetails ===>', pipFormDetails);

	return (
		<>
			{loader && <LinearLoader />}
			<Accordion
				className='pip-accordion-panel full-rectangular-card'
				square
				expanded={expanded === 'panel1'}
				onChange={handleChange('panel1')}
			>
				<AccordionSummary expandIcon={<RightArrowIcon />} aria-controls='panel1d-content' id='panel1d-header'>
					<Typography className='font-weight-normal' variant='h4'>
						{t('detailsText')}
						<i style={{ color: 'red' }}>*</i>
					</Typography>
				</AccordionSummary>
				<AccordionDetails>
					<PipDetails
						selectedDateRange={selectedDateRange}
						setSelectedDateRange={setSelectedDateRange}
						pipFormDetails={pipFormDetails}
						setPIPFormDetails={setPIPFormDetails}
						updatePipFormDetails={updatePipFormDetails}
						cycleDurationError={cycleDurationError}
						loader={loader}
						setLoader={setLoader}
					/>
				</AccordionDetails>
			</Accordion>
			<Accordion
				className='pip-accordion-panel full-rectangular-card'
				square
				expanded={expanded === 'panel2'}
				onChange={handleChange('panel2')}
			>
				<AccordionSummary expandIcon={<RightArrowIcon />} aria-controls='panel2d-content' id='panel2d-header'>
					<Typography className='font-weight-normal' variant='h4'>
						{t('areaOfImprovements')}
						<i style={{ color: 'red' }}>*</i>
					</Typography>
				</AccordionSummary>
				<AccordionDetails>
					<Box className='pip-improvements-area'>
						<CkEditor
							placeholder={t('expectationsAndPlan')}
							showEmoticons={true}
							value={pipFormDetails?.areaOfImprovements || ''}
							handleEditorChange={(value: string) => {
								if (pipFormDetails?.areaOfImprovements !== value) {
									updatePipFormDetails('areaOfImprovements', value || '');
								}
							}}
						/>
					</Box>
				</AccordionDetails>
			</Accordion>
			<Accordion
				className='pip-accordion-panel full-rectangular-card'
				square
				expanded={expanded === 'panel3'}
				onChange={handleChange('panel3')}
			>
				<AccordionSummary expandIcon={<RightArrowIcon />} aria-controls='panel3d-content' id='panel3d-header'>
					<Typography className='font-weight-normal' variant='h4'>
						{t('tasksLabel')}
						<i style={{ color: 'red' }}>*</i>
					</Typography>
				</AccordionSummary>
				<AccordionDetails>
					<Box className='pip-tasks-area'>
						<>WIP</>
						{/* <PipTaskDetails
							t={t}
							loader={loader}
							setLoader={setLoader}
							pipFormDetails={pipFormDetails}
							setPIPFormDetails={setPIPFormDetails}
							updatePipFormDetails={updatePipFormDetails}
						/> */}
					</Box>
				</AccordionDetails>
			</Accordion>
		</>
	);
};
