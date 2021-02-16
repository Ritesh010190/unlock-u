import { Box, Button, Tooltip } from '@material-ui/core';
import React, { Fragment } from 'react';
import { EditIcon } from '../../../config/svg/CommonSvg';
import { AddObjectivesIcon, SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { OKRButton } from '../../Common/OKRButton';
import './style.scss';

export const OkrFieldActions: React.FC<any> = (props) => {
	return (
		<Box className='okr-field-actions'>
			<OKRButton className='edit-btn' icon={<EditIcon />} title={'Edit'} />
			<OKRButton className='settings-btn' icon={<SettingsIcon />} title={'Attributes'} />
		</Box>
	);
};
