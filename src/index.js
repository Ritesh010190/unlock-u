import React from 'react';
import { Provider } from 'react-redux';
import store from './store/configureStore';
import { render } from 'react-dom';
import './config/i18n';
import App from './App.js';

render(
	<Provider store={store}>
		<App />
	</Provider>,
	document.getElementById('okr-app')
);
