import React, { Fragment } from 'react';
import './styles/base.scss';
import AppRoutes from './config/routes';

const App = (props) => {
	return (
		<Fragment>
			<AppRoutes {...props} />
		</Fragment>
	);
};

export default App;
