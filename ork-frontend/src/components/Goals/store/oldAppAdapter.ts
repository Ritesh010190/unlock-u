/**
 * oldAppAdapter — ork-frontend wiring for GoalsStoreAdapter.
 *
 * The existing Redux container at
 *   src/containers/MyGoal/index.js
 * already does the full mapStateToProps + mapDispatchToProps connection.
 * That container IS the old-app adapter — it produces exactly the `props`
 * object that Goals/index.tsx expects, which matches GoalsStoreAdapter.
 *
 * This file documents the mapping so Phase 3 knows what to replicate in
 * oneGuruAdapter.ts.  It is NOT imported at runtime.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * STATE MAPPING  (mapStateToProps in containers/MyGoal/index.js)
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   GoalsStoreAdapter member         ork-frontend source
 *   ─────────────────────────────    ────────────────────────────────────────
 *   listOkrResult                    state.okrReducer.listOkrResult
 *   listOkrSuccess                   state.okrReducer.listOkrSuccess
 *   listOkrStatusResult              state.okrReducer.listOkrStatusResult
 *   okrMasterData                    state.okrReducer.okrMasterData
 *   alignmentFilterData              state.okrReducer.alignmentFilterData
 *   recentContributorData            state.okrReducer.recentContributorData
 *   recentContibutorSuccess          state.okrReducer.recentContibutorSuccess
 *   archiveList                      state.okrReducer.archiveList
 *   showRefreshOptionSnackBar        state.okrReducer.showRefreshOptionSnackBar
 *   teamCycleDetails                 state.okrReducer.teamCycleDetails
 *   okrType                          state.okrReducer.okrType
 *   listAlignOkrResult               state.okrReducer.listAlignOkrResult
 *   listAlignOkrSuccess              state.okrReducer.listAlignOkrSuccess
 *   dashboardProgressData            state.okrReducer.dashboardProgressData
 *   okrImportData                    state.okrReducer.okrImportData
 *   okrImportCategoryData            state.okrReducer.okrImportCategoryData
 *   myOkrImportData                  state.okrReducer.myOkrImportData
 *   peopleProgressFilters            state.okrReducer.peopleProgressFilters
 *   peopleSelectedOption             state.okrReducer.peopleSelectedOption
 *   userSelectedCycle                state.commonReducer.userSelectedCycle
 *   dashboardCurrentTab              state.commonReducer.dashboardCurrentTab
 *   appDrawerInfo                    state.commonReducer.appDrawerInfo
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * ACTION MAPPING  (mapDispatchToProps in containers/MyGoal/index.js)
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   GoalsStoreAdapter member         ork-frontend action creator (src/action/*)
 *   ─────────────────────────────    ────────────────────────────────────────
 *   navigate                         (path) => history.push(path)
 *                                    (history injected by withRouter HOC)
 *   updateRoute                      common.updateRoute
 *                                    (sets localStorage 'currentRoute' + Redux UPDATE_ROUTE)
 *                                    one-guru: no-op or map to equivalent store action
 *   addUpdateObjective               myGoal.addUpdateObjective
 *   getDashboardDetail               myGoal.getDashboardDetail
 *   getEmployeeViewGoals             myGoal.getEmployeeViewGoals
 *   getOkrMasterData                 myGoal.getOkrMasterData
 *   getOkrStatusList                 myGoal.getOkrStatusList
 *   getRecentContributordDetail      myGoal.getRecentContributordDetail
 *   getDashboardProgress             myGoal.getDashboardProgress
 *   getArchiveDetail                 myGoal.getArchiveDetail
 *   resetOkr                         myGoal.resetOkr
 *   addAlignmentFilter               myGoal.addAlignmentFilter
 *   updateCurrentCycleId             common.updateCurrentCycleId
 *   updateCalloutPanel               common.updateCalloutPanel
 *   isAnyDrawerOpened                common.isAnyDrawerOpened
 *   showRefreshSnackBar              common.showRefreshSnackBar
 *   deleteObjective                  myGoal.deleteObjective
 *   updateKrProgress                 myGoal.updateKrProgress
 *   updateKrProgressValue            myGoal.updateKrProgressValue
 *   getGoalsDetails                  myGoal.getGoalsDetails
 *   getKrDetail                      myGoal.getKrDetail
 *   updateGoalAttributes             myGoal.updateGoalAttributes
 *   updateKrAttributes               myGoal.updateKrAttributes
 *   updateGoalAndKrName              myGoal.updateGoalAndKrName
 *   deleteContributor                myGoal.deleteContributor
 *   becomeContributor                myGoal.becomeContributor
 *   acceptKr                         myGoal.acceptKr
 *   getKrContributors                myGoal.getKrContributors
 *   virtualAlignment                 myGoal.virtualAlignment
 *   getAlignObjective                myGoal.getAlignObjective
 *   alignMyGoals                     myGoal.alignMyGoals
 *   updateSequence                   myGoal.updateSequence
 *   getDeltaScore                    myGoal.getDeltaScore
 *   getOkrImport                     myGoal.getOkrImport
 *   postOkrImport                    myGoal.postOkrImport
 *   postMyOkrImport                  myGoal.postMyOkrImport
 *   getOkrImportCategory             myGoal.getOkrImportCategory
 *   getDrApiDetails                  myGoal.getDrApiDetails
 *   getTeamOkrList                   myGoal.getTeamOkrList
 *   getUserTeamsData                 myGoal.getUserTeamsData
 *   getPeopleViewGoals               myGoal.getPeopleViewGoals
 *   getPerfomanceAlert               perform.getPerfomanceAlert
 *   updateStatus                     myGoal.updateStatus
 *   downloadPdf                      myGoal.downloadPdf
 *   getCheckInData                   myGoal.getCheckInData
 *   getCheckInWeeklyDates            myGoal.getCheckInWeeklyDates
 *   updateCheckInData                myGoal.updateCheckInData
 *   getNoteById                      myGoal.getNoteById
 *   postProgressConversation         myGoal.postProgressConversation
 */

// This file is documentation-only.  No runtime exports.
export {};
