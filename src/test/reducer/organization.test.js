import organizationReducer from '../../reducers/organization';
import * as actionTypes from '../../action/actionTypes';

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
			callApi: false,
			allUsers: [],
			fetchAllUsersSuccess: false,
			fetchAllOrganisationsStatus: false,
			organisations: [],
			cycleMasterData: [],
			parentOrganisation: {},
		});
	});

	it('should handle FETCH_ORG_PENDING', () => {
		expect(
			organizationReducer(
				{
					listOrgPending: false,
					listOrgSuccess: false,
				},
				{
					type: actionTypes.FETCH_ORG_PENDING,
				}
			)
		).toEqual({
			listOrgPending: true,
			listOrgSuccess: false,
		});
	});

	it('should handle FETCH_ORG_SUCCESS', () => {
		expect(
			organizationReducer(
				{
					listOrgPending: false,
					listOrgSuccess: false,
					listOrgResult: {},
				},
				{
					type: actionTypes.FETCH_ORG_SUCCESS,
					payload: { key: 'value' },
				}
			)
		).toEqual({
			listOrgPending: false,
			listOrgSuccess: true,
			listOrgResult: { key: 'value' },
		});
	});

	it('should handle FETCH_ORG_FAILED', () => {
		expect(
			organizationReducer(
				{
					listOrgPending: false,
					listOrgSuccess: false,
					listOrgError: {},
				},
				{
					type: actionTypes.FETCH_ORG_FAILED,
					error: { Error: '400' },
				}
			)
		).toEqual({
			listOrgPending: false,
			listOrgSuccess: false,
			listOrgError: { Error: '400' },
		});
	});

	it('should handle ADD_ORG_PENDING', () => {
		expect(
			organizationReducer(
				{
					addOrgError: false,
					addOrgPending: false,
					addOrgSuccess: false,
					addUpdateOrgStatus: '',
				},
				{
					type: actionTypes.ADD_ORG_PENDING,
				}
			)
		).toEqual({
			addOrgError: false,
			addOrgPending: true,
			addOrgSuccess: false,
			addUpdateOrgStatus: 'pending',
		});
	});

	it('should handle ADD_ORG_SUCCESS', () => {
		expect(
			organizationReducer(
				{
					addOrgError: false,
					addOrgPending: false,
					addOrgSuccess: false,
					addUpdateOrgStatus: '',
				},
				{
					type: actionTypes.ADD_ORG_SUCCESS,
				}
			)
		).toEqual({
			addOrgError: false,
			addOrgPending: false,
			addOrgSuccess: true,
			addUpdateOrgStatus: 'success',
		});
	});

	it('should handle ADD_ORG_FAILED', () => {
		expect(
			organizationReducer(
				{
					addOrgError: false,
					addOrgPending: false,
					addOrgSuccess: false,
					addUpdateOrgStatus: '',
				},
				{
					type: actionTypes.ADD_ORG_FAILED,
				}
			)
		).toEqual({
			addOrgError: true,
			addOrgPending: false,
			addOrgSuccess: false,
			addUpdateOrgStatus: 'error',
		});
	});

	it('should handle CALL_API', () => {
		expect(
			organizationReducer(
				{
					callApi: {},
				},
				{
					type: actionTypes.CALL_API,
					payload: { key: 'value' },
				}
			)
		).toEqual({
			callApi: { key: 'value' },
		});
	});
});
