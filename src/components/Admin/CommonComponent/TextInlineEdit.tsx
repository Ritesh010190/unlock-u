import React, { useState } from 'react';
import { ClickAwayListener, TextField, Box } from '@material-ui/core';
import { OKRButton } from '../../Common/OKRButton';
import { CrossIcon, TickThinIcon } from '../svg/CommonSvgIcon';
import { useTranslation } from 'react-i18next';

export const TextInlineEdit: React.FC<any> = (props) => {
	const { inlineEdit, setInlineEdit } = props;
	const [textValue, setTextValue] = useState<String>();
	const [open, setOpen] = React.useState(false);
	const inputRef = React.useRef<any>();
	const { t } = useTranslation();
	const enterFocus = (e: any) => {
		e.currentTarget.setSelectionRange(e.currentTarget.value.length, e.currentTarget.value.length);
	};
	const handleClickAway = () => {
		setOpen(false);
		setInlineEdit(false);
	};
	return (
		<ClickAwayListener onClickAway={(e) => handleClickAway()}>
			<Box className='edit-text-field'>
				<TextField
					//rows={1}
					//multiline
					value={textValue}
					autoFocus
					fullWidth
					onChange={(e) => setTextValue(e.target.value)}
					inputRef={inputRef}
					onFocus={(e) => enterFocus(e)}
					placeholder={t('teamNameLabel')}
				/>
				<Box className='edit-actions'>
					<OKRButton
						className='edit-cancel'
						icon={<CrossIcon />}
						handleClick={(e) => {
							e.preventDefault();
							e.stopPropagation();
						}}
					/>
					<OKRButton
						className='edit-save'
						icon={<TickThinIcon />}
						handleClick={(e) => {
							e.preventDefault();
							e.stopPropagation();
						}}
					/>
				</Box>
			</Box>
		</ClickAwayListener>
	);
};
