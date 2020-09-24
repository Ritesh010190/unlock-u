import resetPasswordReducer from '../../reducers/resetPassword';

describe('Reset Password Reducer', () => {
    it('should handle initial state', () => {
        expect(resetPasswordReducer(undefined, {})).toEqual({
            entity: {},
            entityList: [],
            resetPasswordStatus: '',
            pending: false,
            messageList: [],
            error: {},
        });
    });	
});

