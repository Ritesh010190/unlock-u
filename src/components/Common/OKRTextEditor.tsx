import React, { Fragment, useEffect, useState } from 'react';
import { FormLabel } from '@material-ui/core';
import RichTextEditor from 'react-rte';

type GroupName =
	| 'INLINE_STYLE_BUTTONS'
	| 'BLOCK_TYPE_BUTTONS'
	| 'LINK_BUTTONS'
	| 'BLOCK_TYPE_DROPDOWN'
	| 'HISTORY_BUTTONS'
	| 'IMAGE_BUTTON';
interface OKRTextEditorProps {
	className?: string;
	toolbarClassName?: string;
	editorClassName?: string;
	rootStyle?: object;
	editorStyle?: object;
	toolbarStyle?: object;
	placeholder?: string;
	label?: string;
	description: any;
	isToolbarVisible?: boolean;
	handleEditorChange: (value: any) => void;
}

export const OKRTextEditor: React.FC<OKRTextEditorProps> = (props) => {
	const {
		description,
		isToolbarVisible = false,
		handleEditorChange,
		placeholder,
		label,
		className,
		toolbarClassName,
		editorClassName,
		rootStyle,
		editorStyle,
		toolbarStyle,
	} = props;
	const [value, setValue] = useState<any>(RichTextEditor.createEmptyValue());
	const display: GroupName[] = ['BLOCK_TYPE_BUTTONS', 'LINK_BUTTONS'];
	const toolbarConfig = {
		// Optionally specify the groups to display (displayed in the order listed).
		display: isToolbarVisible ? display : [],
		INLINE_STYLE_BUTTONS: [
			{ label: 'Bold', style: 'BOLD', className: 'custom-css-class' },
			{ label: 'Italic', style: 'ITALIC' },
			{ label: 'Underline', style: 'UNDERLINE' },
		],
		BLOCK_TYPE_DROPDOWN: [
			{ label: 'Normal', style: 'unstyled' },
			{ label: 'Heading Large', style: 'header-one' },
			{ label: 'Heading Medium', style: 'header-two' },
			{ label: 'Heading Small', style: 'header-three' },
		],
		BLOCK_TYPE_BUTTONS: [
			{ label: 'UL', style: 'unordered-list-item' },
			{ label: 'OL', style: 'ordered-list-item' },
		],
	};
	useEffect(() => {
		setValue(RichTextEditor.createValueFromString(description, 'html'));
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return (
		<Fragment>
			<FormLabel>{label}</FormLabel>
			<RichTextEditor
				className={className || ''}
				toolbarClassName={toolbarClassName || ''}
				editorClassName={editorClassName || ''}
				rootStyle={rootStyle || {}}
				editorStyle={editorStyle || {}}
				toolbarStyle={toolbarStyle || {}}
				toolbarConfig={toolbarConfig}
				value={value}
				placeholder={placeholder}
				onChange={(value: any) => {
					setValue(value);
					handleEditorChange(value);
				}}
			/>
		</Fragment>
	);
};
