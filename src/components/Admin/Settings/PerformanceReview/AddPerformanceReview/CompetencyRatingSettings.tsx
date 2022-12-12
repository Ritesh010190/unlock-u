import React, { Fragment, useState } from 'react';
import { Box, FormControlLabel, List, ListItem, Switch, Tab, Tabs, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import PropTypes from 'prop-types';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import {
	CommittedIcon,
	CoreValuesIcon,
	ManagerRatingIcon,
	PerformReviewRolesIcon,
	SelfRatingIcon,
} from '../../../../../config/svg/CommonSvgIcon';

export const CompetencyTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index, ...other } = props;

	return (
		<Box
			role='tabpanel'
			hidden={value !== index}
			id={`competency-tab-${index}`}
			aria-labelledby={`competency-tab-${index}`}
			{...other}
		>
			{value === index && <Box p={0}>{children}</Box>}
		</Box>
	);
};

CompetencyTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index: number) {
	return {
		id: `competency-tabpanel-${index}`,
		'aria-controls': `competency-tabpanel-${index}`,
	};
}
export const CompetencyRatingSettings: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [tabSelected, setTabSelected] = useState<Number>(0);
	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};
	return (
		<Box className='competency-rating'>
			<Tabs className='okr-tab-button' value={tabSelected} onChange={handleTabChange} aria-label='Admin Tabs'>
				<Tab icon={<PerformReviewRolesIcon />} label={t('performReviewRoles')} value={0} {...a11yProps(0)} />
				<Tab icon={<CoreValuesIcon />} label={t('coreValues')} value={1} {...a11yProps(1)} />
			</Tabs>
			<Box className='competency-tab-panel-wrap'>
				<CompetencyTabPanel value={tabSelected} index={0}>
					<Box className='perform-review-role-listing'>
						<Box className='perform-role-item'>
							<List disablePadding>
								<ListItem className='col-1'>
									<Box>
										<Typography>Middle Management Level - 2</Typography>
										<Typography variant='h6'>Role</Typography>
									</Box>
								</ListItem>
								<ListItem className='col-2'>
									<Box>
										<Typography>360 Performance Review</Typography>
										<Typography variant='h6'>Rating Form</Typography>
									</Box>
									<Box>
										<Typography>action</Typography>
									</Box>
								</ListItem>
								<ListItem className='col-3'>
									<Box>
										<Typography>230</Typography>
										<Typography variant='h6'>Assessees</Typography>
									</Box>
								</ListItem>
							</List>
						</Box>
					</Box>
				</CompetencyTabPanel>
				<CompetencyTabPanel value={tabSelected} index={1}>
					test1
				</CompetencyTabPanel>
			</Box>
		</Box>
	);
};
