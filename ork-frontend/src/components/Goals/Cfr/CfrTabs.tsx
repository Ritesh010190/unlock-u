import React from 'react';
import PropTypes from 'prop-types';
import { NativeTabs as Tabs, NativeTab as Tab, NativeTooltip as Tooltip } from '../utils/NativeMui';
import { useTranslation } from 'react-i18next';
import { ConversationIcon, NotesIcon, TasksIcon } from '../../../config/svg/CommonSvg';
import { getCurrentUserDetails, isConversationDisabled, isConversationUnread } from '../../../config/utils';

export const CfrTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index, ...other } = props;

	return (
		<div
			role='tabpanel'
			hidden={value !== index}
			id={`cfr-tab-${index}`}
			aria-labelledby={value === index ? `cfr-tab-${index}` : undefined}
			{...other}
		>
			{value === index && <div>{children}</div>}
		</div>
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
	const { handleTabChange = {}, tabSelected = 0, taskCount, notesCount, type, okr, kr } = props;
	const { t } = useTranslation();
	const currentUser = getCurrentUserDetails();
	const onlyConversationVisible = () => {
		return type === 4 || type === 5;
	};
	return (
		<Tabs className='okr-drawer-tabs' value={tabSelected} onChange={handleTabChange} aria-label='Cfr Tabs'>
			{isConversationDisabled(type, okr, kr, currentUser) ? (
				<Tooltip arrow title={`${t('conversationDisabledDrawer')} `}>
					<div className='drawer-conversation-tab'>
						<Tab
							// icon={
							// 	<Badge
							// 		variant='dot'
							// 		className='dot-bubble'
							// 		color='secondary'
							// 		invisible={isConversationUnread(type, okr, kr) ? false : true}
							// 	>
							// 		<ConversationIcon />
							// 	</Badge>
							// }
							label={
								<span className='MuiBadge-root dot-bubble' style={{ position: 'relative', display: 'inline-flex' }}>
									{t('conversationLabel')}
									{isConversationUnread(type, okr, kr) && (
										<span
											className='MuiBadge-dot MuiBadge-anchorOriginTopRightRectangle'
											style={{
												position: 'absolute',
												top: 0,
												right: 0,
												width: 6,
												height: 6,
												borderRadius: '50%',
												backgroundColor: '#f50057',
											}}
										/>
									)}
								</span>
							}
							value={0}
							disabled={isConversationDisabled(type, okr, kr, currentUser)}
							{...a11yProps(0)}
						/>
					</div>
				</Tooltip>
			) : (
				<Tab
					label={
						<span className='MuiBadge-root dot-bubble' style={{ position: 'relative', display: 'inline-flex' }}>
							{t('conversationLabel')}
							{isConversationUnread(type, okr, kr) && (
								<span
									className='MuiBadge-dot MuiBadge-anchorOriginTopRightRectangle'
									style={{
										position: 'absolute',
										top: 0,
										right: 0,
										width: 6,
										height: 6,
										borderRadius: '50%',
										backgroundColor: '#f50057',
									}}
								/>
							)}
						</span>
					}
					value={0}
					disabled={isConversationDisabled(type, okr, kr, currentUser)}
					{...a11yProps(0)}
				/>
			)}

			{/* <Tab icon={<PersonalFeedbackIcon />} label={t('feedbackLabel')} value={1} {...a11yProps(1)} /> */}
			{type !== 1 && !onlyConversationVisible() && (
				<Tab
					// icon={
					// 	<Badge variant='dot' className='dot-bubble' color='secondary' invisible={true}>
					// 		<TasksIcon />
					// 	</Badge>
					// }
					label={
						<>
							<span className='MuiBadge-root dot-bubble'>{t('tasksLabel')}</span>
						</>
					}
					value={2}
					{...a11yProps(2)}
				/>
			)}
			{!onlyConversationVisible() && (
				<Tab
					label={
						<>
							<span className='MuiBadge-root dot-bubble'>{t('notesLabel')}</span>
						</>
					}
					value={3}
					{...a11yProps(3)}
				/>
			)}
		</Tabs>
	);
};
