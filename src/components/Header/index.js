import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
	return (
		<Header role="banner">
			<Link to={'/about'}>{'about'}</Link>
		</Header>
	);
}
