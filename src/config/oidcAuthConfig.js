import { OIDC } from 'oidc-client-ts';

export const oidcConfigData = () => {
	if (window.location.origin.indexOf('localhost') >= 0) {
		return {
			client_id: '7f7df9e5-c075-4883-9294-2d5000f29186',
			redirect_uri: `${window.location.origin}/secretlogin`,
			silent_redirect_uri: `${window.location.origin}/secretlogin`,
			scope: 'openid profile email',
			authority: 'https://login.microsoftonline.com/e648628f-f65c-40cc-8a28-c601daf26a89',
			post_logout_redirect_uri: `${window.location.origin}/logout`,
		};
	} else if (window.location.host.split('.')[0] === 'dev') {
		return {
			client_id: '7f7df9e5-c075-4883-9294-2d5000f29186',
			redirect_uri: `${window.location.origin}/secretlogin`,
			silent_redirect_uri: `${window.location.origin}/secretlogin`,
			scope: 'openid profile email',
			authority: 'https://login.microsoftonline.com/e648628f-f65c-40cc-8a28-c601daf26a89',
			post_logout_redirect_uri: `${window.location.origin}/logout`,
		};
	} else if (window.location.host.split('.')[0] === 'googletest') {
		return {
			client_id: '889960029042-1e7mkcv2d7qi94kpcibm8pqonns0svdp.apps.googleusercontent.com',
			redirect_uri: `${window.location.origin}/secretlogin`,
			silent_redirect_uri: `${window.location.origin}/secretlogin`,
			scope: 'openid profile email',
			authority: 'https://accounts.google.com', // https://accounts.google.com/o/oauth2/auth,
			client_secret: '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',
			post_logout_redirect_uri: `${window.location.origin}/logout`,
		};
	} else if (window.location.host.split('.')[0] === 'qa') {
		return {
			client_id: 'd707c99e-7372-4829-8155-525b61b9c5fb',
			redirect_uri: `${window.location.origin}/secretlogin`,
			silent_redirect_uri: `${window.location.origin}/secretlogin`,
			scope: 'openid profile email',
			authority: 'https://login.microsoftonline.com/e648628f-f65c-40cc-8a28-c601daf26a89',
			post_logout_redirect_uri: `${window.location.origin}/logout`,
		};
	} else if (window.location.host.split('.')[0] === 'uat') {
		return {
			client_id: '104c9960-69ce-4a95-b421-9c980135f62f',
			redirect_uri: `${window.location.origin}/secretlogin`,
			silent_redirect_uri: `${window.location.origin}/secretlogin`,
			scope: 'openid profile email',
			authority: 'https://login.microsoftonline.com/e648628f-f65c-40cc-8a28-c601daf26a89',
			post_logout_redirect_uri: `${window.location.origin}/logout`,
		};
	} else if (window.location.host.split('.')[0] === 'compunnel') {
		return {
			client_id: 'ca2caa9d-b491-4b46-ae6f-a2f55538537d',
			redirect_uri: `${window.location.origin}/secretlogin`,
			silent_redirect_uri: `${window.location.origin}/secretlogin`,
			scope: 'openid profile email',
			authority: 'https://login.microsoftonline.com/e648628f-f65c-40cc-8a28-c601daf26a89',
			post_logout_redirect_uri: `${window.location.origin}/logout`,
		};
	} else {
		return {
			client_id: 'ca2caa9d-b491-4b46-ae6f-a2f55538537d',
			redirect_uri: `${window.location.origin}/secretlogin`,
			silent_redirect_uri: `${window.location.origin}/secretlogin`,
			scope: 'openid profile email',
			authority: 'https://login.microsoftonline.com/e648628f-f65c-40cc-8a28-c601daf26a89',
			post_logout_redirect_uri: `${window.location.origin}/logout`,
		};
	}
};
