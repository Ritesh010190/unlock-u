import React, { useCallback, useState } from 'react';
import { OKRButton } from '../common/GoalsButton';
import { CancelIcon, TickIcon } from '../../../config/svg/Action';
import { useDispatch } from 'react-redux';
import { setOkrCreationInProgress } from '../../../action/common';
import { useClickAway } from '../hooks/useClickAway';

export const OkrTextEdit: React.FC<any> = (props) => {
	const { updateName, handleClickInputAway, okr, kr, goalType } = props;
	const keyData = goalType === 2 ? kr : okr;
	const description = goalType === 1 ? okr.objectiveName : keyData.keyDescription;
	const [textValue, setTextValue] = useState<String>(description);
	const inputRef = React.useRef<any>();
	const dispatch = useDispatch();
	const enterFocus = (e: any) => {
		e.currentTarget.setSelectionRange(e.currentTarget.value.length, e.currentTarget.value.length);
	};

	const onClickAway = useCallback(
		(e: MouseEvent | TouchEvent) => handleClickInputAway(e, okr, goalType, keyData, textValue),
		[handleClickInputAway, okr, goalType, keyData, textValue]
	);
	const clickAwayRef = useClickAway<HTMLDivElement>(onClickAway);

	return (
		<div ref={clickAwayRef} className='edit-okr-field'>
			<textarea
				rows={2}
				value={textValue as string}
				autoFocus
				className='-ml-[10px] w-full px-[10px] py-[5px] border-[1.4px] border-okr-primary rounded-t-md rounded-b-none text-okr-h4 leading-okr-2 font-bold resize-none outline-none focus:shadow-[0_0_5px_rgba(6,100,177,0.5)]'
				onChange={(e) => {
					setTextValue(e.target.value);
					dispatch(setOkrCreationInProgress(true));
				}}
				ref={inputRef}
				onFocus={(e) => enterFocus(e)}
			/>
			<div className='textfield-action-btn'>
				<OKRButton
					className='cancel-btn'
					icon={<CancelIcon />}
					handleClick={(e: any) => {
						e.preventDefault();
						e.stopPropagation();
						dispatch(setOkrCreationInProgress(false));
						handleClickInputAway(e, okr, goalType, keyData, '', false);
					}}
				/>
				<OKRButton
					className='save-btn'
					icon={<TickIcon />}
					handleClick={(e: any) => {
						e.preventDefault();
						e.stopPropagation();
						dispatch(setOkrCreationInProgress(false));
						updateName(e, okr, goalType, keyData, textValue);
					}}
				/>
			</div>
		</div>
	);
};
