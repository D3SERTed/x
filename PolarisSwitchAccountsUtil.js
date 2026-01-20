__d("PolarisSwitchAccountsUtil", ["$InternalEnum", "IGDSBox.react", "PolarisAuthFormCard.react", "PolarisFBConnectHelpers", "PolarisOneTapLoginStorage", "PolarisReactRedux.react", "react", "react-compiler-runtime", "usePolarisViewer"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = n("$InternalEnum")({
            CURRENT: "current",
            ONE_TAP: "one_tap",
            FB_CONNECTED: "fb_connected",
            IG_CONNECTED: "ig_connected"
        }),
        c = "accountSwitcherModal",
        d = "XE_SWITCHER_ACCOUNT_EMPTY_ID";

    function m() {
        var e, t, n, a = o("react-compiler-runtime").c(9),
            i = r("usePolarisViewer")(),
            l = g(),
            s = l.fbConnectedUsers,
            c = l.igConnectedUsers,
            d = l.oneTapUserIds;
        if (!i) {
            var m;
            return a[0] === Symbol.for("react.memo_cache_sentinel") ? (m = [], a[0] = m) : m = a[0], m
        }
        var h = (e = i.id) != null ? e : "",
            y = (t = i.profilePictureUrl) != null ? t : "",
            C = (n = i.username) != null ? n : "";
        if (h === "" || y === "" || C === "") {
            var b;
            return a[1] === Symbol.for("react.memo_cache_sentinel") ? (b = [], a[1] = b) : b = a[1], b
        }
        var v;
        if (a[2] !== y || a[3] !== h || a[4] !== C || a[5] !== s || a[6] !== c || a[7] !== d) {
            var S, R, L, E = {
                profilePicUrl: y,
                source: u.CURRENT,
                userId: h,
                username: C
            };
            v = [E];
            var k = o("PolarisOneTapLoginStorage").getLoginNonces(),
                I = s == null ? void 0 : s.map(_);
            (S = v).push.apply(S, I);
            var T = d == null ? void 0 : d.map(function(e) {
                var t = k[e],
                    n = t.profilePicUrl,
                    r = t.username;
                return {
                    profilePicUrl: n,
                    source: u.ONE_TAP,
                    userId: e,
                    username: r
                }
            }).filter(function(e) {
                return !f(e, I)
            });
            (R = v).push.apply(R, T);
            var D = c == null ? void 0 : c.map(p).filter(function(e) {
                return !f(e, T) && !f(e, I)
            });
            (L = v).push.apply(L, D), a[2] = y, a[3] = h, a[4] = C, a[5] = s, a[6] = c, a[7] = d, a[8] = v
        } else v = a[8];
        return v
    }

    function p(e) {
        return {
            profilePicUrl: e.profilePictureUrl,
            source: u.IG_CONNECTED,
            userId: d,
            username: e.username
        }
    }

    function _(e) {
        return {
            profilePicUrl: e.profilePictureUrl,
            source: u.FB_CONNECTED,
            userId: d,
            username: e.username
        }
    }

    function f(e, t) {
        return t.some(function(t) {
            return e.username === t.username
        })
    }

    function g() {
        var e, t, n, a, i = o("react-compiler-runtime").c(7),
            l = r("usePolarisViewer")(),
            s = (e = (t = o("PolarisReactRedux.react").useSelector(y)) == null ? void 0 : t.filter(function(e) {
                return e.username !== (l == null ? void 0 : l.username) && o("PolarisFBConnectHelpers").isFBCUnique(e.username)
            })) != null ? e : [],
            u = (n = (a = o("PolarisReactRedux.react").useSelector(h)) == null ? void 0 : a.filter(function(e) {
                return e.username !== (l == null ? void 0 : l.username) && o("PolarisFBConnectHelpers").isFBCUnique(e.username) && (!s || !s.some(function(t) {
                    return t.username === e.username
                }))
            })) != null ? n : [],
            c;
        if (i[0] === Symbol.for("react.memo_cache_sentinel")) {
            var d = o("PolarisOneTapLoginStorage").getLoginNonces();
            c = Object.keys(d), i[0] = c
        } else c = i[0];
        var m;
        i[1] !== (l == null ? void 0 : l.id) ? (m = c.filter(function(e) {
            return e !== (l == null ? void 0 : l.id)
        }), i[1] = l == null ? void 0 : l.id, i[2] = m) : m = i[2];
        var p = m,
            _;
        return i[3] !== s || i[4] !== u || i[5] !== p ? (_ = {
            fbConnectedUsers: s,
            igConnectedUsers: u,
            oneTapUserIds: p
        }, i[3] = s, i[4] = u, i[5] = p, i[6] = _) : _ = i[6], _
    }

    function h(e) {
        return e.fxSSO.igProfiles
    }

    function y(e) {
        return e.fb.igProfiles
    }

    function C() {
        return s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            maxHeight: 800,
            overflow: "auto",
            position: "relative",
            children: s.jsx(r("PolarisAuthFormCard.react"), {
                hideAppUpsells: !0,
                hideBorder: !0,
                pageIdentifier: c,
                style: "modal",
                useMobileFooterPadding: !1
            })
        })
    }
    C.displayName = C.name + " [from " + i.id + "]", l.XESwitcherAccountSource = u, l.XE_SWITCHER_ACCOUNT_EMPTY_ID = d, l.useXESwitcherIgAccounts = m, l.useIgSwitcherAccounts = g, l.getSwitcherLoginForm = C
}), 98)