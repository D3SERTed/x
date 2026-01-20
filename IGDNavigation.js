__d("IGDNavigation", ["I64", "IGDChatTabsStateTypes", "IGDInboxClickedThreadContextProvider", "IGDThreadlineContext", "JSScheduler", "LSMessagingThreadTypeUtil", "XPolarisDirectInboxControllerRouteBuilder", "XPolarisDirectPartnershipInboxControllerRouteBuilder", "XPolarisFeedControllerRouteBuilder", "cr:2720", "react", "react-compiler-runtime", "useEmptyFunction", "useGetStableCometRouterDispatcher", "useIGDOpenChatTab.react", "useIsChatTabsDisplay"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d = s || (s = o("react")),
        m = d.useContext,
        p = d.useEffect,
        _ = d.useMemo,
        f = (e = n("cr:2720")) != null ? e : r("useEmptyFunction");

    function g(e) {
        return r("XPolarisDirectInboxControllerRouteBuilder").buildExtraURL("/direct/t/{?thread_key}/", {
            thread_key: (u || (u = o("I64"))).to_string(e)
        })
    }

    function h(e) {
        return r("XPolarisDirectPartnershipInboxControllerRouteBuilder").buildExtraURL("/direct/partnerships/t/{?thread_key}/", {
            thread_key: (u || (u = o("I64"))).to_string(e)
        })
    }

    function y() {
        var e = o("react-compiler-runtime").c(36),
            t = o("useGetStableCometRouterDispatcher").useGetStableCometRouterDispatcher(),
            n = f(),
            a = o("IGDInboxClickedThreadContextProvider").useIGDInboxClickedThreadContext(),
            i = r("useIsChatTabsDisplay")(),
            l = m(o("IGDThreadlineContext").ThreadlineShouldShowContext),
            s = l.setShouldShowThreadline,
            c = r("useIGDOpenChatTab.react")(),
            d;
        e[0] !== a || e[1] !== n || e[2] !== t || e[3] !== s ? (d = function(r, i, l, u, c, d) {
            var e = r.threadKey,
                m = r.threadType;
            a.setProviderData({
                clickedThreadId: e
            });
            var p = t();
            if (p != null) {
                s(!1), o("LSMessagingThreadTypeUtil").isOneToOne(m) && n != null && n(e);
                var _ = i === "partnershipInbox",
                    f = _ ? h : g;
                p.go(f(e), {
                    passthroughProps: {
                        entryPoint: i,
                        entryPointUrl: d
                    }
                })
            }
        }, e[0] = a, e[1] = n, e[2] = t, e[3] = s, e[4] = d) : d = e[4];
        var p = d,
            _;
        e[5] !== i || e[6] !== c || e[7] !== p ? (_ = function(t, n) {
            var e = t.threadKey,
                r = t.threadType;
            if (i) {
                c((u || (u = o("I64"))).to_string(e), n === "igdChatTabsOmnipicker" ? o("IGDChatTabsStateTypes").IGDChatTabsMessagingInitiationSource.ChatTabsOmnipicker : o("IGDChatTabsStateTypes").IGDChatTabsMessagingInitiationSource.ChatTabsThreadListItem);
                return
            }
            p({
                threadKey: e,
                threadType: r
            }, n)
        }, e[5] = i, e[6] = c, e[7] = p, e[8] = _) : _ = e[8];
        var y = _,
            b;
        e[9] !== t ? (b = function(n, r) {
            var e = t();
            if (e != null) return e.go("/direct/inbox/", {
                onNavigate_DEPRECATED_FIXME: n,
                passthroughProps: r
            })
        }, e[9] = t, e[10] = b) : b = e[10];
        var v = b,
            S;
        e[11] !== t ? (S = function() {
            var e = t();
            if (e != null) return e.go("/direct/new/", {})
        }, e[11] = t, e[12] = S) : S = e[12];
        var R = S,
            L;
        e[13] !== t ? (L = function() {
            var e = t();
            if (e != null) return e.go("/direct/requests/", {})
        }, e[13] = t, e[14] = L) : L = e[14];
        var E = L,
            k;
        e[15] !== t ? (k = function() {
            var e = t();
            if (e != null) return e.go("/direct/requests/hidden/", {})
        }, e[15] = t, e[16] = k) : k = e[16];
        var I = k,
            T;
        e[17] !== t ? (T = function(n) {
            var e = t();
            if (e != null) {
                var o = r("XPolarisFeedControllerRouteBuilder").buildURL({});
                e.go(o, {
                    passthroughProps: n
                });
                return
            }
        }, e[17] = t, e[18] = T) : T = e[18];
        var D = T,
            x;
        e[19] !== t ? (x = function() {
            var e = t();
            if (e != null) return e.go("/accounts/message_settings/", {})
        }, e[19] = t, e[20] = x) : x = e[20];
        var $ = x,
            P;
        e[21] !== t ? (P = function() {
            var e = t();
            if (e != null) return e.go("/direct/partnerships/", {})
        }, e[21] = t, e[22] = P) : P = e[22];
        var N = P,
            M;
        e[23] !== t ? (M = function(n) {
            var e = t();
            if (e != null) return e.go(n, {})
        }, e[23] = t, e[24] = M) : M = e[24];
        var w = M,
            A;
        return e[25] !== R || e[26] !== D || e[27] !== $ || e[28] !== v || e[29] !== w || e[30] !== N || e[31] !== I || e[32] !== p || e[33] !== E || e[34] !== y ? (A = {
            getUrlFromThreadKey: C,
            goToCreateNewThreadMobileRoute: R,
            goToFeed: D,
            goToMessageSettings: $,
            goToNullState: v,
            goToPageWithUrl: w,
            goToPartnershipInbox: N,
            openHiddenRequests: I,
            openInbox: p,
            openPendingInbox: E,
            openTabOrInbox: y
        }, e[25] = R, e[26] = D, e[27] = $, e[28] = v, e[29] = w, e[30] = N, e[31] = I, e[32] = p, e[33] = E, e[34] = y, e[35] = A) : A = e[35], A
    }

    function C(e, t) {
        return g(e)
    }

    function b(e, t) {
        var n = o("react-compiler-runtime").c(7),
            r = o("useGetStableCometRouterDispatcher").useGetStableCometRouterDispatcher(),
            a;
        n[0] !== t ? (a = o("LSMessagingThreadTypeUtil").isPartnership(t), n[0] = t, n[1] = a) : a = n[1];
        var i = a,
            l, s;
        n[2] !== r || n[3] !== i || n[4] !== e ? (l = function() {
            var t = r();
            (c || (c = o("JSScheduler"))).scheduleSpeculativeCallback(function() {
                if (t != null)
                    if (i) {
                        t.prefetchRouteDefinition(h(e));
                        return
                    } else {
                        t.prefetchRouteDefinition(g(e));
                        return
                    }
            })
        }, s = [r, e, i], n[2] = r, n[3] = i, n[4] = e, n[5] = l, n[6] = s) : (l = n[5], s = n[6]), p(l, s)
    }
    l.useIGDNavigation = y, l.usePreloadRoute = b
}), 98)