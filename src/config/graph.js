import { graphConfig } from './azureAuthConfig';

/**
 * Attaches a given access token to a MS Graph API call. Returns information about the user
 * @param accessToken
 */
export async function callMsGraph(accessToken) {
	const headers = new Headers();
	const bearer = `Bearer ${accessToken}`;

	headers.append('Authorization', bearer);

	const options = {
		method: 'GET',
		headers: headers,
	};

	return fetch(graphConfig.graphMeEndpoint, options)
		.then((response) => response.json())
		.catch((error) => console.log(error));
}

export async function callMsGraphPostAPI(accessToken) {
    debugger
    const headers = new Headers();
    const bearer = `Bearer ${accessToken}`;

    headers.append("Authorization", bearer);
    headers.append("Content-Type", 'application/json');

    var body = {
        currentPassword:'Happy@100',
        newPassword: 'Puja@123'       
    };
    const options = {
        method: "POST",
        headers: headers,
        body: JSON.stringify(body)
    };

    return fetch("https://graph.microsoft.com/beta/me/changePassword", options)
        .then(response =>           
            response.json())
        .catch(error => 
            console.log(error));
}
