import React from 'react';
import { Provider } from 'react-redux';
import { createBrowserHistory } from 'history';
import { I18nextProvider } from 'react-i18next';
import store from './store/configureStore';
import { Router } from 'react-router-dom';
import { render } from 'react-dom';
import i18n from './config/i18n';
import App from './App.js';
import { SnackbarProvider } from 'notistack';

const customHistory = createBrowserHistory(); //This maintains custom history

render(
	<SnackbarProvider maxSnack={3}>
		<Provider store={store}>
			<I18nextProvider i18n={i18n}>
				<Router history={customHistory}>
					<App />
				</Router>
			</I18nextProvider>
		</Provider>
	</SnackbarProvider>,
	document.getElementById('okr-app')
);
