import rolesReducer from '../../reducers/roles';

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
        });
    });	
});

