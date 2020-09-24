import forgotPasswordReducer from '../../reducers/forgotPassword';

describe('Forgot Password reducer', () => {
    it('should handle initial state', () => {
        expect(forgotPasswordReducer(undefined, {})).toEqual({
            entity: {},
            entityList: [],
            forgotPasswordStatus: '',
            pending: false,
            messageList: [],
            error: {},
        });
    });	
});

