import { Box } from '@material-ui/core';
import React from 'react';
import { EditIcon } from '../../../config/svg/CommonSvg';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { OKRButton } from '../../Common/OKRButton';
import './style.scss';

export const OkrFieldActions: React.FC<any> = (props) => {
	const { showActionButton, okr } = props;
	return (
		<Box className='okr-field-actions'>
			<OKRButton
				className='edit-btn'
				icon={<EditIcon />}
				title={'Edit'}
				handleClick={(e) => showActionButton(e, okr, 'edit')}
			/>
			<OKRButton className='settings-btn' icon={<SettingsIcon />} title={'Attributes'} />
		</Box>
	);
};
