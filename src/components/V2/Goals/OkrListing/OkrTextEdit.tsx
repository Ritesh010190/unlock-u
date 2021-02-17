import React from 'react';
import { ClickAwayListener, TextField, Box } from '@material-ui/core';
import { OKRButton } from '../../../Common/OKRButton';
import './style.scss';

export const OkrTextEdit: React.FC<any> = (props) => {
	const { updateName, updateTextValue, handleClickInputAway, okr, kr, goalType } = props;

	return (
		<ClickAwayListener onClickAway={handleClickInputAway}>
			<Box>
				<TextField
					rows={2}
					multiline
					value={okr.objectiveName}
					fullWidth
					onChange={(e) => updateTextValue(e, okr, 1)}
				/>
				<OKRButton className='btn3 btn-collapsed' text={'Save'} handleClick={(e) => updateName(e, okr, goalType, kr)} />
				<OKRButton
					className='btn3 btn-collapsed'
					text={'Cancel'}
					handleClick={(e) => handleClickInputAway(e, okr, goalType, kr)}
				/>
			</Box>
		</ClickAwayListener>
	);
};
