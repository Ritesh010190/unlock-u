# Recognize Module - Product Requirements Document (PRD)

**Module Path:** `src/components/Recognize/`
**Last Updated:** 2026-02-24
**Status:** Current Implementation Review
**Purpose:** Migration reference for reimplementing the Recognize module in a new application with updated UI

---

## Table of Contents

1. [Feature Overview](#1-feature-overview)
2. [Component Architecture](#2-component-architecture)
3. [Functional Behavior](#3-functional-behavior)
4. [UI States](#4-ui-states)
5. [Data Flow Architecture](#5-data-flow-architecture)
6. [API Integrations](#6-api-integrations)
7. [State Management (Redux)](#7-state-management-redux)
8. [Validation Rules](#8-validation-rules)
9. [Error Handling Scenarios](#9-error-handling-scenarios)
10. [Dependencies](#10-dependencies)
11. [Routing & Navigation](#11-routing--navigation)
12. [Constants & Enums](#12-constants--enums)
13. [Functional Flow Checklist](#13-functional-flow-checklist)

---

## 1. Feature Overview

The **Recognize** module is a social recognition/praise wall that enables employees to publicly recognize peers and teams with optional badge attachments. It functions as a full-featured social feed with posts, comments, replies, likes, a badge-based "Wall of Fame," and a team leaderboard.

### Core Capabilities

| Capability | Description |
|-----------|-------------|
| **Recognition Posts** | Create, edit, delete rich-text recognition posts directed at employees/teams |
| **Badge System** | Attach configurable badge categories to recognition posts |
| **Social Interactions** | Like/unlike posts, comments, and replies with animated feedback |
| **Threaded Comments** | Two-level comment system (comments + replies) on recognition posts |
| **Wall of Fame** | Visual badge gallery showing badges received, grouped by peer vs. team |
| **Team Leaderboard** | Statistics table showing recognition metrics per team or per member |
| **Search & Filter** | Filter recognition feed by employee, team, or "My Posts" toggle |
| **Notification Deep-Link** | Highlight specific posts/comments/replies from notification links |
| **Real-time Refresh** | SignalR-driven auto-refresh when new recognitions are created by others |

### Page Title

Displayed as translation key `praiseWallLevel` (localized "Praise Wall" title).

---

## 2. Component Architecture

### 2.1 Component Hierarchy

```
Recognize (index.tsx) ─── Main page container
├── Header ─── App-level header component
├── TeamEmployeeSearch ─── Global search filter (single-select, employee/team)
├── [Selected User Info Panel] ─── Conditional: shows when filtering by user/team
│   ├── Back Button ─── Returns to all-posts view
│   ├── Team Detail Card ─── Avatar, team name, member count, leader name
│   └── User Detail Card ─── Avatar, full name
├── CreatePost (RecognizePost/createPost.tsx) ─── Post creation form
│   ├── Logged-in User Avatar
│   ├── EmployeeSearch ─── Multi-select receiver picker
│   ├── RecognizePostBadges ─── Badge selection dropdown
│   ├── CkEditor ─── Rich text editor with image upload + tagging
│   └── Action Buttons ─── Cancel / Post
├── RecognizeList (RecognizeListing/recognizeList.tsx) ─── Feed of posts
│   ├── My Posts Toggle ─── Switch to filter own posts only
│   ├── [Back to All Posts] ─── Conditional: shown during notification deep-link
│   ├── RecognizePostItem[] ─── Iterated post cards
│   │   ├── Receiver Avatar(s)
│   │   ├── Receiver Names + "Others" Popper ─── Shows overflow receivers
│   │   ├── Sender Info + Timestamp + (edited) label
│   │   ├── Kebab Menu (Edit/Delete) ─── Owner-only
│   │   ├── Badge Icon ─── If badge attached
│   │   ├── Post Content (HTML) ─── dangerouslySetInnerHTML
│   │   ├── Like Button ─── With animation
│   │   ├── Comment Button ─── Toggle comments section
│   │   ├── Like Count + Like List Popper ─── Hover to see who liked
│   │   ├── Comment Count
│   │   ├── "Be the first to react" ─── When 0 likes & 0 comments
│   │   └── CreateComment (Collapse) ─── Expandable comments section
│   │       ├── CreateCommentForm ─── Comment editor
│   │       ├── CommentItem[] ─── Iterated comments
│   │       │   ├── User Avatar
│   │       │   ├── Comment Content (HTML)
│   │       │   ├── Kebab Menu (Edit/Delete) ─── Owner-only
│   │       │   ├── Like/Liked Button
│   │       │   ├── Reply Button
│   │       │   ├── Like Count + Like List Popper
│   │       │   ├── Reply Count
│   │       │   ├── Reply Preview (1 reply: "UserName Replied")
│   │       │   └── ReplyList ─── Expandable replies
│   │       │       ├── ReplyItem[] ─── Iterated replies
│   │       │       │   ├── User Avatar
│   │       │       │   ├── Reply Content (HTML)
│   │       │       │   ├── Kebab Menu (Edit/Delete) ─── Owner-only
│   │       │       │   ├── Like/Liked Button
│   │       │       │   ├── Reply Button (re-reply)
│   │       │       │   └── Like Count + Like List Popper
│   │       │       ├── CreateReply ─── Reply editor with @mention prefill
│   │       │       ├── View More Replies
│   │       │       └── Hide Replies
│   │       └── View More Comments
│   └── Load More Button ─── Pagination trigger
├── FameBadgesWall (WallOfFame/WallOfFameBadges.tsx) ─── Right sidebar
│   ├── Title ─── "My Wall of Fame" / "{Name}'s Wall of Fame" / "{Team} Wall of Fame"
│   ├── Only Team Badges Toggle ─── Switch peer vs. team badge view
│   ├── Badge Grid ─── Badge icons with count badges
│   │   ├── "New Badge" animated indicator
│   │   └── Badge Hover Popper ─── Shows who gave the badge (name, email, team, count)
│   └── Empty State ─── Skeleton badge placeholders with "No badges received"
└── TeamLeaderBoard (TeamLeaderBoard/TeamLeaderBoard.tsx) ─── Right sidebar
    ├── Title ─── "Team Leaderboard"
    ├── Member-wise View Toggle ─── Switch between team/member views
    ├── Team-wise View (default)
    │   └── Table: Team Name | Recog. Received | Badges Received
    └── Member-wise View
        ├── Team Selector Dropdown
        └── Table: Name | Recog. Received | Recog. Given | Badges Received
```

### 2.2 File-to-Component Map

| File | Component | Purpose |
|------|-----------|---------|
| `index.tsx` | `Recognize` | Page controller, state management, layout |
| `RecognizePost/createPost.tsx` | `CreatePost` | Recognition post creation and editing form |
| `RecognizePost/EmployeeSearch.tsx` | `EmployeeSearch` | Multi-select employee/team receiver picker |
| `RecognizeListing/recognizeList.tsx` | `RecognizeList` | Recognition post feed with pagination |
| `RecognizeListing/CreateComment.tsx` | `CreateComment` | Comment listing and management per post |
| `RecognizeListing/CreateCommentForm.tsx` | `CreateCommentForm` | Comment text editor form |
| `ReplyListing/ReplyList.tsx` | `ReplyList` | Reply listing and management per comment |
| `ReplyListing/CreateReply.tsx` | `CreateReply` | Reply text editor form with @mention |
| `RecognizePostBadges/RecognizePostBadges.tsx` | `RecognizePostBadges` | Badge selection dropdown for post creation |
| `WallOfFame/WallOfFameBadges.tsx` | `FameBadgesWall` | Wall of Fame badge gallery |
| `TeamLeaderBoard/TeamLeaderBoard.tsx` | `TeamLeaderBoard` | Team recognition statistics table |
| `TeamEmployeeSearch.tsx` | `TeamEmployeeSearch` | Header-level single-select search filter |

---

## 3. Functional Behavior

### 3.1 Recognition Post Creation (`CreatePost`)

| Behavior | Detail |
|----------|--------|
| **Receiver Selection** | Multi-select dropdown; searches employees + teams via `recognitionSearch` API (min 3 chars); logged-in user is excluded from results |
| **Receiver Types** | Individual employees (`searchType=1`) and teams (`searchType=2`) |
| **Badge Selection** | Optional; opens a Popper dropdown with all available badges from Redux `recognizeBadges` store; can clear selection with cancel (X) button |
| **Rich Text Editor** | CkEditor instance with tagging (`@mention`), image upload, and emoticon support |
| **Image Upload** | Upload case = `CONVERSATION`, upload type = `2` (for posts); images tracked in local `imageList` state; only images still referenced in HTML content are included in save payload |
| **Tag Extraction** | On save, parses HTML for `.tagged-name` elements, extracts `rel` attribute for employee IDs; `_teamId` suffix indicates team tag |
| **Expand/Collapse** | Editor area is hidden by default; expands when user selects a receiver, types text, or selects a badge; collapsed view shows only the receiver search input |
| **Pre-filled Receiver** | When a user/team is selected via the global search filter, the receiver field is pre-filled and the editor is auto-expanded |
| **Edit Mode** | When editing an existing post, all fields are pre-populated (receivers, badge, message); `IsContentChange` flag is set if message or badge changed |
| **Save Behavior** | On success: resets form, re-fetches post list (page 1), collapses editor (unless pre-filled user); On failure: shows blocked words modal OR error snackbar |
| **Cancel Behavior** | If form has been edited (`isFormEdited`), shows "unsaved changes" confirmation dialog; otherwise resets immediately |

### 3.2 Recognition Post Display (`RecognizeList`)

| Behavior | Detail |
|----------|--------|
| **Post Card Layout** | Receiver avatar(s) → receiver names → sender info + timestamp → badge icon → rich-text content → action buttons |
| **Multiple Receivers** | Shows first 2 names inline; if >2, shows "+N others" with hover Popper listing remaining receivers with avatar chips |
| **Receiver Avatar** | Single receiver: individual avatar; Multiple receivers: generic team icon (`teamFilledIcon`) |
| **Timestamp** | Shows `updatedOn` if available, otherwise `createdOn`; formatted via `getTime()` utility |
| **Edited Indicator** | Shows `(edited)` label if `isEdited === true` |
| **Owner Actions** | Kebab menu with Edit/Delete appears only if `senderEmployeeId === loggedInUser.employeeId` |
| **Edit Flow** | Replaces the post card with `CreatePost` component in edit mode; on save, replaces back to display card |
| **Delete Flow** | Opens `AlertDialog` with "deletePost" confirmation; on confirm, calls `deleteRecognizePost` API then re-fetches list |
| **Like/Unlike** | Toggles `isLiked` flag; optimistic UI update (increments/decrements `totalLikeCount` locally); like animation plays on like action; module ID = `2` for post likes |
| **Like List Popper** | On hover over like count (when > 0), fetches and displays list of likers with avatar, name (truncated at 30 chars), email (truncated at 28 chars) |
| **Comment Toggle** | Clicking "Comment" button or comment count expands/collapses the comment section via `Collapse` component |
| **"Be the first to react"** | Shown when `totalLikeCount === 0 && totalCommentCount === 0` and comments section is not expanded |
| **My Posts Toggle** | Switch component that re-fetches list with `isMyPost=true`; hidden when filtering by a specific user or during notification deep-link |
| **Load More** | Shown when `totalPages > 1 && totalPages !== currentPageIndex`; increments page index and appends new posts to existing list |
| **Post Rendering** | Uses `dangerouslySetInnerHTML` to render rich-text message content |

### 3.3 Comment System (`CreateComment` + `CreateCommentForm`)

| Behavior | Detail |
|----------|--------|
| **Comment Form** | Initially shows as a placeholder TextField ("Write a comment..."); clicking it expands to CkEditor |
| **Comment Editor** | CkEditor with tagging, image upload (`uploadType=3`), emoticons; module ID = `1` for comments |
| **Save Comment** | Creates/updates comment via `saveCommentsPost` API; on success, re-fetches comment list maintaining current page depth; updates parent post's comment count optimistically |
| **Edit Comment** | Replaces display card with `CreateCommentForm` in edit mode (pre-populated); only for comment owner |
| **Delete Comment** | Confirmation dialog → `deleteCommentsPost` API → re-fetches comments → decrements parent post comment count |
| **Like Comment** | Module ID = `3` for comment likes; optimistic UI update for `isLiked` and `totalLikes` |
| **Reply Button** | Opens ReplyList for the comment; auto-prefills @mention of the comment author (unless same as logged-in user) |
| **Comment Pagination** | "View More Comments" button when `totalPages > currentPage`; appends next page to existing list |
| **Comment Highlight** | Via localStorage `recognitionCommentHighlight`; scrolls to and highlights specific comment for 7 seconds |
| **Unsaved Changes** | Cancel shows confirmation dialog if form has been edited |
| **Blocked Words** | If API returns `BlockedWords` in response, shows alert dialog with the blocked words |

### 3.4 Reply System (`ReplyList` + `CreateReply`)

| Behavior | Detail |
|----------|--------|
| **Reply Display** | Similar to comments but nested under parent comment; module ID = `2` for replies |
| **Reply Preview** | When 1 reply: shows "{UserName} Replied" with avatar; when >1: shows "{N} Replies" as clickable button |
| **Reply Editor** | CkEditor with same capabilities as comment editor; auto-prefills @mention of the user being replied to |
| **@Mention Prefill** | When replying, auto-inserts `@FirstNameLastName` mention HTML for the target user; skipped if replying to self |
| **Save Reply** | `saveCommentsPost` with `moduleId=2`; on success, re-fetches all replies (pageSize=9999 for new replies, scrolls to end) |
| **Edit Reply** | Replaces display card with `CreateReply` in edit mode; owner-only |
| **Delete Reply** | Confirmation dialog → API → re-fetches replies with current page depth |
| **Like Reply** | Module ID = `4` for reply likes; optimistic UI update |
| **Reply Pagination** | Page size = `5`; "View More Replies" button appends next page |
| **Hide Replies** | "Hide Replies" button collapses the entire reply section and scrolls back to parent comment |
| **Reply Highlight** | Via localStorage `recognitionCommentHighlight.replyDetailsId`; scrolls to and highlights specific reply for 7 seconds |
| **Cancel Reply** | Shows unsaved changes dialog if form edited; hides reply box on cancel |

### 3.5 Badge Selection (`RecognizePostBadges`)

| Behavior | Detail |
|----------|--------|
| **Badge Dropdown** | Popper with grid of all available badges; sourced from Redux `recognizeBadges` store |
| **Badge Display** | Each badge shows: icon image + name; active badge is highlighted |
| **Selection** | Click selects badge, closes dropdown; selected badge shown as button with icon and name |
| **Clear Selection** | Cancel (X) button clears badge, resets to skeleton placeholder |
| **Toggle Dropdown** | "More Badges" down-arrow button opens/closes the dropdown |
| **Helper Text** | Shows `badgeMsgText` translation key below badge selector |
| **Unselected State** | Shows skeleton circular placeholder + skeleton text bar |

### 3.6 Wall of Fame (`FameBadgesWall`)

| Behavior | Detail |
|----------|--------|
| **Data Fetch** | Calls `getFameOfWallBadges` API on mount and when `selectedUser` changes |
| **Badge Grouping** | API returns two groups: "Badges given by Peers" and "Only Team Badges" |
| **Toggle** | "Only Team Badges" switch toggles between peer-given badges and team-only badges |
| **Toggle Hidden** | When viewing a team (not individual), the toggle switch is hidden |
| **Badge Card** | Shows badge icon with count Badge overlay, badge name, and "New Badge" animated indicator if `isNewBadge === true` |
| **Hover Popper** | On badge hover, shows list of givers: avatar, name (truncated 30 chars), email (truncated 30 chars), team avatar with tooltip, individual give count |
| **Dynamic Title** | "My Wall of Fame" (self) / "{firstName}'s Wall of Fame" (other user) / "{teamName} Wall of Fame" (team) |
| **Empty State** | Shows "No badges received" message with two skeleton badge placeholders |

### 3.7 Team Leaderboard (`TeamLeaderBoard`)

| Behavior | Detail |
|----------|--------|
| **Data Fetch** | On mount: fetches teams for the user via `getTeamsByEmployeeList` → auto-selects first team → fetches team stats via `getAllTeamData` |
| **Team-wise View (Default)** | Table columns: Team Name (avatar + name + member count) | Recognitions Received | Badges Received |
| **Member-wise View** | Table columns: Name (avatar + name + email) | Recog. Received | Recog. Given | Badges Received |
| **Toggle** | "Member-wise View" switch changes between the two views; hidden when filtering by a team |
| **Team Dropdown** | In member-wise view, dropdown to select which team's members to display; fetches new data on selection |
| **Name Truncation** | Names > 15 chars truncated with tooltip; emails > 20 chars truncated with tooltip |
| **Empty Member State** | Shows "No member found" with animated SVG illustration |

### 3.8 Search & Filtering

| Behavior | Detail |
|----------|--------|
| **Header Search** (`TeamEmployeeSearch`) | Single-select dropdown; searches employees and teams together via `recognitionSearchWithTeam` API; min 3 characters; excludes logged-in user |
| **User Filter Applied** | Sets `selectedUser` and `searchedType` in parent; re-fetches posts filtered by the selected employee/team ID |
| **User Info Panel** | When filtering: shows selected user/team avatar, name, team member count, leader name; "Back" button clears filter |
| **Disables Editing** | When filtering by a user/team, `canEdit=false` hides the "My Posts" toggle |
| **Prefilled Receiver** | When filtering by a user/team, the CreatePost receiver field is pre-populated |

### 3.9 Notification Deep-Linking

| Behavior | Detail |
|----------|--------|
| **Entry** | External notification sets `recognitionHighlight` in localStorage with `recognitionId` |
| **Post Highlight** | `recognitionId` is passed to the API fetch; API returns the specific post + surrounding posts; post is highlighted for 7 seconds |
| **Comment Highlight** | `recognitionCommentHighlight` in localStorage with `commentDetailsId`; auto-expands comments, scrolls to and highlights specific comment |
| **Reply Highlight** | `recognitionCommentHighlight.replyDetailsId`; auto-expands comments → replies, scrolls to and highlights specific reply |
| **Back to All Posts** | During deep-link view, "Back to All Posts" button replaces the "My Posts" toggle; clears localStorage and re-fetches all posts |
| **Cleanup** | After 7 seconds: clears highlight state, removes localStorage items, resets `recognizeId` in Redux |

### 3.10 Real-time Updates (SignalR)

| Behavior | Detail |
|----------|--------|
| **Trigger** | `isRecognizeRefreshValue` from `signalRReducer` in Redux |
| **Action** | When `true`, calls `getAllOrgRecognize()` to refresh the full post list, then dispatches `isRecognizeRefresh(false)` to reset the flag |
| **Source** | WebSocket notification pushed when any user creates a new recognition |

### 3.11 Sticky Header

| Behavior | Detail |
|----------|--------|
| **Trigger** | `scroll` event listener on `window` |
| **Sticky** | When `window.pageYOffset >= 88`, adds CSS class `sticky-header` to the subheader element |
| **Unsticky** | When `window.pageYOffset < 70`, removes `sticky-header` class |
| **Hysteresis** | The 18px gap (88 → 70) prevents flickering at the threshold |

---

## 4. UI States

### 4.1 Loading States

| Context | Implementation |
|---------|---------------|
| **Page-level loader** | `LinearLoader` component shown via `loader` state; controlled by `setLoader` prop |
| **Post list loading** | `recognizePostResponseStatus === 'pending'` triggers page loader |
| **Badge skeleton** | Unselected badge shows `Skeleton` circles and bars (Material-UI Lab) |
| **Wall of Fame empty** | Skeleton badge placeholders with `animation={false}` |
| **Reply loading** | `apiLoading` state in ReplyList prevents showing reply box during fetch |

### 4.2 Empty States

| Context | UI |
|---------|-----|
| **No posts (default)** | "noDataForSelfView" heading + subtext + `noRecognitionPost` illustration |
| **No posts (My Posts)** | "noDataForSelfView" heading + subtext + illustration |
| **No posts (filtered user)** | "noDataForPeopleView" heading + illustration (no subtext) |
| **No badges received** | "noBadgesReceived" heading + 2 skeleton badge placeholders |
| **No team members** | "noMemberFound" heading + `NoTeamMemberImg` animated illustration |
| **No search results** | `NoSearchRecord` component in dropdowns |

### 4.3 Success States

| Context | Feedback |
|---------|----------|
| **Post created/edited** | Form resets, list re-fetches (no snackbar - commented out) |
| **Post deleted** | List re-fetches (no snackbar - commented out) |
| **Comment/reply saved** | List re-fetches (no snackbar - commented out) |
| **Like animation** | SVG animation plays via `AnimatedIcon` component on like action |

### 4.4 Error States

| Context | Feedback |
|---------|----------|
| **API failure** | Red snackbar: `someErrorOccurred` translation (5 second auto-hide) |
| **Blocked words** | `AlertDialog` modal displaying the specific blocked words string |
| **API error response** | Red snackbar with `response.data.messageList.message` (5 second auto-hide) |

### 4.5 Interactive States

| Context | Behavior |
|---------|----------|
| **Highlight (notification)** | CSS class `highlight` on `recog-post-box-inner`; lasts 7 seconds |
| **Like animation** | `btn-anim` CSS class + animated SVG overlay; cleared on unlike |
| **Active badge** | `active` CSS class on selected badge in dropdown |
| **Sticky header** | `sticky-header` CSS class toggled on scroll |
| **Expanded comment form** | CkEditor replaces placeholder TextField |
| **Edit mode (post)** | CreatePost component replaces post display card inline |
| **Edit mode (comment/reply)** | CreateCommentForm/CreateReply replaces display card inline |

---

## 5. Data Flow Architecture

### 5.1 Initial Load Sequence

```
1. Recognize mounts
2. [Parallel]
   a. dispatch(getRecognizationBadges(empId)) → Redux store
   b. getAllOrgRecognize() → Check localStorage for recognitionHighlight
      → dispatch(getRecognizationPostListing({...})) → Redux store
3. recognizePostResponse updates → RecognizeList renders
4. FameBadgesWall mounts → dispatch(getFameOfWallBadges({...})) → Redux store
5. TeamLeaderBoard mounts → dispatch(getTeamsByEmployeeList({...}))
   → Auto-select first team → dispatch(getAllTeamData({...}))
```

### 5.2 Post Creation Flow

```
1. User selects receiver(s) → Editor expands
2. User optionally selects badge
3. User writes message in CkEditor (may include @mentions, images)
4. User clicks "Post"
5. validateForm() checks: receivers.length > 0 && postText non-empty
6. Build payload:
   a. Extract tagged employees from HTML (.tagged-name elements)
   b. Filter imageList to only images still referenced in postText
   c. Map receivers to {id, searchType} pairs
7. dispatch(saveRecognizePost(data)) OR dispatch(updateRecogPost(data))
8. On success (status === 200):
   a. Reset form
   b. Re-fetch list: getAllOrgRecognize(1, 10, isMyPost)
   c. Collapse editor (unless pre-filled user)
9. On failure:
   a. BlockedWords → Show alert dialog
   b. Other → Show error snackbar
```

### 5.3 Like Flow (Optimistic Update)

```
1. User clicks Like/Unlike button
2. Set likeAnimation ID for visual feedback
3. dispatch(likeRecognization({moduleDetailsId, moduleId, employeeId, isActive}))
4. On success (status === 200):
   a. Clone list data
   b. Find item by ID
   c. Toggle isLiked flag
   d. Increment/decrement totalLikeCount (±1)
   e. Set updated list
5. On failure: Show error snackbar (no rollback implemented)
```

### 5.4 Comment/Reply Flow

```
1. User clicks Comment button → Collapse expands
2. Comments auto-fetch: getCommentsList(moduleDetailsId, pageIndex=1, pageSize=10, moduleId=1)
3. User clicks placeholder → CkEditor expands
4. User writes comment
5. User clicks "Post" → saveCommentsPost({moduleDetailsId, comments, moduleId=1, ...})
6. On success: Re-fetch comments maintaining page depth, update parent post's comment count
7. For replies: Same flow but moduleId=2, pageSize=5, @mention prefill
```

### 5.5 Filter/Search Flow

```
1. User types in header search (min 3 chars)
2. recognitionSearchWithTeam API called
3. User selects employee/team from dropdown
4. Parent state updated: selectedUser, searchedType
5. getAllOrgRecognize(1, 10, false, employeeId, true, searchType)
6. User Info Panel rendered with selected user/team details
7. CreatePost receiver field pre-populated
8. FameBadgesWall and TeamLeaderBoard re-fetch for selected user/team
```

---

## 6. API Integrations

### 6.1 Recognition Service Endpoints

**Base URL:** `${okrConversation}/recognition`

| Operation | Method | Endpoint | Request Parameters |
|-----------|--------|----------|-------------------|
| **List Posts** | `POST` | `/OrgRecognition` | `{ pageIndex, pageSize, id, isMyPost, searchType, recognitionId }` |
| **Create Post** | `POST` | `/recognition` | `{ recognitionId: 0, message, isAttachment, recognitionCategoryTypeId, recognitionCategoryId, recognitionImageRequests[], recognitionEmployeeTags[], receiverRequest[] }` |
| **Update Post** | `PUT` | `/recognition` | Same as create + `recognitionId`, `IsContentChange` flag |
| **Delete Post** | `DELETE` | `/recognition` | Query: `recognitionId={id}` |
| **Get Badges** | `GET` | `/badges` | Query: `empId={employeeId}` |
| **Get Comments** | `GET` | `/comments` | Query: `moduleDetailsId={id}&pageIndex={n}&pageSize={n}&moduleId={1\|2}` |
| **Save Comment** | `POST` | `/comments` | `{ commentDetailsId, comments, moduleDetailsId, recognitionImageRequests[], recognitionEmployeeTags[], moduleId }` |
| **Delete Comment** | `DELETE` | `/comments` | Query: `commentDetailsId={id}` |
| **Get Likes** | `GET` | `/likes` | Query: `moduleDetailsId={id}&moduleId={2\|3\|4}` |
| **Like/Unlike** | `POST` | via `cfrService` `/like` | `{ moduleDetailsId, moduleId, employeeId, isActive }` |
| **Wall of Fame** | `POST` | `/mywalloffame` | `{ pageIndex, pageSize, id, searchType }` |
| **Get Teams** | `POST` | `/teams` | `{ id, searchType }` |
| **Team Stats** | `POST` | `/teamstats` | `{ id, searchType }` |

### 6.2 Search Service Endpoints

| Operation | Function | Description |
|-----------|----------|-------------|
| **Recognition Search** | `recognitionSearch(searchStr, page, pageSize, type)` | Search employees for post creation and CkEditor @mentions |
| **Recognition Search With Team** | `recognitionSearchWithTeam(data)` | Search employees AND teams for header filter and receiver picker |

### 6.3 Module ID Reference

| Module ID | Context | Used In |
|-----------|---------|---------|
| `1` | Comments module (for fetching comments on a post) | `getCommentsList`, `saveCommentsPost` |
| `2` | Recognition Posts (for liking posts); also Reply module (for fetching/saving replies) | `likeRecognization`, `getCommentsList`, `saveCommentsPost` |
| `3` | Comment Likes | `likeRecognization`, `getLikesList` |
| `4` | Reply Likes | `likeRecognization`, `getLikesList` |

### 6.4 Search Type Reference

| Search Type | Entity |
|-------------|--------|
| `0` | Default / All (used for initial load) |
| `1` | Employee |
| `2` | Team |

---

## 7. State Management (Redux)

### 7.1 Reducer: `recognizeReducer`

**File:** `reducers/recognize.js`

| State Key | Type | Default | Description |
|-----------|------|---------|-------------|
| `recognizePostResponse` | `array \| null` | `null` | Current page of recognition posts |
| `recognizeBadges` | `array` | `[]` | List of available badge categories |
| `recognizeBadgesMapping` | `object` | `{}` | Badge ID → badge data lookup map |
| `recognizePagingInfo` | `object` | `{}` | Pagination info for post list (`pageIndex`, `pageSize`, `totalPages`, `totalRecords`) |
| `fameWallBadgesResponse` | `array \| null` | `null` | Wall of Fame badge data |
| `recognizePostResponseStatus` | `string` | `''` | Request status: `'pending'` \| `'success'` \| `'failed'` |
| `recognizeId` | `number \| null` | `null` | Recognition ID to highlight (from notification deep-link) |

### 7.2 Action Types

```
GET_RECOGNIZE_LIST_PENDING     → sets recognizePostResponseStatus = 'pending'
GET_RECOGNIZE_LIST_SUCCESS     → sets recognizePostResponse, recognizePagingInfo, recognizePostResponseStatus = 'success'
GET_RECOGNIZE_LIST_FAILED      → sets recognizePostResponseStatus = 'failed'
GET_RECOGNIZE_BADGES_PENDING
GET_RECOGNIZE_BADGES_SUCCESS   → sets recognizeBadges, recognizeBadgesMapping
GET_RECOGNIZE_BADGES_FAILED
GET_FAME_BADGES_PENDING
GET_FAME_BADGES_SUCCESS        → sets fameWallBadgesResponse
GET_FAME_BADGES_FAILED
PRAISE_RECOGNIZE_ID            → sets recognizeId
```

### 7.3 SignalR Integration

**Reducer:** `signalRReducer`
**State Key:** `isRecognizeRefreshValue` (boolean)
**Action:** `isRecognizeRefresh(payload)` — sets/clears the refresh flag

### 7.4 Local Component State (Key Items)

| Component | State Variable | Type | Purpose |
|-----------|---------------|------|---------|
| `Recognize` | `selectedUser` | `object` | Currently filtered user/team |
| `Recognize` | `isMyPost` | `boolean` | "My Posts" toggle state |
| `Recognize` | `pageIndex` | `number` | Current page for post listing |
| `Recognize` | `searchedType` | `number` | 0 = default, 1 = employee, 2 = team |
| `RecognizeList` | `recognizeListData` | `array` | Accumulated post data across pages |
| `RecognizeList` | `editRecognizationId` | `number` | ID of post currently being edited (0 = none) |
| `RecognizeList` | `commentRecognizationId` | `number` | ID of post with expanded comments |
| `RecognizeList` | `likeAnimation` | `number` | ID of post currently showing like animation |
| `CreatePost` | `selectedUser` | `array` | Selected receiver(s) |
| `CreatePost` | `postText` | `string` | CkEditor HTML content |
| `CreatePost` | `activeBadgeData` | `object` | Currently selected badge |
| `CreatePost` | `isFormEdited` | `boolean` | Tracks unsaved changes |
| `CreatePost` | `focussed` | `boolean` | Whether editor area is expanded |
| `CreateComment` | `commentsListData` | `array` | Accumulated comments across pages |
| `CreateComment` | `replyCommentId` | `number` | ID of comment with expanded replies |
| `ReplyList` | `replyListData` | `array` | Accumulated replies across pages |
| `FameBadgesWall` | `isToggle` | `boolean` | Peer badges vs. team-only toggle |
| `TeamLeaderBoard` | `isToggle` | `boolean` | Team-wise vs. member-wise toggle |
| `TeamLeaderBoard` | `selectedTeamRecog` | `object` | Selected team in member-wise dropdown |

---

## 8. Validation Rules

### 8.1 Post Creation

| Field | Rule | Error Message |
|-------|------|---------------|
| **Receivers** | `selectedUser.length > 0` | "Please select receiver" |
| **Message** | `postText` is truthy (non-empty, non-whitespace) | "Please enter Comment" |
| **Badge** | Optional — no validation | N/A |
| **Double-submit** | `saveClicked` flag prevents duplicate submissions | Post button disabled |

### 8.2 Comment/Reply

| Field | Rule | Error Behavior |
|-------|------|----------------|
| **Message** | `postText` is truthy | "Post" button disabled when empty |
| **Double-submit** | `saveClicked` flag | Button disabled during save |

### 8.3 Search Inputs

| Input | Rule |
|-------|------|
| **Employee/Team Search** | Minimum 3 characters before API is called |
| **Logged-in User Exclusion** | Results filtered to exclude `userDetail.employeeId` |

### 8.4 Content Validation (Server-side)

| Rule | Behavior |
|------|----------|
| **Blocked Words** | Server checks message against blocked word list; returns `BlockedWords` key in `messageList` if violation found; displayed in AlertDialog modal |

### 8.5 Empty Content Detection

CkEditor values are treated as empty when:
- `value.trim() === ''`
- `value.trim() === '<p></p>'`
- `value.trim() === '<p><br></p>'`

---

## 9. Error Handling Scenarios

| Scenario | Handling |
|----------|----------|
| **Post list fetch fails** | `recognizePostResponseStatus = 'failed'`; loader hidden; empty state shown |
| **Post save API returns error** | If `BlockedWords` present → AlertDialog modal; otherwise → error snackbar with API message |
| **Post delete API fails** | Error snackbar: "Some error occurred" |
| **Comment fetch API fails** | Error snackbar: "Some error occurred" |
| **Comment/reply save fails** | If `BlockedWords` → AlertDialog; otherwise → error snackbar |
| **Comment/reply delete fails** | Error snackbar: "Some error occurred" |
| **Like API fails** | Error snackbar: "Some error occurred" (no rollback of optimistic UI update) |
| **Like list fetch fails** | Error snackbar: "Some error occurred" |
| **Wall of Fame fetch fails** | Falls through to empty state |
| **Team list fetch fails** | Error snackbar: "Some error occurred" |
| **Team stats fetch fails** | Error snackbar: "Some error occurred" |
| **Search returns no results** | `NoSearchRecord` component shown in dropdown; `emptyRecords` flag set |
| **Missing avatar images** | Falls back to `Avatar` with initials via `getUserName()` |
| **Unsaved changes on cancel** | AlertDialog with `unSavedItemAlert` message; confirm discards changes |

---

## 10. Dependencies

### 10.1 External Libraries

| Library | Usage |
|---------|-------|
| `react` / `react-dom` | Core framework |
| `react-redux` / `redux` | State management |
| `@material-ui/core` | UI components (Box, Avatar, Badge, Typography, Switch, Tooltip, Collapse, Popper, Chip, etc.) |
| `@material-ui/lab` | Skeleton component |
| `react-i18next` | Internationalization/translations |
| `notistack` | Snackbar toast notifications |
| `moment` / `moment-range` | Date/time formatting (imported but moment-range unused in main component) |

### 10.2 Internal Shared Components

| Component | Path | Usage |
|-----------|------|-------|
| `CkEditor` | `components/Common/CkEditor/CkEditor` | Rich text editing with image upload and @mentions |
| `OKRButton` | `components/Common/OKRButton` | Standardized button component |
| `MultiSelect` | `components/Admin/CommonComponent/MultiSelect` | Custom async searchable multi-select dropdown |
| `PopperMenu` | `components/Admin/CommonComponent/PopperMenu` | Dropdown menus (kebab, like list, others list) |
| `AlertDialog` | `components/Common/Dialog` | Confirmation/alert modals |
| `DialogComponent` | `components/Admin/CommonComponent/DialogComponent` | Secondary dialog component |
| `LinearLoader` | `components/Common/Loader` | Page-level loading bar |
| `AnimatedIcon` | `components/Common/AnimatedIcon` | Animated SVG component (like animation, new badge, no-record) |
| `GlobalSearch` | `components/Common/GlobalSearch` | Search component (imported but GlobalSearch from header) |
| `Header` | `containers/Header` | App header with notifications |
| `NoSearchRecord` | `components/Admin/CommonComponent/NoSearchRecord` | "No results" display in dropdowns |
| `ReactDateRangePicker` | `components/Common/ReactDateRangePicker` | Date picker (imported but unused in current implementation) |

### 10.3 Internal Services

| Service | Usage |
|---------|-------|
| `action/recognize` | All recognition CRUD actions, badge actions, fame wall, team data |
| `action/search` | `recognitionSearch`, `recognitionSearchWithTeam`, `searchEmployee`, `globalSearchAPIWithTeam` |
| `action/common` | `showLoader` |
| `action/signalR` | `isRecognizeRefresh` |
| `services/StorageService` | `getLocalStorageItem`, `setLocalStorageItem`, `removeLocalStorageItem` |
| `config/utils` | `getUserDetails`, `getUserName`, `getTime`, `formatFeedbackDate`, `getRandomBackgroundColor`, `getRandomColor` |
| `config/enums` | `Enums.STATUS_SUCCESS` (value: 200) |

### 10.4 SVG Icons

| Icon | Source |
|------|--------|
| `BackArrow` | `config/svg/GlobalSvg` |
| `EditIcon`, `DeleteIcon`, `ResetIcon`, `BottomArrowIcon`, `TeamUserIcon` | `config/svg/CommonSvgIcon` |
| `CommentIcon`, `LikeFilledIcon`, `LikeIcon`, `LinkTeamIcon` | `config/svg/CommonSvg` |
| `TeamIcon` | `config/svg/CommonSvg` |
| `LeaderIcon` | `config/svg/formElementIcons` |
| `ErrorIcon` | `config/svg/formElementIcons` |
| `RequestOneOnOneIcon2` | `config/svg/PersonalFeedbackSvg` |
| `AddIconSvg` | `config/svg/CommonSvgIcon` |
| `DownFilledArrow` | `config/svg/ArrowSvg` |
| `ReplyArrow` | `config/svg/ArrowSvg` |
| `CancelIcon` | `config/svg/Action` |
| `LearningIcon` | `config/svg/DrawerSvg` |

### 10.5 Image Assets

| Asset | File |
|-------|------|
| `noRecognitionPost` | `images/no-recognition-post.svg` |
| `LikeImg` | `images/Like.svg` |
| `teamFilledIcon` | `images/team-filled-icon.svg` |
| `NoTeamMemberImg` | `images/no-direct-reportees.svg` |
| `NewIcon` | `images/newsvg.svg` |

### 10.6 Styles

| Stylesheet | Path |
|------------|------|
| Main SCSS | `styles/pages/recognize/recognition.scss` |

---

## 11. Routing & Navigation

### 11.1 Route Definition

- **Path:** `/recognize` (defined in `config/routes.js`)
- **Component:** `Recognize`

### 11.2 Deep-Link URL Patterns

```
/recognize                                    → Default recognition wall
/recognize/{recognitionId}                    → Highlight specific post
/recognize/{recognitionId}/{commentId}        → Highlight specific comment
/recognize/{recognitionId}/{commentId}/{replyId} → Highlight specific reply
```

### 11.3 localStorage Keys Used

| Key | Type | Purpose |
|-----|------|---------|
| `recognitionHighlight` | JSON `{ recognitionId }` | Post to highlight from notification |
| `recognitionCommentHighlight` | JSON `{ commentDetailsId, replyDetailsId }` | Comment/reply to highlight |
| `isAllLinkShow` | `boolean string` | Flag to show "Back to All Posts" during deep-link |

---

## 12. Constants & Enums

### 12.1 Pagination Defaults

| Context | Page Size | Initial Page |
|---------|-----------|--------------|
| Recognition Posts | 10 | 1 |
| Comments | 10 | 1 |
| Replies | 5 | 1 |
| Wall of Fame Badges | 10 | 1 |

### 12.2 Upload Configuration

| Context | Upload Case | Upload Type |
|---------|-------------|-------------|
| Recognition Post images | `CONVERSATION` | `2` |
| Comment / Reply images | `CONVERSATION` | `3` |

### 12.3 Timing Constants

| Constant | Value | Purpose |
|----------|-------|---------|
| Highlight duration | 7000ms | Time before highlight CSS class is removed |
| Scroll delay | 300ms | Timeout before scrolling to an element |
| Reply scroll delay | 500ms | Timeout before scrolling to newly created reply |
| Snackbar auto-hide | 5000ms | Duration for success/error snackbars |

### 12.4 Truncation Limits

| Context | Max Characters | Fallback |
|---------|---------------|----------|
| Like list user names | 30 | Tooltip with full name |
| Like list emails | 28 | Tooltip with full email |
| Wall of Fame user names | 30 | Tooltip |
| Wall of Fame emails | 30 | Tooltip |
| Leaderboard member names | 15 | Tooltip |
| Leaderboard member emails | 20 | Tooltip |
| Team names in leaderboard | 15 | Tooltip |

### 12.5 CkEditor Configuration

| Config | Value |
|--------|-------|
| `enableTagging` | `true` |
| `focusOnLoad` | `true` |
| `uploadImage` | `true` |
| `showEmoticons` | `true` |
| `removedPlugins` | `enableTaggingWithImage` |
| `uploadCase` | `'CONVERSATION'` |
| `globalSearchAPIWithTeam` | `searchCustomEmployee` (for @mentions) |

---

## 13. Functional Flow Checklist

This checklist covers every testable behavior for end-to-end functional validation of the Recognize module.

### 13.1 Page Load & Initialization

- [ ] Page renders with title "Praise Wall" (translation: `praiseWallLevel`)
- [ ] Badges are fetched on mount (`getRecognizationBadges` with current user's `empId`)
- [ ] Recognition posts are fetched on mount if `recognizePostResponse` is null
- [ ] Linear loader is shown while posts are loading (`recognizePostResponseStatus === 'pending'`)
- [ ] Loader is hidden when posts load successfully or fail
- [ ] Wall of Fame badges are fetched for the logged-in user
- [ ] Team leaderboard data is fetched (teams list + first team's stats)
- [ ] Header sticky behavior: subheader gets `sticky-header` class when scrolled >= 88px; removed when < 70px
- [ ] SignalR integration: list auto-refreshes when `isRecognizeRefreshValue` becomes true

### 13.2 Recognition Post Creation

- [ ] Logged-in user's avatar is shown next to the receiver search input
- [ ] Receiver search input is visible in collapsed state with placeholder text (`recognizePostPlaceholder`)
- [ ] Typing >= 3 characters in receiver search triggers API call
- [ ] Search results show both employees and teams
- [ ] Logged-in user is excluded from search results
- [ ] Selecting a receiver expands the editor area (badge selector + CkEditor + action buttons)
- [ ] Multiple receivers can be selected (multi-select mode)
- [ ] Badge selector shows skeleton placeholder when no badge is selected
- [ ] Clicking badge selector or "More Badges" arrow opens badge dropdown Popper
- [ ] Badge dropdown displays all badges from Redux store with icon and name
- [ ] Selecting a badge updates the selector to show badge icon + name
- [ ] Badge can be cleared via cancel (X) button
- [ ] Helper text (`badgeMsgText`) is shown below badge selector
- [ ] CkEditor renders with tagging, image upload, and emoticon support
- [ ] @mention in CkEditor searches employees via `recognitionSearch` API
- [ ] Images can be uploaded in CkEditor (uploadCase: `CONVERSATION`, uploadType: `2`)
- [ ] "Post" button is disabled when receivers are empty or message is empty
- [ ] "Post" button is disabled while save is in progress (`saveClicked`)
- [ ] Clicking "Post" with valid data creates a recognition post
- [ ] After successful post: form resets, editor collapses, list re-fetches
- [ ] After failed post with blocked words: AlertDialog shows blocked words
- [ ] After failed post without blocked words: error snackbar with API message
- [ ] "Cancel" button is hidden when a pre-filled user is selected via header search
- [ ] "Cancel" with unsaved changes shows "unsaved changes" confirmation dialog
- [ ] "Cancel" without unsaved changes resets form immediately
- [ ] Confirming unsaved changes dialog discards changes and resets form

### 13.3 Recognition Post Editing

- [ ] Kebab menu (Edit/Delete) only appears on posts owned by the logged-in user
- [ ] Clicking "Edit" replaces the post card with `CreatePost` in edit mode
- [ ] Edit mode pre-populates: receivers, badge, message content
- [ ] `IsContentChange` flag is set when message or badge differs from original
- [ ] Saving an edited post re-fetches the list and replaces CreatePost with display card
- [ ] Blocked words validation applies during edit

### 13.4 Recognition Post Deletion

- [ ] Clicking "Delete" from kebab menu opens confirmation AlertDialog ("deletePost" message)
- [ ] Confirming delete calls `deleteRecognizePost` API with `recognitionId`
- [ ] On success: list re-fetches
- [ ] On failure: error snackbar "Some error occurred"
- [ ] Canceling delete closes the dialog without action

### 13.5 Recognition Post Display

- [ ] Posts render in order with: receiver avatar, names, sender, timestamp, badge, content
- [ ] Single receiver: individual avatar shown
- [ ] Multiple receivers: generic team icon shown as avatar
- [ ] First 2 receiver names shown inline
- [ ] When >2 receivers: "+N others" shown; hover opens Popper with remaining receivers
- [ ] "Others" Popper shows avatar chips with background colors and names
- [ ] Team receivers show `user-team-chip` CSS class; employee receivers show `user-chip` CSS class
- [ ] Timestamp shows `updatedOn` if available, else `createdOn`
- [ ] `(edited)` label appears when `isEdited === true`
- [ ] Badge icon and name displayed when `attachmentImagePath` exists
- [ ] Post content renders HTML correctly via `dangerouslySetInnerHTML`
- [ ] "Be the first to react" note shown when 0 likes AND 0 comments AND comments not expanded

### 13.6 Like/Unlike (Posts)

- [ ] Like button shows outline icon (`LikeIcon`) when not liked
- [ ] Clicking Like triggers like animation (AnimatedIcon + `btn-anim` CSS class)
- [ ] Like button shows filled icon (`LikeFilledIcon`) when liked
- [ ] Like count increments optimistically (+1)
- [ ] Clicking Unlike removes filled icon, decrements count (-1)
- [ ] Like animation clears on unlike
- [ ] Like count hover (when > 0) opens Popper with list of likers
- [ ] Liker list shows avatar, name (truncated at 30 chars with tooltip), email (truncated at 28 chars with tooltip)
- [ ] Liker Popper closes on mouse leave
- [ ] Failed like API shows error snackbar
- [ ] Like uses `moduleId=2` for post likes

### 13.7 Comments

- [ ] Clicking "Comment" button or comment count toggles comment section (Collapse)
- [ ] Comment section auto-fetches comments when expanded (`pageIndex=1, pageSize=10, moduleId=1`)
- [ ] Comment form shows as placeholder TextField initially
- [ ] Clicking placeholder expands to CkEditor
- [ ] CkEditor supports tagging, image upload (`uploadType=3`), emoticons
- [ ] "Post" button disabled when comment is empty or save in progress
- [ ] "Cancel" button with unsaved changes shows confirmation dialog
- [ ] Saving comment calls `saveCommentsPost` with `moduleId=1`
- [ ] On success: re-fetches comments maintaining page depth; updates parent post comment count
- [ ] On failure with blocked words: AlertDialog
- [ ] On failure without blocked words: error snackbar
- [ ] Comments display: avatar, full name, timestamp, (edited) label, HTML content
- [ ] Edit/Delete kebab menu only for comment owner
- [ ] Edit replaces comment with `CreateCommentForm` pre-populated
- [ ] Delete shows confirmation dialog → API call → re-fetch comments → decrement parent count
- [ ] Like comment: `moduleId=3`; optimistic update of `isLiked` and `totalLikes`
- [ ] Comment like count hover shows liker list Popper
- [ ] "View More Comments" shown when `totalPages > currentPage`; loads next page
- [ ] Comment highlight: CSS class `highlight` applied when `savedId` matches `commentDetailsId`

### 13.8 Replies

- [ ] Clicking "Reply" button on comment opens ReplyList for that comment
- [ ] Reply preview: 1 reply shows "{UserName} Replied" with avatar; >1 shows "{N} Replies"
- [ ] Clicking reply preview or reply count toggles reply section
- [ ] ReplyList auto-fetches replies on mount (`pageIndex=1, pageSize=5, moduleId=2`)
- [ ] Reply form auto-prefills @mention of the comment author (unless same as logged-in user)
- [ ] Clicking "Reply" on a reply prefills @mention of that reply's author
- [ ] Reply CkEditor supports tagging, images, emoticons
- [ ] "Reply" button disabled when text is empty or save in progress
- [ ] "Cancel" button with unsaved changes shows confirmation dialog
- [ ] Saving reply calls `saveCommentsPost` with `moduleId=2`
- [ ] On success: re-fetches all replies (pageSize=9999); scrolls to new reply
- [ ] On failure: blocked words AlertDialog or error snackbar
- [ ] Replies display: avatar, full name, timestamp, (edited) label, HTML content
- [ ] Edit/Delete kebab menu only for reply owner
- [ ] Like reply: `moduleId=4`; optimistic update
- [ ] Reply like count hover shows liker list Popper
- [ ] "View More Replies" shown when `totalPages > currentPage`; loads next 5
- [ ] "Hide Replies" button collapses replies and scrolls back to parent comment
- [ ] Reply highlight: CSS `highlight` class when `savedId` matches reply ID

### 13.9 My Posts Filter

- [ ] "My Posts" toggle switch shown when not filtering by specific user
- [ ] "My Posts" toggle hidden during notification deep-link view
- [ ] Toggling "My Posts" ON re-fetches with `isMyPost=true`
- [ ] Toggling "My Posts" OFF re-fetches with `isMyPost=false`
- [ ] Post list resets to page 1 when toggling

### 13.10 Header Search & User Filtering

- [ ] Header search shows single-select dropdown with placeholder (`recognizeSrcPlaceholder`)
- [ ] Typing >= 3 characters triggers `recognitionSearchWithTeam` API
- [ ] Results show employees and teams with avatar labels
- [ ] Team results show "Leader Name: {name}" as secondary text
- [ ] Employee results show email as secondary text
- [ ] Logged-in user excluded from results
- [ ] Selecting user: shows User Info Panel (avatar, name)
- [ ] Selecting team: shows Team Info Panel (avatar, name, member count, leader name)
- [ ] "Back" button clears selection, re-fetches unfiltered posts
- [ ] CreatePost receiver is pre-populated with selected user/team
- [ ] "My Posts" toggle is hidden when filtering by user/team
- [ ] Wall of Fame and Leaderboard re-fetch for selected user/team

### 13.11 Wall of Fame

- [ ] Renders with dynamic title: "My Wall of Fame" / "{Name}'s Wall of Fame" / "{Team} Wall of Fame"
- [ ] Fetches badge data on mount and when `selectedUser` changes
- [ ] "Only Team Badges" toggle visible for individual view (not team view)
- [ ] Default view shows "Badges given by Peers"
- [ ] Toggle ON shows "Only Team Badges" set
- [ ] Each badge card shows: icon with count overlay, name
- [ ] "New Badge" animated indicator shown when `isNewBadge === true`
- [ ] Hovering badge opens Popper with list of badge givers
- [ ] Badge giver list shows: avatar, name (truncated 30), email (truncated 30), team avatar with tooltip, individual count
- [ ] Popper closes on mouse leave / click away
- [ ] Empty state: "No badges received" + 2 skeleton badge placeholders
- [ ] Toggle resets to OFF when user/team filter changes

### 13.12 Team Leaderboard

- [ ] Renders "Team Leaderboard" title
- [ ] Team-wise view (default): shows table with Team Name, Recog. Received, Badges Received
- [ ] Team name shows avatar with background color, team name (truncated 15), member count
- [ ] "Member-wise View" toggle switch visible (hidden when filtering by team)
- [ ] Toggle ON: switches to member-wise view with team dropdown
- [ ] Team dropdown shows all user's teams; auto-selects first team
- [ ] Selecting a team in dropdown fetches that team's member stats
- [ ] Member table shows: Name, Recog. Received, Recog. Given, Badges Received
- [ ] Member names truncated at 15 chars with tooltip; emails truncated at 20 chars
- [ ] Empty member state: "No member found" + animated illustration
- [ ] Toggle resets to OFF when user/team filter changes
- [ ] API failures show error snackbar

### 13.13 Notification Deep-Linking

- [ ] `recognitionHighlight` localStorage with valid `recognitionId`: post fetched and highlighted
- [ ] Post receives CSS `highlight` class for 7 seconds
- [ ] "Back to All Posts" button appears replacing "My Posts" toggle
- [ ] `recognitionCommentHighlight` with `commentDetailsId`: comments auto-expand, scroll to comment
- [ ] Comment receives CSS `highlight` class for 7 seconds
- [ ] `recognitionCommentHighlight` with `replyDetailsId`: comments + replies auto-expand, scroll to reply
- [ ] Reply receives CSS `highlight` class for 7 seconds
- [ ] "Back to All Posts" click: clears localStorage, re-fetches all posts, removes deep-link UI
- [ ] After 7 seconds: localStorage items cleaned up, `recognizeId` reset in Redux

### 13.14 Pagination

- [ ] Posts: "Load More" button when `totalPages > 1 && totalPages !== pageIndex`
- [ ] Posts: clicking "Load More" appends next page to existing list (no full re-render)
- [ ] Comments: "View More Comments" button when `totalPages > currentPage`
- [ ] Comments: clicking appends next page of comments
- [ ] Replies: "View More Replies" button when `totalPages > currentPage`
- [ ] Replies: clicking appends next 5 replies

### 13.15 Edge Cases & Fallback Handling

- [ ] Avatar fallback: when `imagePath` is null/undefined, shows initials via `getUserName()`
- [ ] Team avatar fallback: shows initials with random background/text color from `colorCode`/`backGroundColorCode`
- [ ] Long names truncated with Tooltip at context-specific character limits
- [ ] Empty CkEditor content (`<p></p>`, `<p><br></p>`) treated as empty
- [ ] Multiple rapid likes don't cause race conditions (optimistic UI + API)
- [ ] Editing a post preserves receiver when pre-filled user is selected
- [ ] Cancel in pre-filled user context preserves the pre-filled receiver
- [ ] Image references: only images still present in final HTML are included in save payload
- [ ] Tag extraction handles both employee (`rel="123"`) and team (`rel="456_teamId"`) formats
- [ ] Zero-state post list shows correct empty message per context (default vs. My Posts vs. filtered)
- [ ] Pagination state resets correctly when switching between all posts, My Posts, and filtered views
- [ ] Post delete during notification deep-link re-fetches with `isMyPost` flag preserved
- [ ] Scroll behavior accounts for sticky header offset (topPos - 50 for posts, -100 for replies)

### 13.16 Accessibility & Internationalization

- [ ] All visible text uses `t()` translation function
- [ ] `aria-owns` and `aria-haspopup` attributes on hover-triggered Poppers
- [ ] Avatar `alt` attributes set for receiver and user avatars
- [ ] Tooltip used for truncated content to ensure full text is accessible
- [ ] Form labels on switches and inputs

---

## Migration Notes

### Key Considerations for New Application

1. **State Management:** The module heavily uses Redux for global state (posts, badges, fame wall) and local component state for UI interactions. Consider whether a new state management solution (e.g., Zustand, React Query) would simplify the implementation.

2. **API Layer:** All API calls go through Redux action creators that dispatch thunks. For migration, these can be extracted into standalone service functions or replaced with React Query/SWR hooks.

3. **Rich Text Editor:** CkEditor is deeply integrated for posts, comments, and replies. Ensure the replacement supports: @mentions with custom data attributes, image upload, HTML output, and emoticons.

4. **Optimistic Updates:** Likes use optimistic UI updates with no rollback on failure. Consider adding rollback behavior in the new implementation.

5. **Real-time Updates:** SignalR WebSocket integration for live post refresh. Ensure the new app has a comparable real-time mechanism.

6. **Notification Deep-Linking:** Uses localStorage for cross-component communication during navigation. Consider URL query parameters or a notification context as cleaner alternatives.

7. **HTML Rendering:** Post/comment/reply content is rendered via `dangerouslySetInnerHTML`. Ensure proper sanitization in the new implementation to prevent XSS.

8. **Component Reuse:** `CreateCommentForm` and `CreateReply` share nearly identical logic for CkEditor, tag extraction, and image handling. Extract a shared hook or base component during migration.

9. **Pagination Pattern:** "Load More" appending pattern is consistent across posts, comments, and replies. This is a good candidate for a reusable hook.

10. **Badge System:** Badges are admin-configured and fetched per user. The badge selection and Wall of Fame components can be migrated as a self-contained subsystem.
