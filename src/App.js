import React, { useEffect, Fragment } from 'react';
import { Typography, Box } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { ThemeProvider, createTheme } from '@material-ui/core/styles';
import AppRoutes from './config/routes';
import ResponsiveImg from '../src/images/responsive-img.svg';
import './styles/syncfusion.css';
import { PublicClientApplication } from '@azure/msal-browser';
import { MsalProvider } from '@azure/msal-react';
import { msalConfig } from './config/azureAuthConfig';
import { GAinitialize, GApageView } from './config/utils';
import './styles/base.scss';
import Footer from './containers/Footer';
/**
 * Initialize a PublicClientApplication instance which is provided to the MsalProvider component
 * We recommend initializing this outside of your root component to ensure it is not re-initialized on re-renders
 */

const msalInstance = new PublicClientApplication(msalConfig);
GAinitialize(process.env.REACT_APP_GOOGLE_ANALYTICS);
const App = (props) => {
	useEffect(() => {
		GApageView(window.location.pathname + window.location.search);
	}, []);
	const theme = createTheme({
		typography: {
			fontFamily: ['DM Sans', 'sans-serif'].join(','),
		},
	});
	const { t } = useTranslation();
	return (
		<Fragment>
			<MsalProvider instance={msalInstance}>
				<ThemeProvider theme={theme}>
					{!(window !== window.parent && !window.opener) && (
						<>
							<AppRoutes {...props} t={t} />
							<Footer {...props} t={t} />
						</>
					)}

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
			</MsalProvider>
		</Fragment>
	);
};

export default App;
