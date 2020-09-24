import organizationReducer from '../../reducers/organization';

describe('Organization Reducer', () => {
    it('should handle initial state', () => {
        expect(organizationReducer(undefined, {})).toEqual({
            listOrgPending: false,
            listOrgSuccess: false,
            listOrgResult: [],
            listOrgError: '',
            addOrgSuccess: false,
            addOrgPending: false,
            addOrgError: false,
            addUpdateOrgStatus: '',
        });
    });	
});

