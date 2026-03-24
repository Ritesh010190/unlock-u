/**
 * GoalsStoreAdapter — the complete contract between the Goals module and its
 * host application's state / navigation layer.
 *
 * Goals/index.tsx (root) and every child component that spreads `{...props}`
 * receives all of these members.  Child-only members are grouped at the bottom.
 *
 * Phase 3 note: fill oneGuruAdapter.ts with RTK thunks + useNavigate() to
 * satisfy every member of this interface.
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyFn = (...args: any[]) => any;

export interface GoalsStoreAdapter {
	// -------------------------------------------------------------------------
	// Navigation (replaces react-router v4 history.push in 8 call sites)
	// -------------------------------------------------------------------------
	navigate: (path: string) => void;
	/** Syncs the current route into Redux state + localStorage (host-app concern).
	 *  old-app: common.updateRoute  |  one-guru: no-op or store action */
	updateRoute: (path: string) => void;

	// -------------------------------------------------------------------------
	// State — OKR data (state.okrReducer)
	// -------------------------------------------------------------------------
	listOkrResult: any;
	listOkrSuccess: string;              // 'success' | ''
	listOkrStatusResult: any;
	okrMasterData: any;
	alignmentFilterData: any[];
	recentContributorData: any[];
	recentContibutorSuccess: boolean;
	archiveList: any;
	showRefreshOptionSnackBar: boolean;
	teamCycleDetails: any;
	okrType: string;                     // 'goal' | 'team' | 'directReports' | ...

	// -------------------------------------------------------------------------
	// State — common (state.commonReducer)
	// -------------------------------------------------------------------------
	userSelectedCycle: any;
	dashboardCurrentTab: number;
	appDrawerInfo: any;

	// -------------------------------------------------------------------------
	// Behaviour flags (host-specific, passed as props from route container)
	// -------------------------------------------------------------------------
	isDashboard: boolean;
	location: any;                       // react-router location object

	// -------------------------------------------------------------------------
	// Actions — OKR root operations
	// -------------------------------------------------------------------------
	addUpdateObjective: (data: any, isAdd: boolean) => Promise<any>;
	getDashboardDetail: (data: string, isLoader: boolean) => void;
	getEmployeeViewGoals: (data: string) => void;
	getOkrMasterData: () => void;
	getOkrStatusList: (query: string) => void;
	getRecentContributordDetail: (data: string, flag: boolean) => void;
	getDashboardProgress: (data: string) => void;
	getArchiveDetail: (data: string) => void;
	resetOkr: () => void;
	addAlignmentFilter: (filter: any[]) => void;
	updateCurrentCycleId: (cycle: any) => void;
	updateCalloutPanel: (panel: string) => void;
	isAnyDrawerOpened: (drawerInfo: any) => void;
	showRefreshSnackBar: (show: boolean) => void;

	// -------------------------------------------------------------------------
	// Actions — child components (OkrListing, OkrCard, TeamsOkr, etc.)
	// These are passed down via {...props} spread; listed here for Phase 3.
	// -------------------------------------------------------------------------
	deleteObjective: AnyFn;
	updateKrProgress: AnyFn;
	updateKrProgressValue: AnyFn;
	getGoalsDetails: AnyFn;
	getKrDetail: AnyFn;
	updateGoalAttributes: AnyFn;
	updateKrAttributes: AnyFn;
	updateGoalAndKrName: AnyFn;
	deleteContributor: AnyFn;
	becomeContributor: AnyFn;
	acceptKr: AnyFn;
	getKrContributors: AnyFn;
	virtualAlignment: AnyFn;
	getAlignObjective: AnyFn;
	alignMyGoals: AnyFn;
	updateSequence: AnyFn;
	getDeltaScore: AnyFn;
	getOkrImport: AnyFn;
	postOkrImport: AnyFn;
	postMyOkrImport: AnyFn;
	getOkrImportCategory: AnyFn;
	getDrApiDetails: AnyFn;
	getTeamOkrList: AnyFn;
	getUserTeamsData: AnyFn;
	getPeopleViewGoals: AnyFn;
	getPerfomanceAlert: AnyFn;
	updateStatus: AnyFn;
	downloadPdf: AnyFn;
	getCheckInData: AnyFn;
	getCheckInWeeklyDates: AnyFn;
	updateCheckInData: AnyFn;
	getNoteById: AnyFn;
	postProgressConversation: AnyFn;

	// -------------------------------------------------------------------------
	// State — child components
	// -------------------------------------------------------------------------
	listAlignOkrResult: any;
	listAlignOkrSuccess: string;
	dashboardProgressData: any;
	okrImportData: any;
	okrImportCategoryData: any;
	myOkrImportData: any;
	peopleProgressFilters: any;
	peopleSelectedOption: any;

	// Catch-all for remaining props not yet enumerated above.
	// Remove gradually as Phase 3 proceeds and each prop is explicitly typed.
	[key: string]: any;
}
