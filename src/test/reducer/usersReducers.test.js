import usersReducer from '../../reducers/users';

describe('Users Reducerr', () => {
    it('should handle initial state', () => {
        expect(usersReducer(undefined, {})).toEqual({
            listUserPending: false,
            listUsersSuccess: false,
            listUsersResult: [],
            listUsersError: '',
            addUsersSuccess: false,
            addUsersPending: false,
            addUsersError: {},
            addUsersStatus: '',
            editUsersError: {},
            editUsersPending: false,
            editUsersSuccess: false,
            editUsersStatus: '',
        });
    });	
});

