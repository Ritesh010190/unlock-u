import { Box } from '@material-ui/core';
import React, { useEffect, useState } from 'react';
import { Badge } from '@material-ui/core';
import { checkPermission } from '../../../config/rolePermission';
import { ConversationIcon, EditIcon, NotesIcon, TasksIcon } from '../../../config/svg/CommonSvg';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { removeLocalStorageItem } from '../../../services/StorageService';
import { editOkrs } from '../../Admin/AdminConstant';
import { OKRButton } from '../../Common/OKRButton';
import { OKRDrawer } from '../../Common/OKRDrawer';
import { Cfr } from './Cfr';
import './style.scss';

export const Conversation: React.FC<any> = (props) => {
	const {
		handleCfrOpen,
		kr,
		okr,
		type,
	} = props;
	const handleOpen = (event: any) => {
		handleCfrOpen(event, type, kr, okr, '');
	};

	return (
		<>
			<OKRButton
				handleClick={(e) => handleOpen(e)}
				className={`conversation-btn`}
				icon={
					<Badge variant='dot' className='dot-bubble' color='secondary' invisible={true}>
						<ConversationIcon />
					</Badge>
				}
				title={'Conversations'}
			/>
		</>
	);
};
