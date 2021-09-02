export const HOME = '/unlock-me';
export const MY_GOAL = '/my-goal';
export const PEOPLE = '/people';
export const ALIGNMENT_MAP = '/goal-map';
export const ALIGNMENT_MAP_POC = '/goal-map-poc';
export const USER_VIEW = '/people-view';
export const ORGANIZATIONS = '/organization';
export const ROLES = 'roles';
export const USERS = 'users';
export const SECRET_LOGIN = '/secretlogin';
export const LOGIN_INITIATOR_URL = SECRET_LOGIN;
export const LOGOUT_INITIATOR_URL = '/logout';
// process.env.NODE_ENV === 'development' ? `${SECRET_LOGIN}` : 'https://passport.compunnel.com';
export const INSIGHT = '/insight';
export const ALIGNMENTMAPS = '/alignment-maps';
export const PEOPLEMAPS = '/people-maps';
export const PRIVACY_POLICY = '/privacy-policy';
export const TERMS_OF_USE = '/terms-of-use';
export const ADMIN_ROUTES = ['organization', 'roles', 'users', 'forbidden', 'internal-server-error'];
export const USER_ROUTES = [
	'unlock-me',
	'my-goal',
	'people',
	'people-view',
	'goal-map',
	'insight',
	'forbidden',
	'internal-server-error',
	'goal-map-poc',
	'privacy-policy',
	'terms-of-use',
	'type-script-poc',
	'alignment-maps',
	'people-maps',
];
