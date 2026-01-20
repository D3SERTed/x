__d("PolarisNavigationActions", ["InstagramSEOCrawlBot", "PolarisAuthActionConstants", "PolarisConfig", "PolarisCreationCameraLogger", "PolarisLoggedOutLoginConstants", "PolarisOneTapLogin", "PolarisPigeonLogger", "browserHistory_DO_NOT_USE", "nullthrows", "polarisNavigationSelectors"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        var r = o("polarisNavigationSelectors").getInitialNavSelection(e, t, n);
        return s(r)
    }

    function s(e) {
        return {
            section: e,
            type: "NAVIGATION_SELECTION"
        }
    }

    function u(e, t, n) {
        return t === void 0 && (t = "/"), n === void 0 && (n = null),
            function(r) {
                var a = o("PolarisOneTapLogin").isOneTapLoginEligible(),
                    i = (function() {
                        return a ? o("PolarisAuthActionConstants").AUTH.oneTapLogin : e === "logged_out_megaphone_signup" ? o("PolarisAuthActionConstants").AUTH.signup : o("PolarisAuthActionConstants").AUTH.login
                    })();
                r({
                    contentReportingLink: n,
                    initialAuth: i,
                    isOneTapLoginEligible: a,
                    next: t,
                    type: "NAVIGATION_LOGIN_DIALOG_OPENED"
                })
            }
    }

    function c() {
        return function(e) {
            e({
                type: "NAVIGATION_LOGIN_DIALOG_CLOSED"
            })
        }
    }

    function d() {
        return {
            type: "NAVIGATION_LIVE_CREATION_OPEN"
        }
    }

    function m() {
        return {
            type: "NAVIGATION_LIVE_CREATION_CLOSE"
        }
    }

    function p() {
        return {
            type: "NAVIGATION_CLEAR_PAGE_VIEWED"
        }
    }

    function _(e) {
        return function(t, n) {
            var a = r("nullthrows")(n().navigation).route || "",
                i = r("nullthrows")(n().creation),
                l = i.sessionId || "",
                s = /^\/create\/details\//;
            return s.test(a) && i.finalizedMedia && (i.finalizedMedia.mediaKey == null || i.finalizedMedia.mediaKey === "") && o("PolarisCreationCameraLogger").logFeedCreationEndCameraSession({
                sessionId: l
            }), t({
                nextPath: e,
                type: "NAVIGATION_LOCATION_CHANGED"
            })
        }
    }

    function f(e, t) {
        return {
            pageIdentifier: t,
            path: e,
            postID: null,
            type: "NAVIGATION_LOCATION_LOADED"
        }
    }

    function g(e) {
        return {
            postID: e,
            type: "NAVIGATION_POST_ID_UPDATED"
        }
    }

    function h(e, t, n, a, i, l, s) {
        return function(u, c) {
            var d = c(),
                m = d.navigation,
                _ = d.posts,
                f = o("PolarisPigeonLogger").getState().session.sessionID,
                g = o("PolarisLoggedOutLoginConstants").buildLinkByPageType(t, n);
            if (!(m && m.pageViewed && m.pageViewed.has(g))) {
                if (!e && (m == null ? void 0 : m.sessionId) === f && !r("InstagramSEOCrawlBot").is_allowlisted_crawl_bot) {
                    if (a >= i - 1 && (s == null || s(!o("PolarisConfig").isLoggedOutFRXEligible())), a === i) {
                        var h, y = t === "post" ? _ == null || (h = _.byId) == null || (h = h.filter(function(e) {
                            return e.code === n
                        })) == null || (h = h.first()) == null ? void 0 : h.id : void 0;
                        l({
                            contentReportingLink: y,
                            nextUrl: g,
                            source: "page_impression_limit"
                        }, !o("PolarisConfig").isLoggedOutFRXEligible())
                    }
                } else(m == null ? void 0 : m.sessionId) !== f && u(p());
                u({
                    pageLink: g,
                    type: "NAVIGATION_NEW_PAGE_VIEWED"
                })
            }
        }
    }

    function y() {
        return function(e, t) {
            var n = t().navigation;
            return n.entrypoint.length > 0 && o("browserHistory_DO_NOT_USE").browserHistory.replace(n.entrypoint[n.entrypoint.length - 1], {
                scrollRestore: !0
            }), e({
                entrypoint: n.entrypoint,
                type: "NAVIGATION_ENTRYPOINT_REQUESTED"
            })
        }
    }

    function C(e) {
        return e === void 0 && (e = !1), {
            entrypoint: e ? o("browserHistory_DO_NOT_USE").getURL(o("browserHistory_DO_NOT_USE").browserHistory) : o("browserHistory_DO_NOT_USE").getPath(o("browserHistory_DO_NOT_USE").browserHistory),
            type: "NAVIGATION_ENTRYPOINT_TRACKED"
        }
    }

    function b(e) {
        return {
            params: e,
            type: "NAVIGATION_SET_INITIAL_QUERY_PARAMETERS"
        }
    }
    l.setInitialNavSelection = e, l.setNavSelection = s, l.loginDialogOpened = u, l.loginDialogClosed = c, l.openLiveCreationModal = d, l.closeLiveCreationModal = m, l.clearPageViewed = p, l.locationChanged = _, l.locationLoaded = f, l.postIDUpdated = g, l.incrementNewPageViewCount = h, l.returnToEntrypoint = y, l.trackEntrypoint = C, l.setInitialQueryParameters = b
}), 98)