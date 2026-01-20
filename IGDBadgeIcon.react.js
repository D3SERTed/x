__d("IGDBadgeIcon.react", ["fbt", "CometErrorBoundary.react", "CometPlaceholder.react", "HeroInteractionIgnoreWithDiv.react", "IGDBadgeIconImpressionLoggingWrapper.react", "IGDSDirectFilledIcon.react", "IGDSDirectOutlineIcon.react", "InstagramODS", "InteractionTracing", "PolarisDirectActionGetInteropStatus", "PolarisDirectLogger", "PolarisDirectNavItemBadge.react", "PolarisDirectStringHelpers", "PolarisNavigationActionConstants", "PolarisNavigationItem.react", "PolarisNavigationStrings", "PolarisReactRedux.react", "PolarisRoutes", "PolarisUA", "cr:19722", "cr:19723", "cr:20168", "cr:20169", "deferredLoadComponent", "polarisNavigationSelectors", "react", "react-compiler-runtime", "requireDeferred", "useGetMostRecentActiveChatTab.react", "useIGDMailboxIsSynced", "useIGDUnreadBadgeCountUpdates", "usePolarisDirectFeatures"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = ["hasOpenSubpanel", "hasPadding", "isActivityModalOpen", "isOnDirectPage", "location", "modalOpen", "onClick", "productAttribution"],
        u = ["isActivityModalOpen", "location"],
        c, d = c || (c = o("react")),
        m = c,
        p = m.memo,
        _ = m.useCallback,
        f = m.useEffect,
        g = m.useRef,
        h = m.useState,
        y = r("deferredLoadComponent")(r("requireDeferred")("IGDPageSetup.react").__setRef("IGDBadgeIcon.react")),
        C = s._( /*BTDS*/ "Messages"),
        b = s._( /*BTDS*/ "Messenger"),
        v = s._( /*BTDS*/ "Direct");

    function S(t) {
        var a = o("react-compiler-runtime").c(33),
            l, s, u, c, m, p, _, g;
        if (a[0] !== t) {
            var y = t.hasOpenSubpanel,
                S = t.hasPadding,
                R = t.isActivityModalOpen,
                E = t.isOnDirectPage,
                k = t.location,
                I = t.modalOpen,
                T = t.onClick,
                D = t.productAttribution,
                x = babelHelpers.objectWithoutPropertiesLoose(t, e);
            c = y, m = S, p = R, _ = E, g = I, s = T, u = D, l = x, a[0] = t, a[1] = l, a[2] = s, a[3] = u, a[4] = c, a[5] = m, a[6] = p, a[7] = _, a[8] = g
        } else l = a[1], s = a[2], u = a[3], c = a[4], m = a[5], p = a[6], _ = a[7], g = a[8];
        var $ = c === void 0 ? !1 : c,
            P = m === void 0 ? !0 : m,
            N = p === void 0 ? !1 : p,
            M = _ === void 0 ? !1 : _,
            w = g === void 0 ? !1 : g,
            A = o("PolarisReactRedux.react").useDispatch(),
            F = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsDesktopNavMenuOpen),
            O = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsDirectDropdownOpen),
            B = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsLiveCreationModalOpen),
            W = h(0),
            q = W[0],
            U = W[1],
            V = r("usePolarisDirectFeatures")(),
            H = V.hasMessagingRedesign,
            G = r("useGetMostRecentActiveChatTab.react")(),
            z = G != null ? o("PolarisRoutes").DIRECT_THREADS + G.threadKey : o("PolarisRoutes").DIRECT_INBOX,
            j, K;
        a[9] !== A ? (j = function() {
            A(o("PolarisDirectActionGetInteropStatus").getInteropStatus())
        }, K = [A], a[9] = A, a[10] = j, a[11] = K) : (j = a[10], K = a[11]), f(j, K);
        var Q;
        a[12] !== s || a[13] !== q ? (Q = function() {
            s && s(), o("PolarisUA").isDesktop() && r("InstagramODS").incr("web.navigation.click.desktop.direct"), o("PolarisDirectLogger").DirectLogger.logDirectEvent("DirectBadgeIcon", "badge_click", {
                has_count: q > 0,
                unseen_count: q
            })
        }, a[12] = s, a[13] = q, a[14] = Q) : Q = a[14];
        var X = Q,
            Y;
        a[15] !== H || a[16] !== l ? (Y = n("cr:19722") != null ? d.jsx(n("cr:19722"), babelHelpers.extends({
            alt: C
        }, l)) : H ? n("cr:20168") && d.jsx(n("cr:20168"), babelHelpers.extends({
            alt: b
        }, l)) : d.jsx(r("IGDSDirectFilledIcon.react"), babelHelpers.extends({
            alt: v
        }, l)), a[15] = H, a[16] = l, a[17] = Y) : Y = a[17];
        var J = Y,
            Z;
        a[18] !== H || a[19] !== l ? (Z = n("cr:19723") != null ? d.jsx(n("cr:19723"), babelHelpers.extends({
            alt: C
        }, l)) : H ? n("cr:20169") && d.jsx(n("cr:20169"), babelHelpers.extends({
            alt: b
        }, l)) : d.jsx(r("IGDSDirectOutlineIcon.react"), babelHelpers.extends({
            alt: v
        }, l)), a[18] = H, a[19] = l, a[20] = Z) : Z = a[20];
        var ee = Z,
            te = !N && !F && !B && (M || O || w),
            ne = te ? J : ee,
            re;
        a[21] === Symbol.for("react.memo_cache_sentinel") ? (re = d.jsx(r("CometErrorBoundary.react"), {
            children: d.jsx(r("CometPlaceholder.react"), {
                fallback: null,
                name: i.id,
                children: d.jsx(L, {
                    setUnseenCount: U
                })
            })
        }), a[21] = re) : re = a[21];
        var oe = re,
            ae;
        a[22] !== q ? (ae = o("PolarisDirectStringHelpers").getBadgeNotificationAltText(q), a[22] = q, a[23] = ae) : ae = a[23];
        var ie;
        return a[24] !== z || a[25] !== X || a[26] !== $ || a[27] !== P || a[28] !== ne || a[29] !== te || a[30] !== u || a[31] !== ae ? (ie = d.jsx(r("PolarisNavigationItem.react"), {
            "aria-label": ae,
            badge: oe,
            hasOpenSubpanel: $,
            hasPadding: P,
            href: z,
            icon: ne,
            isActive: te,
            label: o("PolarisNavigationStrings").MESSAGES_TEXT,
            onClick: X,
            productAttribution: u,
            section: o("PolarisNavigationActionConstants").NAVIGATION_SECTION_DIRECT
        }), a[24] = z, a[25] = X, a[26] = $, a[27] = P, a[28] = ne, a[29] = te, a[30] = u, a[31] = ae, a[32] = ie) : ie = a[32], ie
    }
    var R = p(S);

    function L(e) {
        var t = o("react-compiler-runtime").c(2),
            n = e.setUnseenCount,
            r;
        return t[0] !== n ? (r = d.jsx(y, {
            disableRouteProvider: !0,
            placeholder: null,
            shouldUseDeferredLoadingStrategy: !0,
            threadDisplayType: "Inbox",
            children: d.jsx(E, {
                setUnseenCount: n
            })
        }), t[0] = n, t[1] = r) : r = t[1], r
    }

    function E(e) {
        var t = o("react-compiler-runtime").c(8),
            n = e.setUnseenCount,
            a = r("useIGDUnreadBadgeCountUpdates")(),
            i = r("useIGDMailboxIsSynced")() && a != null ? a : 0,
            l = g(i),
            s, u;
        t[0] !== n || t[1] !== i ? (s = function() {
            n(i), i > 0 && r("InteractionTracing").getPendingInteractions().forEach(function(e) {
                e.addAnnotationInt("direct_badge_unseen_count", i)
            })
        }, u = [i, n], t[0] = n, t[1] = i, t[2] = s, t[3] = u) : (s = t[2], u = t[3]), f(s, u);
        var c, m;
        t[4] === Symbol.for("react.memo_cache_sentinel") ? (c = function() {
            o("PolarisDirectLogger").DirectLogger.logDirectEvent("DirectBadgeIcon", "badge_impression", {
                has_count: l.current > 0,
                unseen_count: l.current
            })
        }, m = [l], t[4] = c, t[5] = m) : (c = t[4], m = t[5]), f(c, m);
        var p = i < 9 ? String(i) : "9+",
            _ = i > 0 ? p : void 0,
            h;
        return t[6] !== _ ? (h = d.jsx(r("PolarisDirectNavItemBadge.react"), {
            badgeText: _
        }), t[6] = _, t[7] = h) : h = t[7], h
    }

    function k(e) {
        var t = o("react-compiler-runtime").c(11),
            n, a, i;
        t[0] !== e ? (i = e.isActivityModalOpen, a = e.location, n = babelHelpers.objectWithoutPropertiesLoose(e, u), t[0] = e, t[1] = n, t[2] = a, t[3] = i) : (n = t[1], a = t[2], i = t[3]);
        var l = i === void 0 ? !1 : i,
            s;
        t[4] !== a.pathname ? (s = a.pathname.startsWith("/direct/") && (a.pathname === o("PolarisRoutes").DIRECT_INBOX || a.pathname === o("PolarisRoutes").DIRECT_INBOX_GENERAL || a.pathname === o("PolarisRoutes").DIRECT_NEW || a.pathname === o("PolarisRoutes").DIRECT_REQUESTS || a.pathname.startsWith(o("PolarisRoutes").DIRECT_THREADS)), t[4] = a.pathname, t[5] = s) : s = t[5];
        var c = s,
            m;
        return t[6] !== n || t[7] !== l || t[8] !== c || t[9] !== a ? (m = d.jsx(r("HeroInteractionIgnoreWithDiv.react"), {
            children: d.jsx(r("IGDBadgeIconImpressionLoggingWrapper.react"), {
                children: d.jsx(R, babelHelpers.extends({
                    isActivityModalOpen: l,
                    isOnDirectPage: c,
                    location: a
                }, n))
            })
        }), t[6] = n, t[7] = l, t[8] = c, t[9] = a, t[10] = m) : m = t[10], m
    }
    l.default = k
}), 226)