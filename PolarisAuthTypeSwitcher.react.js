__d("PolarisAuthTypeSwitcher.react", ["fbt", "IGDSBox.react", "IGDSButton.react", "IGDSTextVariants.react", "PolarisAuthActionConstants", "PolarisAuthActions", "PolarisAuthConstants", "PolarisAuthLimitedRegistrationHelpers", "PolarisAuthStrings", "PolarisFastLink.react", "PolarisLinkBuilder", "PolarisLoggedOutCtaClickLogger", "PolarisLoggedOutUpsellExposureV2", "PolarisLoginLogger", "PolarisMultiSignupTypes", "PolarisOneTapLogin", "PolarisOneTapLoginStorage", "PolarisReactRedux.react", "PolarisRoutes", "PolarisSignupActions", "PolarisTooManyAccountsDialog.react", "PolarisUA", "XPolarisLoginControllerRouteBuilder", "XPolarisMultiStepSignupControllerRouteBuilder", "react", "react-compiler-runtime", "usePolarisOneTapLoginEditModeState", "usePolarisPageID"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useCallback,
        m = c.useState,
        p = o("PolarisAuthLimitedRegistrationHelpers").hasRestrictedRegistration();

    function _(e) {
        var t = o("react-compiler-runtime").c(17),
            n = e.className,
            a = e.fromLoggedOutDialog,
            i = e.onClick,
            l = a === void 0 ? !1 : a,
            c = o("PolarisReactRedux.react").useDispatch(),
            d = r("usePolarisPageID")(),
            m;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (m = u.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
            color: "primaryButton",
            children: s._( /*BTDS*/ "Sign up")
        }), t[0] = m) : m = t[0];
        var _ = m,
            f;
        t[1] !== c || t[2] !== l || t[3] !== i || t[4] !== d ? (f = function() {
            return o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("signup", l ? "auth_form_dialog" : "auth_form", d), o("PolarisLoginLogger").logLoginEvent({
                event_flow: "login_manual",
                event_name: "sign_up_button_clicked"
            }), p && c(o("PolarisSignupActions").setShowRegulatoryConsentModal()), i
        }, t[1] = c, t[2] = l, t[3] = i, t[4] = d, t[5] = f) : f = t[5];
        var g = f,
            h;
        t[6] !== d ? (h = function() {
            if (o("PolarisUA").isMobile() && !p) return r("XPolarisMultiStepSignupControllerRouteBuilder").buildUri({
                step_name: o("PolarisMultiSignupTypes").getFirstStep()
            }).toString();
            if (!o("PolarisUA").isMobile() && !p || d !== "unifiedHome") return o("PolarisRoutes").EMAIL_SIGNUP_PATH
        }, t[6] = d, t[7] = h) : h = t[7];
        var y = h,
            C;
        t[8] === Symbol.for("react.memo_cache_sentinel") ? (C = s._( /*BTDS*/ "Don't have an account?"), t[8] = C) : C = t[8];
        var b;
        t[9] !== y ? (b = y(), t[9] = y, t[10] = b) : b = t[10];
        var v;
        t[11] !== g || t[12] !== b ? (v = u.jsx(r("PolarisFastLink.react"), {
            "data-testid": void 0,
            href: b,
            onClick: g,
            prefetchQueriesOnMount_I_KNOW_WHAT_IM_DOING: r("PolarisLoggedOutUpsellExposureV2").xplatform.enable_faster_nav_for_cta,
            preloadCodeOnMount: r("PolarisLoggedOutUpsellExposureV2").xplatform.enable_faster_nav_for_cta,
            children: _
        }), t[11] = g, t[12] = b, t[13] = v) : v = t[13];
        var S;
        return t[14] !== n || t[15] !== v ? (S = u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
            color: "secondaryText",
            textAlign: "auto",
            children: u.jsxs("p", {
                className: n,
                children: [C, " ", v]
            })
        }), t[14] = n, t[15] = v, t[16] = S) : S = t[16], S
    }

    function f(e) {
        var t = o("react-compiler-runtime").c(11),
            n = e.className,
            a = e.fromLoggedOutDialog,
            i = e.onClick,
            l = a === void 0 ? !1 : a,
            c = r("usePolarisPageID")(),
            d;
        t[0] !== l || t[1] !== i || t[2] !== c ? (d = function() {
            return o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("login", l ? "auth_form_dialog" : "auth_form", c), i
        }, t[0] = l, t[1] = i, t[2] = c, t[3] = d) : d = t[3];
        var m = d,
            p;
        t[4] === Symbol.for("react.memo_cache_sentinel") ? (p = u.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
            color: "primaryButton",
            children: s._( /*BTDS*/ "Log in")
        }), t[4] = p) : p = t[4];
        var _ = p,
            f;
        if (t[5] !== m) {
            var g;
            t[7] === Symbol.for("react.memo_cache_sentinel") ? (g = o("PolarisLinkBuilder").buildLoginLink("", {
                source: "auth_switcher"
            }), t[7] = g) : g = t[7], f = s._( /*BTDS*/ "Have an account? {link that reads Log in}", [s._param("link that reads Log in", u.jsx(r("PolarisFastLink.react"), {
                "data-testid": void 0,
                href: g,
                onClick: m,
                children: _
            }))]), t[5] = m, t[6] = f
        } else f = t[6];
        var h;
        return t[8] !== n || t[9] !== f ? (h = u.jsx("p", {
            className: n,
            children: f
        }), t[8] = n, t[9] = f, t[10] = h) : h = t[10], h
    }

    function g(e) {
        var t = o("react-compiler-runtime").c(34),
            n = e.onSwitchAuthType,
            a = e.pageType,
            i = o("PolarisReactRedux.react").useDispatch(),
            l = r("usePolarisPageID")(),
            c = r("usePolarisOneTapLoginEditModeState")(),
            d = c[0],
            _ = c[1],
            f = m(!1),
            g = f[0],
            h = f[1],
            y;
        t[0] !== n ? (y = function() {
            o("PolarisOneTapLogin").hasMaxOneTapNonces() ? (h(!0), o("PolarisLoginLogger").logLoginEvent({
                event_name: "one_tap_login_switch_account_too_many_accounts",
                login_type: "device_based_login"
            })) : (n(o("PolarisAuthActionConstants").AUTH.login), o("PolarisLoginLogger").logLoginEvent({
                event_flow: "aymh",
                event_name: "one_tap_login_switch_account_click",
                login_type: "device_based_login"
            }))
        }, t[0] = n, t[1] = y) : y = t[1];
        var C = y,
            b;
        t[2] !== d || t[3] !== _ ? (b = function() {
            _(!d)
        }, t[2] = d, t[3] = _, t[4] = b) : b = t[4];
        var v = b,
            S;
        t[5] !== l ? (S = function() {
            if (!(p && l === "unifiedHome")) return o("PolarisUA").isMobile() ? r("XPolarisMultiStepSignupControllerRouteBuilder").buildUri({
                step_name: o("PolarisMultiSignupTypes").getFirstStep()
            }).toString() : o("PolarisRoutes").EMAIL_SIGNUP_PATH
        }, t[5] = l, t[6] = S) : S = t[6];
        var R = S,
            L;
        if (t[7] !== i || t[8] !== R || t[9] !== C || t[10] !== n || t[11] !== a) {
            var E;
            t[13] !== a ? (E = o("PolarisOneTapLogin").hasMaxOneTapNonces() ? void 0 : a === o("PolarisAuthConstants").AuthPageType.Signup ? r("XPolarisLoginControllerRouteBuilder").buildURL({}) : void 0, t[13] = a, t[14] = E) : E = t[14];
            var k;
            t[15] === Symbol.for("react.memo_cache_sentinel") ? (k = s._( /*BTDS*/ "Switch accounts"), t[15] = k) : k = t[15];
            var I;
            t[16] !== C || t[17] !== E ? (I = u.jsx(r("IGDSButton.react"), {
                display: "block",
                href: E,
                label: k,
                onClick: C,
                variant: "primary_link"
            }), t[16] = C, t[17] = E, t[18] = I) : I = t[18];
            var T;
            t[19] !== R ? (T = R(), t[19] = R, t[20] = T) : T = t[20];
            var D;
            t[21] === Symbol.for("react.memo_cache_sentinel") ? (D = s._( /*BTDS*/ "Sign Up"), t[21] = D) : D = t[21];
            var x;
            t[22] !== i || t[23] !== n ? (x = function() {
                if (p) {
                    i(o("PolarisSignupActions").setShowRegulatoryConsentModal());
                    return
                }
                n(o("PolarisAuthActionConstants").AUTH.signup), o("PolarisLoginLogger").logLoginEvent({
                    event_flow: "aymh",
                    event_name: "one_tap_login_signup_click",
                    login_type: "device_based_login"
                })
            }, t[22] = i, t[23] = n, t[24] = x) : x = t[24];
            var $;
            t[25] !== x || t[26] !== T ? ($ = u.jsx(r("IGDSButton.react"), {
                display: "block",
                href: T,
                label: D,
                onClick: x,
                variant: "primary_link"
            }), t[25] = x, t[26] = T, t[27] = $) : $ = t[27], L = u.jsx("div", {
                children: s._( /*BTDS*/ "{link that reads Switch Accounts} or {link that reads sign up}", [s._param("link that reads Switch Accounts", I), s._param("link that reads sign up", $)])
            }), t[7] = i, t[8] = R, t[9] = C, t[10] = n, t[11] = a, t[12] = L
        } else L = t[12];
        var P;
        t[28] !== v || t[29] !== g ? (P = g && u.jsx(r("PolarisTooManyAccountsDialog.react"), {
            onClose: function() {
                return h(!1)
            },
            onConfirm: function() {
                v(), h(!1)
            }
        }), t[28] = v, t[29] = g, t[30] = P) : P = t[30];
        var N;
        return t[31] !== L || t[32] !== P ? (N = u.jsxs(u.Fragment, {
            children: [L, P]
        }), t[31] = L, t[32] = P, t[33] = N) : N = t[33], N
    }

    function h(e) {
        var t = o("react-compiler-runtime").c(41),
            n = e.authType,
            a = e.className,
            i = e.fromLoggedOutDialog,
            l = e.loggedInFBUser,
            s = e.onNavigate,
            c = e.onSwitchAuthType,
            d = e.pageType,
            m = e.primary,
            p = i === void 0 ? !1 : i;
        if (n === o("PolarisAuthActionConstants").AUTH.fbLogin || n === o("PolarisAuthActionConstants").AUTH.fbAccountPicker || n === o("PolarisAuthActionConstants").AUTH.oneTapLogin) {
            var h, y;
            if (t[0] !== n || t[1] !== a) {
                var C, b = o("PolarisOneTapLoginStorage").getLoginNonces();
                if (n === o("PolarisAuthActionConstants").AUTH.oneTapLogin && Object.values(b).length === 1) {
                    var v = Object.keys(b)[0];
                    C = b[v].username
                }
                h = a, y = C != null && u.jsx(r("IGDSBox.react"), {
                    alignItems: "center",
                    marginBottom: 1,
                    position: "relative",
                    children: o("PolarisAuthStrings").notUsernameText(C)
                }), t[0] = n, t[1] = a, t[2] = h, t[3] = y
            } else h = t[2], y = t[3];
            var S;
            t[4] !== c || t[5] !== d || t[6] !== m ? (S = u.jsx(g, {
                onSwitchAuthType: c,
                pageType: d,
                primary: m
            }), t[4] = c, t[5] = d, t[6] = m, t[7] = S) : S = t[7];
            var R;
            return t[8] !== h || t[9] !== y || t[10] !== S ? (R = u.jsxs("div", {
                className: h,
                children: [y, S]
            }), t[8] = h, t[9] = y, t[10] = S, t[11] = R) : R = t[11], R
        } else if (n === o("PolarisAuthActionConstants").AUTH.fbConnectV2 && l != null && l.profile_name != null) {
            var L;
            t[12] !== l.profile_name ? (L = o("PolarisAuthStrings").notUsernameText(l.profile_name.split(" ")[0]), t[12] = l.profile_name, t[13] = L) : L = t[13];
            var E;
            t[14] !== L ? (E = u.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                marginBottom: 1,
                position: "relative",
                children: L
            }), t[14] = L, t[15] = E) : E = t[15];
            var k;
            t[16] !== c || t[17] !== d || t[18] !== m ? (k = u.jsx(g, {
                onSwitchAuthType: c,
                pageType: d,
                primary: m
            }), t[16] = c, t[17] = d, t[18] = m, t[19] = k) : k = t[19];
            var I;
            return t[20] !== a || t[21] !== E || t[22] !== k ? (I = u.jsxs("div", {
                className: a,
                children: [E, k]
            }), t[20] = a, t[21] = E, t[22] = k, t[23] = I) : I = t[23], I
        } else if (n === o("PolarisAuthActionConstants").AUTH.login || n === o("PolarisAuthActionConstants").AUTH.none) {
            var T;
            t[24] !== s ? (T = function() {
                return s == null ? void 0 : s("signup")
            }, t[24] = s, t[25] = T) : T = t[25];
            var D;
            return t[26] !== a || t[27] !== p || t[28] !== T ? (D = u.jsx(_, {
                className: a,
                fromLoggedOutDialog: p,
                onClick: T
            }), t[26] = a, t[27] = p, t[28] = T, t[29] = D) : D = t[29], D
        } else if (n === o("PolarisAuthActionConstants").AUTH.signup) {
            var x;
            t[30] !== s ? (x = function() {
                return s == null ? void 0 : s("login")
            }, t[30] = s, t[31] = x) : x = t[31];
            var $;
            return t[32] !== a || t[33] !== p || t[34] !== x ? ($ = u.jsx(f, {
                className: a,
                fromLoggedOutDialog: p,
                onClick: x
            }), t[32] = a, t[33] = p, t[34] = x, t[35] = $) : $ = t[35], $
        } else if (o("PolarisUA").isMobile()) {
            var P;
            t[36] !== s ? (P = function() {
                return s == null ? void 0 : s("signup")
            }, t[36] = s, t[37] = P) : P = t[37];
            var N;
            return t[38] !== a || t[39] !== P ? (N = u.jsx(_, {
                className: a,
                onClick: P
            }), t[38] = a, t[39] = P, t[40] = N) : N = t[40], N
        }
        return null
    }

    function y(e) {
        var t = e.auth.authType;
        return {
            authType: t
        }
    }

    function C(e) {
        return {
            onSwitchAuthType: function(n) {
                e(o("PolarisAuthActions").switchAuthType(n))
            }
        }
    }
    var b = o("PolarisReactRedux.react").connect(y, C)(h);
    l.default = b
}), 226)