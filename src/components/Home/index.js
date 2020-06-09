import React, { Fragment } from 'react';

const Home = (props) => (
	<Fragment>
		<div className='wrapper'>{props.children}</div>
	</Fragment>
);

export default Home;
