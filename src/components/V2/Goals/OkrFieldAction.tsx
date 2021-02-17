import { Box } from '@material-ui/core';
import React from 'react';
import { EditIcon } from '../../../config/svg/CommonSvg';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { OKRButton } from '../../Common/OKRButton';
import './style.scss';

export const OkrFieldActions: React.FC<any> = (props) => {
	const { handleListAction, okr, kr, type, showGoalAndKrAttribute, showEditLoader } = props;
	const keyData = type === 'kr' ? kr : okr;
	const id = type === 'okr' ? okr.goalObjectiveId : keyData.goalKeyId;

	return (
		<Box className='okr-field-actions'>
			<OKRButton
				className='edit-btn'
				icon={<EditIcon />}
				title={'Edit'}
				handleClick={(e) => handleListAction(e, okr, kr, type)}
			/>
			<OKRButton
				className='settings-btn'
				icon={<SettingsIcon />}
				title={'Attributes'}
				handleClick={(e) => showGoalAndKrAttribute(e, okr, kr, type)}
			/>
			{showEditLoader && id === showEditLoader.id && showEditLoader.status === 'pending' && (
				<OKRButton className='settings-btn' text={'...'} />
			)}
		</Box>
	);
};
