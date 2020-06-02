import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
	return (
		<Fragment>
			<Link to={'/about'}>{'about'}</Link>
		</Fragment>
	);
}
