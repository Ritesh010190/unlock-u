import React, { Fragment, useState } from 'react';
import { Avatar, Box, Tooltip, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { DueDateIcon, LinkIcon, LowPriorityIcon, NoUserIcon } from '../../config/svg/CommonSvg';
import { CancelIcon } from '../../config/svg/Action';
import { OKRButton } from '../Common/OKRButton';
import { TaskPriorityPopper } from './TaskPriorityPopper';

export const TaskQuickLinks: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='quick-links-btn'>
			<Box className='links-col priority-links'>
				<OKRButton className='blue-btn low-priority' icon={<LowPriorityIcon />} title={'Low Priority'} />
				<TaskPriorityPopper {...props} />
			</Box>
			<Box className='links-col delegate-to-links'>
				<OKRButton className='blue-btn' icon={<NoUserIcon />} title={t('delegateTo')} />
				<Box className='selected-item selected-delegate'>
					<Tooltip arrow title={'Smrita Gupta'}>
						<Avatar>SG</Avatar>
					</Tooltip>
					<OKRButton className='cancel-btn' icon={<CancelIcon />} />
				</Box>
			</Box>
			<Box className='links-col due-on-links'>
				<OKRButton className='blue-btn' icon={<DueDateIcon />} title={t('dueOn')} />
				<Box className='selected-item selected-due-on'>
					<OKRButton className='btn-link-type1' text={'Jun 7, 2023'} icon={<DueDateIcon />} title={t('dueOn')} />
					<OKRButton className='cancel-btn' icon={<CancelIcon />} />
				</Box>
			</Box>
			<Box className='links-col kr-linking'>
				<OKRButton className='blue-btn link-icon-btn' icon={<LinkIcon />} title={t('linkKR')} />
				<Box className='selected-item selected-kr-linking'>
					<Box className='kr-linking-name'>
						<LinkIcon />
						<Typography variant='h6'>name</Typography>
					</Box>
					<OKRButton className='cancel-btn' icon={<CancelIcon />} />
				</Box>
			</Box>
		</Box>
	);
};
