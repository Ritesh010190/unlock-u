export const HOME = '/unlock-me';
export const MY_GOAL = '/my-goal';
export const PEOPLE = '/people';
export const ALIGNMENT_MAP = '/goal-map';
export const USER_VIEW = 'people-view';
export const ORGANIZATIONS = '/organization';
export const ROLES = 'roles';
export const USERS = 'users';
export const SECRET_LOGIN = '/secretlogin';
export const LOGIN_INITIATOR_URL =
	process.env.NODE_ENV === 'development' ? `${SECRET_LOGIN}` : 'https://passport.compunnel.com';
export const INSIGHT = '/insight';
export const ADMIN_ROUTES = ['organization', 'roles', 'users', 'forbidden'];
export const USER_ROUTES = ['unlock-me', 'my-goal', 'people', 'people-view', 'goal-map', 'insight', 'forbidden'];
