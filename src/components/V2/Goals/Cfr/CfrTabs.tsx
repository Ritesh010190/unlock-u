import React from 'react';
import PropTypes from 'prop-types';
import { Badge, Box, Tab, Tabs } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { ConversationIcon, NotesIcon, TasksIcon } from '../../../../config/svg/CommonSvg';
import { PersonalFeedbackIcon } from '../../../../config/svg/PersonalFeedbackSvg';

export const CfrTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index, ...other } = props;

	return (
		<Box
			role='tabpanel'
			hidden={value !== index}
			id={`cfr-tab-${index}`}
			aria-labelledby={`cfr-tab-${index}`}
			{...other}
		>
			{value === index && <Box p={0}>{children}</Box>}
		</Box>
	);
};

CfrTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index: number) {
	return {
		id: `cfr-tabpanel-${index}`,
		'aria-controls': `cfr-tabpanel-${index}`,
	};
}

export const CfrTabs: React.FC<any> = (props) => {
	const { handleTabChange = {}, tabSelected = 0, taskCount } = props;
	const { t } = useTranslation();
	return (
		<Tabs className='okr-drawer-tabs' value={tabSelected} onChange={handleTabChange} aria-label='Cfr Tabs'>
			<Tab
				icon={
					<Badge variant='dot' className='dot-bubble' color='secondary' invisible={true}>
						<ConversationIcon />
					</Badge>
				}
				label={t('conversationLabel')}
				value={0}
				{...a11yProps(0)}
			/>
			{/* <Tab icon={<PersonalFeedbackIcon />} label={t('feedbackLabel')} value={1} {...a11yProps(1)} /> */}
			<Tab
				icon={
					<Badge variant='dot' className='dot-bubble' color='secondary' invisible={true}>
						<TasksIcon />
					</Badge>
				}
				label={
					<>
						{t('tasksLabel')}
<<<<<<< HEAD
						<span>({taskCount.completedTask}/{taskCount.totalTask})</span>
=======
						<span className='count-text'>
							({taskCount.completedTask}/{taskCount.totalTask})
						</span>
>>>>>>> 2837252e435349333dc29a459bafdc4e51730e5e
					</>
				}
				value={2}
				{...a11yProps(2)}
			/>
			<Tab
				icon={
					<Badge variant='dot' className='dot-bubble' color='secondary' invisible={true}>
						<NotesIcon />
					</Badge>
				}
				label={
					<>
						{t('notesLabel')}
						<span className='count-text'>(3)</span>
					</>
				}
				value={3}
				{...a11yProps(3)}
			/>
		</Tabs>
	);
};
