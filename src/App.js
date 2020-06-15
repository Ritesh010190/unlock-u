import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import './styles/base.scss';
import AppRoutes from './config/routes';

const App = (props) => {
	const { t } = useTranslation();
	return (
		<Fragment>
			<AppRoutes {...props} t={t} />
		</Fragment>
	);
};

export default App;
