import React, { useEffect, useState, Fragment } from 'react';
import { Typography, Box } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { ThemeProvider, createTheme } from '@material-ui/core/styles';
import AppRoutes from './config/routes';
import ResponsiveImg from '../src/images/responsive-img.svg';
import './styles/syncfusion.css';
import { PublicClientApplication } from '@azure/msal-browser';
import { MsalProvider } from '@azure/msal-react';
import { msalConfig } from './config/azureAuthConfig';
// import { GAinitialize, GApageView } from './config/utils';
import './styles/base.scss';
import AlertDialog from './components/Common/Dialog';
/**
 * Initialize a PublicClientApplication instance which is provided to the MsalProvider component
 * We recommend initializing this outside of your root component to ensure it is not re-initialized on re-renders
 */

const msalInstance = new PublicClientApplication(msalConfig);
// GAinitialize(process.env.REACT_APP_GOOGLE_ANALYTICS);
const App = (props) => {
	// useEffect(() => {
	// 	GApageView(window.location.pathname + window.location.search);
	// 	//console.log = console.warn = console.error = () => {};
	// }, []);
	const theme = createTheme({
		typography: {
			fontFamily: ['Lato', 'sans-serif'].join(','),
		},
	});
	const { t } = useTranslation();
	const [modalOpen, setModalOpen] = useState(false);
	const handleCloseModal = (e, type) => {
		e.preventDefault();
		e.stopPropagation();
		setModalOpen(false);
	};
	useEffect(() => {
		setModalOpen(true);
	}, []);
	return (
		<Fragment>
			<MsalProvider instance={msalInstance}>
				<ThemeProvider theme={theme}>
					{!(window !== window.parent && !window.opener) && <AppRoutes {...props} t={t} />}

					<div className='screenlock-message'>
						<Box className='screenlock-img'>
							<img src={ResponsiveImg} alt='responsive' />
						</Box>
						<Typography>
							Oops! We are not compatible with mobile or tablet devices yet. We will get there soon.
							<br />
							However, if you are observing this issue in your desktop or laptop, then it could be because your browser
							zoom setting may have got expanded to more than what the current resolution is.
						</Typography>

						<Typography>
							We recommend using desktop or laptops with display settings set to greater than 1024 pixels.
						</Typography>
					</div>
				</ThemeProvider>
			</MsalProvider>
			{modalOpen && (
				<AlertDialog
					module='relogin'
					message={t('reloginMessage')}
					handleCloseModal={handleCloseModal}
					modalOpen={modalOpen}
				/>
			)}
		</Fragment>
	);
};

export default App;
