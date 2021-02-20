import { Box } from '@material-ui/core';
import React from 'react';
import { Enums } from '../../../config/enums';
import { EditIcon } from '../../../config/svg/CommonSvg';
import { AddObjectivesIcon, SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { OKRButton } from '../../Common/OKRButton';
import './style.scss';
import AutoSaveIcon from '../../../images/save.gif';

export const OkrFieldActions: React.FC<any> = (props) => {
	const { handleListAction, okr, kr, type, showGoalAndKrAttribute, showEditLoader, showAddToObjective } = props;
	const keyData = type === 'kr' ? kr : okr;
	const id = type === 'okr' ? okr.goalObjectiveId : keyData.goalKeyId;
	const isAddToObjVisible = Boolean(okr.krStatusId === Enums.KR_STATUS_ACCEPTED);

	return (
		<Box className='okr-field-actions'>
			<OKRButton
				className='edit-btn'
				icon={<EditIcon />}
				title={'Edit'}
				handleClick={(e: any) => handleListAction(e, okr, kr, type)}
			/>
			<OKRButton
				className='settings-btn'
				icon={<SettingsIcon />}
				title={'Attributes'}
				handleClick={(e: any) => showGoalAndKrAttribute(e, okr, kr, type)}
			/>
			{showEditLoader && id === showEditLoader.id && showEditLoader.status === 'pending' && (
				<OKRButton className='settings-btn'>
					<AutoSaveIcon />
				</OKRButton>
			)}
			{isAddToObjVisible ? (
				<OKRButton
					className='add-objective-btn'
					icon={<AddObjectivesIcon />}
					title={'Add to Objective'}
					handleClick={(e: any) => showAddToObjective(e, okr, kr, type)}
				/>
			) : (
				<></>
			)}
		</Box>
	);
};
