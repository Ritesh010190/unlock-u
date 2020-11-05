import React, { useEffect, Fragment } from 'react';
import { useHistory } from 'react-router-dom';
import { setLocalStorageItem } from '../../services/StorageService';
import { LOGIN_INITIATOR_URL } from '../../config/app-url';

export default function SsoLogin(props) {

    let history = useHistory();
    useEffect(() => {
        localStorage.clear();
        let queryString = props.location.search.split('&appid=');
        let appId = queryString[1] ? queryString[1] : '';
        let qsessionId = queryString[0].split('?sessionid=');
        let sessionId = qsessionId[1] ? qsessionId[1] : '';

        if (sessionId && appId) {
            let data = {
                sessionId: sessionId,
                appId: appId
            }
           ssoLogin(data);
        } else {
            window.location = LOGIN_INITIATOR_URL;
		}
    }, [history, props.location.search]);

    const ssoLogin = async (data) => {
        try {
            const resp = await props.ssoLoginAction(data);
            if (resp.status === 200 && resp.data.status === 200) {
                setLocalStorageItem('signInStatus', resp.data.status);
                setLocalStorageItem('userDetail', JSON.stringify(resp.data.entity));
                setLocalStorageItem('tokenId', JSON.stringify(resp.data.entity.tokenId));
                setLocalStorageItem('isAbleToDesign', false);
                
                //==== Gainsight identify ===========//
                    window.aptrinsic('identify',
                    {
                        'id': resp.data.entity.employeeCode,             
                        'email': resp.data.entity.emailId,
                        'signupDate': new Date(),
                        'firstName': resp.data.entity.firstName,
                        'lastName': resp.data.entity.lastName,
                    }); 
                //===================================//

                //==== Gainsight identify ===========//
                window.aptrinsic('identify',
                {
                    'id': resp.data.entity.employeeCode,             
                    'email': resp.data.entity.emailId,
                    'signupDate': new Date(),
                    'firstName': resp.data.entity.firstName,
                    'lastName': resp.data.entity.lastName,
                },
                {
                    //Account Fields
                    "id":"Compunnel",
                    "name":"Compunnel Technology India Pvt. Ltd.",
                    "Program": ""
                }); 
                //===================================//
                if (resp.data.entity.loggedInAs && resp.data.entity.loggedInAs === 'Admin') {
                    setLocalStorageItem('LoginAs', 'admin');
                    props.history.push('/organization');
                } else {
                    setLocalStorageItem('LoginAs', 'user');
                    props.history.push('/unlock-me');
                }
                window.location.reload();
            }else {
                window.location = LOGIN_INITIATOR_URL;
            }
        } catch (err) {
            window.location = LOGIN_INITIATOR_URL;
        }
    }

    return (
        <Fragment>
            The OKR platform has a new look now!  You will be redirected now to experience Unlock OKR!
        </Fragment>
    );
}