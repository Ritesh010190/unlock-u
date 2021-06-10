import { Box } from '@material-ui/core';
import React from 'react';
import { EditIcon } from '../../../config/svg/CommonSvg';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { OKRButton } from '../../Common/OKRButton';
import './style.scss';
import AutoSaveIcon from '../../../images/save.gif';

export const OkrFieldActions: React.FC<any> = (props) => {
	const { handleListAction, okr, kr, type, showGoalAndKrAttribute, showEditLoader } = props;
	// const isAddToObjVisible = Boolean(okr.krStatusId === Enums.KR_STATUS_ACCEPTED);
	const keyData = type === 2 ? kr : okr;
	const id = type === 1 ? okr.goalObjectiveId : keyData.goalKeyId;
	return (
		<Box className='okr-field-actions'>
			<OKRButton
				className={`edit-btn ${keyData.edit ? 'edit-active' : ''} `}
				icon={<EditIcon />}
				title={'Edit'}
				handleClick={(e: any) => handleListAction(e, okr, kr, type)}
			/>
			<OKRButton
				className='settings-btn'
				icon={<SettingsIcon />}
				title={`${keyData.type === 2 ? 'Objective Attributes' : 'Key Result Attributes'} `}
				handleClick={(e: any) => showGoalAndKrAttribute(e, okr, kr, type)}
			/>
			{showEditLoader && id === showEditLoader.id && showEditLoader.status === 'pending' && (
				<Box className='spinner'>
					<Box className='bounce1'></Box>
					<Box className='bounce2'></Box>
					<Box className='bounce3'></Box>
				</Box>
			)}

			{/* Not in Scope */}
			{/* {isAddToObjVisible ? (
				<OKRButton
					className='add-objective-btn'
					icon={<AddObjectivesIcon />}
					title={'Add to Objective'}
					handleClick={(e: any) => props.showAddToObjective(e, okr, kr, type)}
				/>
			) : (
				<></>
			)} */}
		</Box>
	);
};
