import React from 'react';
import { ClickAwayListener, TextField, Box } from '@material-ui/core';
import { OKRButton } from '../../../Common/OKRButton';
import { CancelIcon, TickIcon } from '../../../../config/svg/Action';
import './style.scss';

export const OkrTextEdit: React.FC<any> = (props) => {
	const { updateName, updateTextValue, handleClickInputAway, okr, kr, goalType } = props;

	return (
		<ClickAwayListener onClickAway={handleClickInputAway}>
			<Box className='edit-okr-field'>
				<TextField
					rows={2}
					multiline
					value={okr.objectiveName}
					fullWidth
					onChange={(e) => updateTextValue(e, okr, 1)}
				/>
				<Box className='edit-okr-actions'>
					<OKRButton
						className='edit-okr-cancel'
						icon={<CancelIcon />}
						handleClick={(e) => updateName(e, okr, goalType, kr)}
					/>
					<OKRButton
						className='edit-okr-save'
						icon={<TickIcon />}
						handleClick={(e) => handleClickInputAway(e, okr, goalType, kr)}
					/>
				</Box>
			</Box>
		</ClickAwayListener>
	);
};
