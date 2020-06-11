import React from 'react';
import { Provider } from 'react-redux';
import { createBrowserHistory } from 'history';
import store from './store/configureStore';
import { Router } from 'react-router-dom';
import { render } from 'react-dom';
import './config/i18n';
import App from './App.js';

const customHistory = createBrowserHistory(); //This maintains custom history

render(
	<Provider store={store}>
		<Router history={customHistory}>
			<App />
		</Router>
	</Provider>,
	document.getElementById('okr-app')
);
