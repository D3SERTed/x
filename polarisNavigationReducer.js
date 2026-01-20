__d("polarisNavigationReducer", ["PolarisNavigationActionConstants", "PolarisPigeonLogger"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        accountSwitcherSource: null,
        displayedRoute: null,
        entrypoint: [""],
        isAccountSwitcherOpen: !1,
        isBoostAdCreationModal: !1,
        isDesktopNavMenuOpen: !1,
        isDirectDropdownOpen: !1,
        isLiveCreationModalOpen: !1,
        isLoginDialogOpen: !1,
        isMobileNavMenuOpen: !1,
        isSupervisionModalOpen: !1,
        loginModalContentReportingLink: null,
        mobileNavMenuSection: "NAVIGATION_MOBILE_SECTION_MAIN",
        navSelection: null,
        numPageNavigated: null,
        pageIdentifier: null,
        pageViewCount: null,
        pageViewed: null,
        postID: null,
        route: null,
        sessionId: null
    };

    function s(e, t) {
        var n, r;
        e === void 0 && (e = null);
        var a = e;
        switch (a == null && (a = {
                accountSwitcherSource: null,
                displayedRoute: null,
                entrypoint: [],
                isAccountSwitcherOpen: !1,
                isBoostAdCreationModal: !1,
                isDesktopNavMenuOpen: !1,
                isDirectDropdownOpen: !1,
                isLiveCreationModalOpen: !1,
                isLoginDialogOpen: !1,
                isMobileNavMenuOpen: !1,
                isSupervisionModalOpen: !1,
                loginModalContentReportingLink: null,
                mobileNavMenuSection: o("PolarisNavigationActionConstants").NAVIGATION_MOBILE_SECTION_MAIN,
                navSelection: null,
                numPageNavigated: 0,
                pageIdentifier: null,
                pageViewCount: 1,
                pageViewed: new Set,
                postID: null,
                route: null,
                sessionId: null
            }), t.type) {
            case "NAVIGATION_SELECTION":
                return babelHelpers.extends({}, a, {
                    navSelection: t.section
                });
            case "NAVIGATION_LOGIN_DIALOG_CLOSED":
                return babelHelpers.extends({}, a, {
                    isLoginDialogOpen: !1
                });
            case "NAVIGATION_LOGIN_DIALOG_OPENED":
                return babelHelpers.extends({}, a, {
                    isLoginDialogOpen: !0,
                    loginModalContentReportingLink: t.contentReportingLink
                });
            case "NAVIGATION_ACCOUNT_SWITCHER_CLOSE":
                return babelHelpers.extends({}, a, {
                    accountSwitcherSource: null,
                    isAccountSwitcherOpen: !1
                });
            case "NAVIGATION_ACCOUNT_SWITCHER_OPEN":
                return babelHelpers.extends({}, a, {
                    accountSwitcherSource: t.source,
                    isAccountSwitcherOpen: !0
                });
            case "NAVIGATION_LIVE_CREATION_CLOSE":
                return babelHelpers.extends({}, a, {
                    isLiveCreationModalOpen: !1
                });
            case "NAVIGATION_LIVE_CREATION_OPEN":
                return babelHelpers.extends({}, a, {
                    isLiveCreationModalOpen: !0
                });
            case "NAVIGATION_LOCATION_CHANGED":
                return babelHelpers.extends({}, a, {
                    displayedRoute: a.displayedRoute != null && a.displayedRoute !== "" ? a.displayedRoute : t.nextPath,
                    isMobileNavMenuOpen: !1,
                    mobileNavMenuSection: o("PolarisNavigationActionConstants").NAVIGATION_MOBILE_SECTION_MAIN,
                    route: t.nextPath
                });
            case "NAVIGATION_LOCATION_LOADED":
                return babelHelpers.extends({}, a, {
                    displayedRoute: t.path,
                    pageIdentifier: t.pageIdentifier,
                    postID: (n = t.postID) != null ? n : null
                });
            case "NAVIGATION_POST_ID_UPDATED":
                return babelHelpers.extends({}, a, {
                    postID: t.postID
                });
            case "NAVIGATION_ENTRYPOINT_TRACKED":
                return babelHelpers.extends({}, a, {
                    entrypoint: [].concat(a.entrypoint, [t.entrypoint])
                });
            case "NAVIGATION_ENTRYPOINT_REQUESTED":
                return babelHelpers.extends({}, a, {
                    entrypoint: [].concat(t.entrypoint.slice(0, t.entrypoint.length - 2))
                });
            case "NAVIGATION_NEW_PAGE_VIEWED":
                return a.pageViewed && a.pageViewed.add(t.pageLink), babelHelpers.extends({}, a, {
                    pageViewCount: ((r = a.pageViewCount) != null ? r : 0) + 1,
                    pageViewed: a.pageViewed,
                    sessionId: o("PolarisPigeonLogger").getState().session.sessionID
                });
            case "NAVIGATION_CLEAR_PAGE_VIEWED":
                return babelHelpers.extends({}, a, {
                    pageViewCount: 1,
                    pageViewed: new Set
                });
            case "NAVIGATION_SET_INITIAL_QUERY_PARAMETERS":
                return a.initialQueryParams != null ? a : babelHelpers.extends({}, a, {
                    initialQueryParams: t.params
                });
            default:
                return a
        }
    }
    l.INITIAL_STATE = e, l.navigationReducer = s
}), 98)