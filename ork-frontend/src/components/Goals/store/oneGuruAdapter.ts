/**
 * oneGuruAdapter — stub for Phase 3 (one-guru migration).
 *
 * Fill this hook using one-guru's RTK store + react-router-dom v6.
 * Each method maps to a createAsyncThunk in src/features/okr/slice/index.ts.
 *
 * Usage in one-guru (Phase 3):
 *   import { useOneGuruAdapter } from './store/oneGuruAdapter';
 *   // In the route component:
 *   const adapter = useOneGuruAdapter();
 *   return <Goals {...adapter} />;
 *
 * Implementation guide (see oldAppAdapter.ts for the full mapping table):
 *
 *   import { useAppDispatch, useAppSelector } from 'src/store/hooks';
 *   import { useNavigate } from 'react-router-dom';
 *   import {
 *     fetchOkrListing,      // replaces getDashboardDetail
 *     fetchOkrMasterData,   // replaces getOkrMasterData
 *     addUpdateObjective,   // replaces addUpdateObjective
 *     deleteObjective,      // replaces deleteObjective
 *     // ... ~28 more thunks (see Phase 3 plan section 3D)
 *   } from 'src/features/okr/slice';
 *   import {
 *     selectOkrList,
 *     selectOkrMasterData,
 *     // ...
 *   } from 'src/features/okr/slice';
 *
 * Phase 3 pre-requisites:
 *   1. All ~28 createAsyncThunk entries added to src/features/okr/slice/index.ts
 *   2. API functions added to src/features/okr/api/ using one-guru's axios client
 *   3. Route path constants in Goals/config/routes.ts updated to match AppRouter.tsx
 */

// eslint-disable-next-line @typescript-eslint/no-unused-vars
import type { GoalsStoreAdapter } from './GoalsStoreAdapter';

/**
 * Stub — replace body with real implementation in Phase 3.
 * Returns a partial adapter so TypeScript does not block the import.
 */
export function useOneGuruAdapter(): Partial<GoalsStoreAdapter> {
	throw new Error(
		'useOneGuruAdapter is not yet implemented. ' +
			'Complete Phase 3 RTK thunk wiring before using this adapter.'
	);
}
