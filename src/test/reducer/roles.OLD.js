import rolesReducer from '../../reducers/roles';
import * as actionTypes from '../../action/actionTypes';
import expect from 'expect';

describe('Roles Reducer', () => {
	it('should handle initial state', () => {
		expect(rolesReducer(undefined, {})).toEqual({
			listRolesPending: false,
			listRolesSuccess: false,
			listRolesResult: [],
			listRolesError: '',
			addRolesSuccess: false,
			addRolesPending: false,
			addRolesError: {},
			addRolesStatus: '',
			editRolesSuccess: false,
			editRolesPending: false,
			editRolesError: {},
			editRolesStatus: '',
			assignRolesSuccess: false,
			assignRolesPending: false,
			assignRolesError: {},
			assignRolesStatus: '',
			permissions: [],
			getPermissionStatus: '',
			getPermissionResult: [],
			currentRole: {},
			currentRoleStatus: '',
			updateRoleNameError: {},
			updateRoleNamePending: false,
			updateRoleNameSuccess: false,
			updateRoleNameFailed: false,
			roleNameData: {},
			updateRoleResponse: {},
			updateRoleStatus: '',
			rolesDataPending: false,
			rolesDataSuccess: false,
			rolesDataResult: [],
			rolesDataError: '',
			userPermissions: [],
			getUserPermissionsStatus: [],
		});
	});

	// it('should handle FETCH_ROLES_PENDING', () => {
	// 	expect(
	// 		rolesReducer(
	// 			{
	// 				listRolesPending: false,
	// 				listRolesSuccess: false,
	// 			},
	// 			{
	// 				type: actionTypes.FETCH_ROLES_PENDING,
	// 			}
	// 		)
	// 	).toEqual({
	// 		listRolesPending: true,
	// 		listRolesSuccess: false,
	// 	});
	// });

	// it('should handle FETCH_ROLES_SUCCESS', () => {
	// 	expect(
	// 		rolesReducer(
	// 			{
	// 				listRolesPending: false,
	// 				listRolesSuccess: false,
	// 				listRolesResult: [],
	// 			},
	// 			{
	// 				type: actionTypes.FETCH_ROLES_SUCCESS,
	// 				payload: {
	// 					entityList: [{ key: 'value' }],
	// 				},
	// 			}
	// 		)
	// 	).toEqual({
	// 		listRolesPending: false,
	// 		listRolesSuccess: true,
	// 		listRolesResult: [{ key: 'value' }],
	// 	});
	// });

	// it('should handle FETCH_ROLES_FAILED', () => {
	// 	expect(
	// 		rolesReducer(
	// 			{
	// 				listRolesPending: false,
	// 				listRolesSuccess: false,
	// 				listRolesError: {},
	// 			},
	// 			{
	// 				type: actionTypes.FETCH_ROLES_FAILED,
	// 				error: { Error: '400' },
	// 			}
	// 		)
	// 	).toEqual({
	// 		listRolesPending: false,
	// 		listRolesSuccess: false,
	// 		listRolesError: { Error: '400' },
	// 	});
	// });

	// it('should handle ADD_ROLES_PENDING', () => {
	// 	expect(
	// 		rolesReducer(
	// 			{
	// 				addRolesError: {},
	// 				addRolesPending: false,
	// 				addRolesSuccess: false,
	// 				addRolesStatus: '',
	// 			},
	// 			{
	// 				type: actionTypes.ADD_ROLES_PENDING,
	// 			}
	// 		)
	// 	).toEqual({
	// 		addRolesError: {},
	// 		addRolesPending: true,
	// 		addRolesSuccess: false,
	// 		addRolesStatus: 'pending',
	// 	});
	// });

	// it('should handle ADD_ROLES_SUCCESS', () => {
	// 	expect(
	// 		rolesReducer(
	// 			{
	// 				addRolesError: {},
	// 				addRolesPending: false,
	// 				addRolesSuccess: false,
	// 				addRolesStatus: '',
	// 			},
	// 			{
	// 				type: actionTypes.ADD_ROLES_SUCCESS,
	// 			}
	// 		)
	// 	).toEqual({
	// 		addRolesError: {},
	// 		addRolesPending: false,
	// 		addRolesSuccess: true,
	// 		addRolesStatus: 'success',
	// 	});
	// });

	// it('should handle ADD_ROLES_FAILED', () => {
	// 	expect(
	// 		rolesReducer(
	// 			{
	// 				addRolesError: {},
	// 				addRolesPending: false,
	// 				addRolesSuccess: false,
	// 				addRolesStatus: '',
	// 			},
	// 			{
	// 				type: actionTypes.ADD_ROLES_FAILED,
	// 				error: { messageList: [{ Error: '400' }] },
	// 			}
	// 		)
	// 	).toEqual({
	// 		addRolesError: [{ Error: '400' }],
	// 		addRolesPending: false,
	// 		addRolesSuccess: false,
	// 		addRolesStatus: 'error',
	// 	});
	// });

	// it('should handle EDIT_ROLES_PENDING', () => {
	// 	expect(
	// 		rolesReducer(
	// 			{
	// 				editRolesError: {},
	// 				editRolesPending: false,
	// 				editRolesSuccess: false,
	// 				editRolesStatus: '',
	// 			},
	// 			{
	// 				type: actionTypes.EDIT_ROLES_PENDING,
	// 			}
	// 		)
	// 	).toEqual({
	// 		editRolesError: {},
	// 		editRolesPending: true,
	// 		editRolesSuccess: false,
	// 		editRolesStatus: 'pending',
	// 	});
	// });

	// it('should handle EDIT_ROLES_SUCCESS', () => {
	// 	expect(
	// 		rolesReducer(
	// 			{
	// 				editRolesError: {},
	// 				editRolesPending: false,
	// 				editRolesSuccess: false,
	// 				editRolesStatus: '',
	// 			},
	// 			{
	// 				type: actionTypes.EDIT_ROLES_SUCCESS,
	// 			}
	// 		)
	// 	).toEqual({
	// 		editRolesError: {},
	// 		editRolesPending: false,
	// 		editRolesSuccess: true,
	// 		editRolesStatus: 'success',
	// 	});
	// });

	// it('should handle EDIT_ROLES_FAILED', () => {
	// 	expect(
	// 		rolesReducer(
	// 			{
	// 				editRolesError: {},
	// 				editRolesPending: false,
	// 				editRolesSuccess: false,
	// 				editRolesStatus: '',
	// 			},
	// 			{
	// 				type: actionTypes.EDIT_ROLES_FAILED,
	// 				error: { messageList: [{ Error: '400' }] },
	// 			}
	// 		)
	// 	).toEqual({
	// 		editRolesError: [{ Error: '400' }],
	// 		editRolesPending: false,
	// 		editRolesSuccess: false,
	// 		editRolesStatus: 'error',
	// 	});
	// });

	// it('should handle ASSIGN_ROLES_PENDING', () => {
	// 	expect(
	// 		rolesReducer(
	// 			{
	// 				assignRolesError: {},
	// 				assignRolesPending: false,
	// 				assignRolesSuccess: false,
	// 				assignRolesStatus: '',
	// 			},
	// 			{
	// 				type: actionTypes.ASSIGN_ROLES_PENDING,
	// 			}
	// 		)
	// 	).toEqual({
	// 		assignRolesError: {},
	// 		assignRolesPending: true,
	// 		assignRolesSuccess: false,
	// 		assignRolesStatus: 'pending',
	// 	});
	// });

	// it('should handle ASSIGN_ROLES_SUCCESS', () => {
	// 	expect(
	// 		rolesReducer(
	// 			{
	// 				assignRolesError: {},
	// 				assignRolesPending: false,
	// 				assignRolesSuccess: false,
	// 				assignRolesStatus: '',
	// 			},
	// 			{
	// 				type: actionTypes.ASSIGN_ROLES_SUCCESS,
	// 			}
	// 		)
	// 	).toEqual({
	// 		assignRolesError: {},
	// 		assignRolesPending: false,
	// 		assignRolesSuccess: true,
	// 		assignRolesStatus: 'success',
	// 	});
	// });

	// it('should handle ASSIGN_ROLES_FAILED', () => {
	// 	expect(
	// 		rolesReducer(
	// 			{
	// 				assignRolesError: {},
	// 				assignRolesPending: false,
	// 				assignRolesSuccess: false,
	// 				assignRolesStatus: '',
	// 			},
	// 			{
	// 				type: actionTypes.ASSIGN_ROLES_FAILED,
	// 				error: { messageList: { Error: '400' } },
	// 			}
	// 		)
	// 	).toEqual({
	// 		assignRolesError: { Error: '400' },
	// 		assignRolesPending: false,
	// 		assignRolesSuccess: false,
	// 		assignRolesStatus: 'error',
	// 	});
	// });

	// it('should handle UPDATE_STATUS', () => {
	// 	expect(
	// 		rolesReducer(
	// 			{
	// 				assignRolesError: {},
	// 				assignRolesPending: false,
	// 				assignRolesSuccess: false,
	// 				assignRolesStatus: '',
	// 			},
	// 			{
	// 				type: actionTypes.UPDATE_STATUS,
	// 			}
	// 		)
	// 	).toEqual({
	// 		listRolesPending: false,
	// 		listRolesSuccess: false,
	// 		listRolesResult: [],
	// 		listRolesError: '',
	// 		addRolesSuccess: false,
	// 		addRolesPending: false,
	// 		addRolesError: [],
	// 		addRolesStatus: '',
	// 		editRolesSuccess: false,
	// 		editRolesPending: false,
	// 		editRolesError: {},
	// 		editRolesStatus: '',
	// 		assignRolesSuccess: false,
	// 		assignRolesPending: false,
	// 		assignRolesError: {},
	// 		assignRolesStatus: '',
	// 	});
	// });
});
