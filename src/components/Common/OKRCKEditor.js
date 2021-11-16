import React, { useState, useEffect } from 'react';
import { Box, FormLabel, makeStyles } from '@material-ui/core';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

const useStyles = makeStyles(() => ({
	root: {
		'&& .ck-toolbar': {
			border: 'none !important',
		},
		'&& .ck-content': {
			color: '#292929',
			lineHeight: '22px',
			maxHeight: '98px',
			minHeight: '60px',
			overflow: 'auto',
			border: 'none !important',
			borderBottom: '1.4px solid rgba(161,171,185,.5)!important',
		},
		'&& .ck-focused': {
			boxShadow: 'none !important',
			border: 'none !important',
			borderBottom: '1.4px solid rgba(161,171,185,.5)!important',
		},
	},
}));

export const OKRCKEditor = (props) => {
	const classes = useStyles();
	const { label, placeholder, description, handleEditorChange, onBlurDesc } = props;
	const [value, setValue] = useState(description);

	useEffect(() => {
		setValue(description);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	return (
		<Box className={classes.root}>
			<FormLabel>{label}</FormLabel>
			<CKEditor
				editor={ClassicEditor}
				data={value}
				placeholder={placeholder}
				config={{
					placeholder,
					toolbar: [],
					link: {
						defaultProtocol: 'https://',
						addTargetToExternalLinks: true,
					},
				}}
				onChange={(event, editor) => {
					const data = editor.getData();
					setValue(data);
					handleEditorChange(data);
				}}
				onBlur={onBlurDesc ? onBlurDesc : () => {}}
			/>
		</Box>
	);
};
