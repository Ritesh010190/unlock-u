import React, { useEffect } from 'react';
import { useSnackbar } from 'notistack';

export const CommonMessages: React.FC<any> = (props) => {
	const { snackbarProps, setSnackbarProps } = props;
	const { show, message, variant } = snackbarProps;
	const { enqueueSnackbar } = useSnackbar();
	console.log('');
	useEffect(() => {
		enqueueSnackbar(message, {
			variant: variant,
			autoHideDuration: 2000,
		});
		return () => {
			setSnackbarProps({});
		};
	}, [show, enqueueSnackbar, message, setSnackbarProps, variant]);
	return null;
};
