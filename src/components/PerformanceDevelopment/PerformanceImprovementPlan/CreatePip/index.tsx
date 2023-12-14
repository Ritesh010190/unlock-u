import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Accordion, AccordionDetails, AccordionSummary, Box, Link, Typography } from '@material-ui/core';
import { BackArrow } from '../../../../config/svg/GlobalSvg';
import CkEditor from '../../../Common/CkEditor/CkEditor';
import { PipDetails } from './PipDetails';

export const CreatePip = (props: any) => {
	const { t } = useTranslation();
	const [expanded, setExpanded] = useState<any>('panel1');

	const handleChange = (panel: any) => (event: any, newExpanded: any) => {
		setExpanded(newExpanded ? panel : false);
	};
	return (
		<>
			<Accordion
				className='pip-accordion-panel full-rectangular-card'
				square
				expanded={expanded === 'panel1'}
				onChange={handleChange('panel1')}
			>
				<AccordionSummary aria-controls='panel1d-content' id='panel1d-header'>
					<Typography variant='h4'>
						{t('detailsText')}
						<i style={{ color: 'red' }}>*</i>
					</Typography>
				</AccordionSummary>
				<AccordionDetails>
					<PipDetails />
				</AccordionDetails>
			</Accordion>
			<Accordion
				className='pip-accordion-panel full-rectangular-card'
				square
				expanded={expanded === 'panel2'}
				onChange={handleChange('panel2')}
			>
				<AccordionSummary aria-controls='panel2d-content' id='panel2d-header'>
					<Typography variant='h4'>
						{t('areaOfImprovements')}
						<i style={{ color: 'red' }}>*</i>
					</Typography>
				</AccordionSummary>
				<AccordionDetails>
					<Box className='pip-improvements-area'>
						<CkEditor
							placeholder={t('expectationsAndPlan')}
							showEmoticons={true}
							value={''}
							handleEditorChange={(value: string) => {}}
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
				<AccordionSummary aria-controls='panel3d-content' id='panel3d-header'>
					<Typography variant='h4'>
						{t('tasksLabel')}
						<i style={{ color: 'red' }}>*</i>
					</Typography>
				</AccordionSummary>
				<AccordionDetails>
					<Box className='pip-tasks-area'>
						<Typography>
							Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit
							leo lobortis eget. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus
							ex, sit amet blandit leo lobortis eget.
						</Typography>
					</Box>
				</AccordionDetails>
			</Accordion>
		</>
	);
};
