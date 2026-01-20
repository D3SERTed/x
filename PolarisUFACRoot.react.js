__d("PolarisUFACRoot.react", ["IGDSBox.react", "IGDSSpinner.react", "IGWebBloksApp", "PolarisChallengeShell.react", "PolarisIGTheme.react", "PolarisPageMetadata.react", "react", "react-compiler-runtime", "useIXTXfacUniversalTriggerCDSDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useMemo,
        m = u.useState;

    function p(e) {
        var t = e.input,
            n = r("useIXTXfacUniversalTriggerCDSDialog")(t),
            o = n[0];
        return o({}), null
    }

    function _() {
        var e = o("react-compiler-runtime").c(5),
            t = m(null),
            n = t[0],
            r = t[1],
            a;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = function(t, n, o, a, i, l) {
            return r({
                enrollment_id: n != null ? n : "",
                trigger_event_type: a,
                xfac_appeal_type: i,
                xfac_config: l,
                xfac_interop_dismiss_flow_for_xfac_challenges: !0
            })
        }, e[0] = a) : a = e[0];
        var i = a,
            l;
        e[1] !== n ? (l = n ? s.jsx(p, {
            input: n
        }) : null, e[1] = n, e[2] = l) : l = e[2];
        var u = l,
            c;
        return e[3] !== u ? (c = [u, i], e[3] = u, e[4] = c) : c = e[4], c
    }
    var f = "UFAC";

    function g(e) {
        var t = o("react-compiler-runtime").c(15),
            n = e.props,
            a = n.routeProps,
            i = a.enable_bloks_shell,
            l = _(),
            u = l[0],
            c = l[1],
            d;
        t[0] !== c ? (d = {
            "ig.action.authenticity.OpenIXTXFACDialog": c
        }, t[0] = c, t[1] = d) : d = t[1];
        var m = d,
            p;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (p = s.jsx(r("IGDSBox.react"), {
            height: 500,
            position: "relative",
            children: s.jsx(r("IGDSSpinner.react"), {
                position: "absolute"
            })
        }), t[2] = p) : p = t[2];
        var g = p,
            h;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (h = {}, t[3] = h) : h = t[3];
        var y;
        t[4] !== m ? (y = s.jsx(r("IGWebBloksApp"), {
            actionOverrides: m,
            appId: "com.bloks.www.checkpoint.ufac.controller",
            loadingFallback: g,
            params: h
        }), t[4] = m, t[5] = y) : y = t[5];
        var C = y;
        if (i) {
            var b, v;
            t[6] === Symbol.for("react.memo_cache_sentinel") ? (b = {
                className: "xvbhtw8 x78zum5 xdt5ytf x1iyjqo2"
            }, v = s.jsx(r("PolarisPageMetadata.react"), {
                id: f
            }), t[6] = b, t[7] = v) : (b = t[6], v = t[7]);
            var S;
            return t[8] !== C || t[9] !== u ? (S = s.jsx(o("PolarisIGTheme.react").IGThemeProvider, {
                children: s.jsxs("div", babelHelpers.extends({}, b, {
                    children: [v, u, C]
                }))
            }), t[8] = C, t[9] = u, t[10] = S) : S = t[10], S
        } else {
            var R;
            t[11] === Symbol.for("react.memo_cache_sentinel") ? (R = s.jsx(r("PolarisPageMetadata.react"), {
                id: f
            }), t[11] = R) : R = t[11];
            var L;
            return t[12] !== C || t[13] !== u ? (L = s.jsx("div", {
                children: s.jsxs(r("PolarisChallengeShell.react"), {
                    customizedButton: null,
                    hideLanguageSwitcher: !0,
                    hideMobileBackButton: !0,
                    hideMobileHeader: !1,
                    hideSwitchAccountsButton: !0,
                    showDesktopNavLogoutLink: !0,
                    showDesktopResetButton: !1,
                    showDesktopRewindButton: !1,
                    showMobileLogoutButton: !0,
                    step: "",
                    children: [R, u, C]
                })
            }), t[12] = C, t[13] = u, t[14] = L) : L = t[14], L
        }
    }
    l.default = g
}), 98)