import React, {useEffect} from 'react';
import { Route } from 'react-router';
import {
    BrowserRouter as Router,
	Switch
} from "react-router-dom";
import Home from '../components/Home';
import SignIn from '../containers/SignIn';

const about = () => <div>about</div>;

export default function AppRoutes() {
	//const history = useHistory();
    const loginUserDetail = localStorage.getItem('userDetail');

    useEffect(() => {
        if (!loginUserDetail) {
			alert('redirect');
            //history.push('/');
        }
	}, [loginUserDetail])
	
	return (
		<Router>
			<Switch>
				<Route path='/signin' exact component={SignIn} />
				<Route path='/' exact component={Home} />
				<Route path='/about' exact component={about} />
				<Route path='/unauthorized' exact />
			</Switch>
		</Router>
	);
}
