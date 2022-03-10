import { Box, Typography } from '@material-ui/core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { CfrTabPanel, CfrTabs } from './CfrTabs';
import '../../../../styles/cfr.scss';
import { CommentEdit } from './CommentEdit';
import { Conversation } from './Conversation';
import { Notes } from './Notes';
import { Tasks } from './Tasks';

export const Cfr: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const [tabSelected, setTabSelected] = React.useState<Number>(0);
	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};
	return (
		<Box className='okr-drawer-content '>
			<Box className='okr-drawer-content-inner'>
				<Box className='cfr-head'>
					<Box className='okr-name'>
						<Typography variant='h4'>{t('objectiveName')}</Typography>
						<Typography>
							Design products & services for circularity and reuse materials at their highest environmental and social
							value.
						</Typography>
					</Box>
					<CfrTabs {...props} handleTabChange={handleTabChange} tabSelected={tabSelected} />
					{tabSelected === 0 ? (
						<>
							<CommentEdit {...props} showAvatar={true} placeholderText={t('conversationPlaceholdarText')} />
							<Box className='count-head'>
								<Typography variant='body2'>0 {t('commentsLabel')}</Typography>
							</Box>
						</>
					) : tabSelected === 1 ? (
						<>
							<CommentEdit {...props} showAvatar={true} placeholderText={t('requestPlaceholdarText')} />
							<Box className='count-head'>
								<Typography variant='body2'>0 {t('requestsLabel')}</Typography>
							</Box>
						</>
					) : tabSelected === 2 ? (
						<>
							<CommentEdit {...props} showAvatar={false} placeholderText={t('addTaskPlaceholdarText')} />
							<Box className='count-head'>
								<Typography variant='body2'>{t('taskCompletedText', { currentTask: 0, toalTask: 5 })}</Typography>
							</Box>
						</>
					) : tabSelected === 3 ? (
						<>
							<CommentEdit {...props} showAvatar={false} placeholderText={t('notesPlaceholdarText')} />
							<Box className='count-head'>
								<Typography variant='body2'>0 {t('notesLabel')}</Typography>
							</Box>
						</>
					) : (
						<></>
					)}
				</Box>
				<Box className='tabs-panel-content'>
					<CfrTabPanel value={tabSelected} index={0}>
						<Conversation {...props} />
					</CfrTabPanel>
					<CfrTabPanel value={tabSelected} index={1}>
						<Box className='tab-panel-inner'>Feedback</Box>
					</CfrTabPanel>
					<CfrTabPanel value={tabSelected} index={2}>
						<Tasks {...props} />
					</CfrTabPanel>
					<CfrTabPanel value={tabSelected} index={3}>
						<Notes {...props} />
					</CfrTabPanel>
				</Box>
			</Box>
		</Box>
	);
};
