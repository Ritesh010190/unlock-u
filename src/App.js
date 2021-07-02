import React, { Fragment } from 'react';
import { Typography, Box } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { ThemeProvider, createMuiTheme } from '@material-ui/core/styles';
import AppRoutes from './config/routes';
import ResponsiveImg from '../src/images/responsive-img.svg';
import './styles/base.scss';
import './styles/syncfusion.css';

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
					<Box className='screenlock-img'>
						<img src={ResponsiveImg} alt='responsive' />
					</Box>
					<Typography>
						Oops! This application is currently not compatible with IPAD or other mobile devices. We would soon
						introduce them for our product. However, if you are still observing this issue in your desktop or laptop,
						following could be the possible reasons for the same:
						<br />
						Your browser zoom setting is expanded to more than what the current resolution is set.
					</Typography>

					<Typography>
						This application currently works best in desktop/laptops with display settings greater than 1024 pixels.
					</Typography>
				</div>
			</ThemeProvider>
		</Fragment>
	);
};

export default App;
