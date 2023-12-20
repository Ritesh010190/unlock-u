import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Accordion, AccordionDetails, AccordionSummary, Box, Tab, Tabs, Typography } from '@material-ui/core';
import '../../../../styles/pages/performance-development/pip-view-mode.scss';

import { Enums } from '../../../../config/enums';
import { AreasImprovementsIcon, DueDateIcon, ResolveIcon } from '../../../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../../../config/svg/CommonSvgIcon';
import { Resolve } from './Resolve';

export const PipViewTabs = (props: any) => {
	const { t } = useTranslation();

	const [select1on1Tab, setSelect1on1Tab] = useState<any>(Enums.ONE);

	const handleTabChange = (event: any, newValue: number) => {
		setSelect1on1Tab(newValue);
	};
	function a11yProps(index: number) {
		return {
			id: `user-tab-${index}`,
			'aria-controls': `user-tab-tabpanel-${index}`,
		};
	}
	return (
		<Box className='pip-view-tabs'>
			<Box className='pip-view-tab-head'>
				<Tabs
					className='okr-tab-button okr-tab-white-button'
					value={select1on1Tab}
					onChange={handleTabChange}
					aria-label='User Tabs'
				>
					<Tab
						label={
							<>
								<AreasImprovementsIcon />
								{t('areaOfImprovements')}
							</>
						}
						value={Enums.ONE}
						{...a11yProps(Enums.ONE)}
					/>
					<Tab
						label={
							<>
								<DueDateIcon />
								{'Reviews (Nov 25, 2023)'}
							</>
						}
						value={Enums.TWO}
						{...a11yProps(Enums.TWO)}
					/>
					<Tab
						label={
							<>
								<ResolveIcon />
								{t('resolve')}
							</>
						}
						value={Enums.THREE}
						{...a11yProps(Enums.THREE)}
					/>
				</Tabs>
			</Box>
			<Box className='pip-view-tab-content'>
				{select1on1Tab === Enums.ONE && (
					<>
						<Accordion className='pip-accordion-panel full-rectangular-card' square expanded={true}>
							<AccordionSummary expandIcon={<RightArrowIcon />} aria-controls='panel2d-content' id='panel2d-header'>
								<Typography className='font-weight-normal' variant='h4'>
									{t('areaOfImprovements')}
								</Typography>
							</AccordionSummary>
							<AccordionDetails>
								<Box className='pip-improvements-area' id='pip_area_of_improvements_container'>
									<Box className='long-text'>
										Focus on implementing a holistic approach to sales that includes a deep understanding of the sales
										process, effective pipeline management, and the ability to consistently achieve or surpass sales
										targets. Develop a comprehensive strategy that involves setting realistic goals, creating a
										systematic sales plan, and executing it with persistence and adaptability.
									</Box>
								</Box>
							</AccordionDetails>
						</Accordion>
						<Accordion className='pip-accordion-panel full-rectangular-card' square expanded={true}>
							<AccordionSummary expandIcon={<RightArrowIcon />} aria-controls='panel3d-content' id='panel3d-header'>
								<Typography className='font-weight-normal' variant='h4'>
									{t('tasksLabel')}
								</Typography>
							</AccordionSummary>
							<AccordionDetails>
								<Box className='pip-tasks-area'>{t('tasksLabel')}</Box>
							</AccordionDetails>
						</Accordion>
					</>
				)}
				{select1on1Tab === Enums.TWO && <>bbbb</>}
				{select1on1Tab === Enums.THREE && (
					<>
						<Resolve {...props} />
					</>
				)}
			</Box>
		</Box>
	);
};
