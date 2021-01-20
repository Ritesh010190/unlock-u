import React, { Fragment } from 'react';
import { Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { ThemeProvider, createMuiTheme } from '@material-ui/core/styles';
import './styles/base.scss';
import AppRoutes from './config/routes';

const App = (props) => {
	const theme = createMuiTheme({
		typography: {
			fontFamily: ['DM Sans', 'sans-serif'].join(','),
		},
	});
	const { t } = useTranslation();
	return (
		<Fragment>
			<ThemeProvider theme={theme}>
				<AppRoutes {...props} t={t} />
				<div className='screenlock-message'>
					<Typography>
						Oops! This device is currently not compatible with IPAD or other mobile devices. We would soon introduce
						them for our product. However, if you are still observing this issue in your desktop or laptop, following
						could be the possible reasons for the same:
					</Typography>
					<Typography>
						You browser zoom setting is expanded to more than what the current resolution is set.This application
						currently works best in desktop/laptops with display settings greater than 1024 pixels
					</Typography>
				</div>
			</ThemeProvider>
		</Fragment>
	);
};

export default App;
