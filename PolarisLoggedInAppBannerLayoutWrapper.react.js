__d("PolarisLoggedInAppBannerLayoutWrapper.react", ["fbt", "CometRouteURL", "IGDSButton.react", "IGDSLink.react", "PolarisConfig", "PolarisDismissEntry", "PolarisIsLoggedIn", "PolarisLoginLogger", "PolarisLogoutActions", "PolarisReactRedux.react", "PolarisUA", "PolarisWebStorage", "react", "react-compiler-runtime", "useIGDSToaster", "usePolarisPageID", "usePolarisViewer"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useEffect;

    function d(e) {
        var t = o("react-compiler-runtime").c(20),
            n = e.children,
            a = o("CometRouteURL").useRouteURLParams(),
            i = r("useIGDSToaster")(),
            l = i.add,
            d = r("usePolarisViewer")(),
            m;
        if (t[0] === Symbol.for("react.memo_cache_sentinel")) {
            var p;
            m = (p = r("PolarisWebStorage").getSessionStorage()) == null ? void 0 : p.getItem("shownAutoLoginToast"), t[0] = m
        } else m = t[0];
        var _ = m,
            f = o("PolarisReactRedux.react").useDispatch(),
            g;
        t[1] !== l || t[2] !== f || t[3] !== (a == null ? void 0 : a.almsg) || t[4] !== (a == null ? void 0 : a.entrypoint) || t[5] !== (a == null ? void 0 : a.showAutoLoginToast) || t[6] !== (d == null ? void 0 : d.id) || t[7] !== (d == null ? void 0 : d.username) ? (g = function() {
            var e, t, n = (e = a == null ? void 0 : a.showAutoLoginToast) != null ? e : !1,
                i = (a == null ? void 0 : a.almsg) === "ias",
                c = d == null ? void 0 : d.username;
            if (!(!(n || i) || c == null || _ === "true")) {
                var m = function() {
                        f(o("PolarisLogoutActions").logout({
                            source: "in_app_signal_auto_login",
                            viewerId: d == null ? void 0 : d.id
                        }))
                    },
                    p = n ? {
                        actionComponent: u.jsx(r("IGDSLink.react"), {
                            color: "secondaryText",
                            href: "https://www.meta.com/help/connected-experiences/switch-between-profiles/",
                            children: s._( /*BTDS*/ "Learn more")
                        }),
                        message: s._( /*BTDS*/ "Logged into {userName}.", [s._param("userName", c)]),
                        target: "bottom"
                    } : {
                        actionComponent: u.jsx(r("IGDSButton.react"), {
                            display: "block",
                            label: s._( /*BTDS*/ "Log out"),
                            onClick: m,
                            variant: "primary_link"
                        }),
                        message: s._( /*BTDS*/ "{userName}, we logged you into Instagram because you previously saved your login info.", [s._param("userName", c)]),
                        target: "bottom"
                    },
                    g = (a == null ? void 0 : a.entrypoint) === "ig_profile_on_fb";
                (i || g) && o("PolarisLoginLogger").logLoginEvent({
                    event_name: "auto_login_toast_impression",
                    login_source: i ? "in_app_signal_auto_login" : "FXIABAutoLoginPage"
                }), l(p, {
                    duration: 4e3
                }), (t = r("PolarisWebStorage").getSessionStorage()) == null || t.setItem("shownAutoLoginToast", "true")
            }
        }, t[1] = l, t[2] = f, t[3] = a == null ? void 0 : a.almsg, t[4] = a == null ? void 0 : a.entrypoint, t[5] = a == null ? void 0 : a.showAutoLoginToast, t[6] = d == null ? void 0 : d.id, t[7] = d == null ? void 0 : d.username, t[8] = g) : g = t[8];
        var h = a == null ? void 0 : a.showAutoLoginToast,
            y = a == null ? void 0 : a.almsg,
            C = a == null ? void 0 : a.entrypoint,
            b = d == null ? void 0 : d.username,
            v = d == null ? void 0 : d.id,
            S;
        t[9] !== l || t[10] !== f || t[11] !== h || t[12] !== y || t[13] !== C || t[14] !== b || t[15] !== v ? (S = [l, f, h, y, C, _, b, v], t[9] = l, t[10] = f, t[11] = h, t[12] = y, t[13] = C, t[14] = b, t[15] = v, t[16] = S) : S = t[16], c(g, S);
        var R = r("usePolarisPageID")();
        if (o("PolarisUA").isMobile() && o("PolarisConfig").probablyHasApp() && o("PolarisIsLoggedIn").isLoggedIn() && !o("PolarisDismissEntry").isDismissed(o("PolarisDismissEntry").USE_THE_APP_LI_BANNER) && (R === "ActivityFeedPage" || R === "postPage")) {
            var L;
            t[17] === Symbol.for("react.memo_cache_sentinel") ? (L = {
                className: "x14ler8"
            }, t[17] = L) : L = t[17];
            var E;
            return t[18] !== n ? (E = u.jsx("div", babelHelpers.extends({}, L, {
                children: n
            })), t[18] = n, t[19] = E) : E = t[19], E
        }
        return n
    }
    l.default = d
}), 226)