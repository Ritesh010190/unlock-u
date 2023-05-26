import React, { Fragment, useState } from 'react';
import { Avatar, Box, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { DueDateIcon, LinkIcon, LowPriorityIcon, NoUserIcon } from '../../config/svg/CommonSvg';
import { CancelIcon } from '../../config/svg/Action';
import { OKRButton } from '../Common/OKRButton';

export const TaskQuickLinks: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='quick-links-btn'>
			<Box className='links-col priority'>
				<OKRButton className='blue-btn' icon={<LowPriorityIcon />} title={'Low Priority'} />
			</Box>
			<Box className='links-col delegate'>
				<OKRButton className='blue-btn' icon={<NoUserIcon />} title={'Delegate to'} />
				<Box className='selected-item selected-delegate'>
					<Avatar>SG</Avatar>
					<OKRButton className='cancel-btn' icon={<CancelIcon />} />
				</Box>
			</Box>
			<Box className='links-col due-on'>
				<OKRButton className='blue-btn' icon={<DueDateIcon />} title={'Due to'} />
				<Box className='selected-item selected-due-on'>
					<OKRButton className='btn-link-type1' text={'Jun 7, 2023'} icon={<DueDateIcon />} title={'Due to'} />
					<OKRButton className='cancel-btn' icon={<CancelIcon />} />
				</Box>
			</Box>
			<Box className='links-col kr-linking'>
				<OKRButton className='blue-btn link-icon-btn' icon={<LinkIcon />} title={'Link to Key Result'} />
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
