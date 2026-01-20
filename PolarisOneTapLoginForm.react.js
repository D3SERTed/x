__d("PolarisOneTapLoginForm.react", ["fbt", "CometPressable.react", "IGDSBox.react", "IGDSButton.react", "IGDSDivider.react", "IGDSXPanoFilledIcon.react", "PolarisAuthStrings", "PolarisAuthTypeSwitcher.react", "PolarisConfirmDialog.react", "PolarisGenericStrings", "PolarisIGCoreSVGIconButton.react", "PolarisLoginActionOneTapLogin", "PolarisLoginActionOneTapLoginRemove", "PolarisLoginLogger", "PolarisReactRedux.react", "PolarisUA", "PolarisUserAvatar.react", "emptyFunction", "react", "react-compiler-runtime", "usePolarisOneTapLoginEditModeState", "useSingleSimpleImpression"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useCallback,
        m = c.useState,
        p = s._( /*BTDS*/ "Manage Accounts"),
        _ = {
            account: {
                alignItems: "x6s0dn4",
                cursor: "x1ypdohk",
                display: "x78zum5",
                flexDirection: "x1q0g3np",
                flexGrow: "x1iyjqo2",
                fontWeight: "xwhw2v2",
                $$css: !0
            },
            multiContainer: {
                paddingBottom: "xx6bls6",
                paddingTop: "x7sb2j6",
                $$css: !0
            },
            root: {
                fontSize: "xvs91rp",
                fontWeight: "xz5fbns",
                maxWidth: "x1dc814f",
                width: "xh8yej3",
                $$css: !0
            }
        };

    function f(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.handleRemoveOneTapLoginDialogClose,
            a = e.handleRemoveOneTapLoginDialogConfirm,
            i = e.userId,
            l = e.username,
            c;
        t[0] !== l ? (c = s._( /*BTDS*/ "You'll need to enter your username and password the next time you log in as {username}", [s._param("username", l)]), t[0] = l, t[1] = c) : c = t[1];
        var d, m;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (d = s._( /*BTDS*/ "Cancel"), m = s._( /*BTDS*/ "Remove"), t[2] = d, t[3] = m) : (d = t[2], m = t[3]);
        var p;
        t[4] !== a || t[5] !== i ? (p = function() {
            return a(i)
        }, t[4] = a, t[5] = i, t[6] = p) : p = t[6];
        var _;
        t[7] === Symbol.for("react.memo_cache_sentinel") ? (_ = s._( /*BTDS*/ "Remove Account?"), t[7] = _) : _ = t[7];
        var f;
        return t[8] !== n || t[9] !== c || t[10] !== p ? (f = u.jsx(r("PolarisConfirmDialog.react"), {
            body: c,
            cancelLabel: d,
            confirmLabel: m,
            onClose: n,
            onConfirm: p,
            title: _
        }), t[8] = n, t[9] = c, t[10] = p, t[11] = f) : f = t[11], f
    }

    function g(e) {
        var t = o("react-compiler-runtime").c(33),
            n = e.fbConnectedUser,
            a = e.isLoginButtonDisabled,
            i = e.isLoginButtonLoading,
            l = e.onRequestFBLogin;
        if (!n || !l) return null;
        var s = n.fbUserID,
            c = n.profilePictureUrl,
            d = n.username,
            m = String(s),
            p;
        t[0] !== m || t[1] !== a ? (p = a(m), t[0] = m, t[1] = a, t[2] = p) : p = t[2];
        var f = p,
            g;
        t[3] !== m || t[4] !== i ? (g = i(m), t[3] = m, t[4] = i, t[5] = g) : g = t[5];
        var y = g,
            C;
        t[6] !== f || t[7] !== l || t[8] !== d ? (C = f ? r("emptyFunction") : function() {
            l(d)
        }, t[6] = f, t[7] = l, t[8] = d, t[9] = C) : C = t[9];
        var b;
        t[10] === Symbol.for("react.memo_cache_sentinel") ? (b = "x1w6pcvv x1kr3336 x1e5933n x8itksh x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x178xt8z x1lun4ml xso031l xpilrb4 xbmvrgn", t[10] = b) : b = t[10];
        var v;
        t[11] !== l || t[12] !== d ? (v = function() {
            return l(d)
        }, t[11] = l, t[12] = d, t[13] = v) : v = t[13];
        var S;
        t[14] !== c || t[15] !== v || t[16] !== d ? (S = u.jsx(r("PolarisUserAvatar.react"), {
            className: b,
            isLink: !1,
            onClick: v,
            profilePictureUrl: c,
            size: h,
            username: d
        }), t[14] = c, t[15] = v, t[16] = d, t[17] = S) : S = t[17];
        var R;
        t[18] === Symbol.for("react.memo_cache_sentinel") ? (R = {
            className: "x1qjc9v5 xdt5ytf x1iyjqo2 xs83m0k x6ikm8r x10wlt62 xlyipyv xuxw1ft"
        }, t[18] = R) : R = t[18];
        var L;
        t[19] !== d ? (L = u.jsx("div", babelHelpers.extends({}, R, {
            children: d
        })), t[19] = d, t[20] = L) : L = t[20];
        var E;
        t[21] !== l || t[22] !== d ? (E = function() {
            l(d)
        }, t[21] = l, t[22] = d, t[23] = E) : E = t[23];
        var k;
        t[24] !== f || t[25] !== y || t[26] !== E ? (k = u.jsx(r("IGDSBox.react"), {
            justifyContent: "end",
            children: u.jsx(r("IGDSButton.react"), {
                display: "block",
                isDisabled: f,
                isLoading: y,
                label: o("PolarisAuthStrings").LOG_IN_BUTTON_TEXT,
                onClick: E
            })
        }), t[24] = f, t[25] = y, t[26] = E, t[27] = k) : k = t[27];
        var I;
        return t[28] !== k || t[29] !== C || t[30] !== S || t[31] !== L ? (I = u.jsxs(r("CometPressable.react"), {
            onPress: C,
            role: "button",
            xstyle: _.account,
            children: [S, L, k]
        }), t[28] = k, t[29] = C, t[30] = S, t[31] = L, t[32] = I) : I = t[32], I
    }
    var h = 38,
        y = 86;

    function C(e) {
        var t = o("react-compiler-runtime").c(14),
            n = e.handleLoginClick,
            a = e.isSingleAccount,
            i = e.loginNonces,
            l = e.userId,
            s = i[l],
            c = s.nonce,
            d = s.profilePicUrl,
            m = s.username,
            p;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (p = {
            className: "x78zum5 xl56j7k"
        }, t[0] = p) : p = t[0];
        var _;
        t[1] !== a ? (_ = {
            0: "x1w6pcvv x1kr3336 x1e5933n x8itksh x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x178xt8z x1lun4ml xso031l xpilrb4 xbmvrgn",
            1: "x1w6pcvv x1kr3336 x1e5933n x8itksh x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x178xt8z x1lun4ml xso031l xpilrb4 x1xmf6yo x11t971q x1yztbdb xvc5jky"
        } [!!a << 0], t[1] = a, t[2] = _) : _ = t[2];
        var f;
        t[3] !== n || t[4] !== a || t[5] !== c || t[6] !== l ? (f = a ? function() {
            return n(l, c)
        } : void 0, t[3] = n, t[4] = a, t[5] = c, t[6] = l, t[7] = f) : f = t[7];
        var g = a ? y : h,
            C;
        return t[8] !== d || t[9] !== _ || t[10] !== f || t[11] !== g || t[12] !== m ? (C = u.jsx("div", babelHelpers.extends({}, p, {
            children: u.jsx(r("PolarisUserAvatar.react"), {
                className: _,
                isLink: !1,
                onClick: f,
                profilePictureUrl: d,
                size: g,
                username: m
            })
        })), t[8] = d, t[9] = _, t[10] = f, t[11] = g, t[12] = m, t[13] = C) : C = t[13], C
    }

    function b(e) {
        var t = o("react-compiler-runtime").c(39),
            n = e.editMode,
            a = e.handleLoginClick,
            i = e.handleRemoveAccountClick,
            l = e.isLoginButtonDisabled,
            s = e.isLoginButtonLoading,
            c = e.loginNonces,
            d = e.userId,
            m = c[d].nonce,
            p = c[d].username,
            f;
        t[0] !== l || t[1] !== d ? (f = l(d), t[0] = l, t[1] = d, t[2] = f) : f = t[2];
        var g = f,
            h;
        t[3] !== s || t[4] !== d ? (h = s(d), t[3] = s, t[4] = d, t[5] = h) : h = t[5];
        var y = h,
            b;
        t[6] !== n || t[7] !== a || t[8] !== g || t[9] !== m || t[10] !== d ? (b = n || g ? r("emptyFunction") : function() {
            return a(d, m)
        }, t[6] = n, t[7] = a, t[8] = g, t[9] = m, t[10] = d, t[11] = b) : b = t[11];
        var v = b,
            S = g || y,
            R;
        t[12] !== i || t[13] !== d || t[14] !== p ? (R = function() {
            return i(d, p)
        }, t[12] = i, t[13] = d, t[14] = p, t[15] = R) : R = t[15];
        var L;
        t[16] === Symbol.for("react.memo_cache_sentinel") ? (L = u.jsx(r("IGDSXPanoFilledIcon.react"), {
            alt: o("PolarisGenericStrings").CLOSE_TEXT,
            size: 12
        }), t[16] = L) : L = t[16];
        var E;
        t[17] !== S || t[18] !== R ? (E = u.jsx(r("PolarisIGCoreSVGIconButton.react"), {
            disabled: S,
            onClick: R,
            padding: 0,
            children: L
        }), t[17] = S, t[18] = R, t[19] = E) : E = t[19];
        var k = E,
            I;
        t[20] !== a || t[21] !== c || t[22] !== d ? (I = u.jsx(C, {
            handleLoginClick: a,
            isSingleAccount: !1,
            loginNonces: c,
            userId: d
        }), t[20] = a, t[21] = c, t[22] = d, t[23] = I) : I = t[23];
        var T;
        t[24] === Symbol.for("react.memo_cache_sentinel") ? (T = {
            className: "x1qjc9v5 xdt5ytf x1iyjqo2 xs83m0k x6ikm8r x10wlt62 xlyipyv xuxw1ft"
        }, t[24] = T) : T = t[24];
        var D;
        t[25] !== p ? (D = u.jsx("div", babelHelpers.extends({}, T, {
            children: p
        })), t[25] = p, t[26] = D) : D = t[26];
        var x;
        t[27] !== n || t[28] !== v || t[29] !== g || t[30] !== y || t[31] !== k ? (x = u.jsx(r("IGDSBox.react"), {
            justifyContent: "end",
            children: n ? k : u.jsx(r("IGDSButton.react"), {
                display: "block",
                isDisabled: g,
                isLoading: y,
                label: o("PolarisAuthStrings").LOG_IN_BUTTON_TEXT,
                onClick: v
            })
        }), t[27] = n, t[28] = v, t[29] = g, t[30] = y, t[31] = k, t[32] = x) : x = t[32];
        var $;
        return t[33] !== v || t[34] !== D || t[35] !== x || t[36] !== I || t[37] !== d ? ($ = u.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            columnGap: 2,
            direction: "row",
            flex: "grow",
            paddingY: 2,
            children: u.jsxs(r("CometPressable.react"), {
                onPress: v,
                role: "button",
                xstyle: _.account,
                children: [I, D, x]
            }, d)
        }), t[33] = v, t[34] = D, t[35] = x, t[36] = I, t[37] = d, t[38] = $) : $ = t[38], $
    }

    function v() {
        var e = o("react-compiler-runtime").c(2),
            t;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = u.jsx(r("IGDSBox.react"), {
            paddingX: 9,
            paddingY: 2,
            position: "relative",
            width: "100%",
            children: u.jsx(r("IGDSDivider.react"), {})
        }), e[0] = t) : t = e[0];
        var n;
        return e[1] === Symbol.for("react.memo_cache_sentinel") ? (n = u.jsxs(u.Fragment, {
            children: [t, u.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                marginBottom: 4,
                marginTop: 4,
                position: "relative",
                children: u.jsx(r("PolarisAuthTypeSwitcher.react"), {
                    primary: !0
                })
            })]
        }), e[1] = n) : n = e[1], n
    }

    function S(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.onRemoveClick,
            a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = s._( /*BTDS*/ "Remove Account"), t[0] = a) : a = t[0];
        var i;
        return t[1] !== n ? (i = u.jsx(r("IGDSButton.react"), {
            display: "block",
            label: a,
            onClick: n,
            variant: "primary_link"
        }), t[1] = n, t[2] = i) : i = t[2], i
    }

    function R(e) {
        var t = o("react-compiler-runtime").c(29),
            n = e.handleLoginClick,
            a = e.handleRemoveAccountClick,
            i = e.isLoginButtonLoading,
            l = e.loginNonces,
            c = e.showSingleAccountProfilePicture,
            d;
        t[0] !== l ? (d = Object.keys(l), t[0] = l, t[1] = d) : d = t[1];
        var m = d[0],
            p = l[m],
            _ = p.nonce,
            f = p.username,
            g;
        t[2] !== f ? (g = s._( /*BTDS*/ "Continue as {username}", [s._param("username", f)]), t[2] = f, t[3] = g) : g = t[3];
        var h = g,
            y;
        t[4] !== n || t[5] !== l || t[6] !== c || t[7] !== m ? (y = c && u.jsx(C, {
            handleLoginClick: n,
            isSingleAccount: !0,
            loginNonces: l,
            userId: m
        }), t[4] = n, t[5] = l, t[6] = c, t[7] = m, t[8] = y) : y = t[8];
        var b;
        t[9] !== i || t[10] !== m ? (b = i(m), t[9] = i, t[10] = m, t[11] = b) : b = t[11];
        var R;
        t[12] !== n || t[13] !== _ || t[14] !== m ? (R = function() {
            return n(m, _)
        }, t[12] = n, t[13] = _, t[14] = m, t[15] = R) : R = t[15];
        var L;
        t[16] !== h || t[17] !== b || t[18] !== R ? (L = u.jsx(r("IGDSBox.react"), {
            marginBottom: 5,
            marginEnd: "auto",
            marginStart: "auto",
            marginTop: 4,
            minWidth: 120,
            position: "relative",
            width: "intrinsic",
            children: u.jsx(r("IGDSButton.react"), {
                isLoading: b,
                label: h,
                onClick: R,
                size: "small",
                variant: "primary"
            })
        }), t[16] = h, t[17] = b, t[18] = R, t[19] = L) : L = t[19];
        var E;
        t[20] !== a || t[21] !== m || t[22] !== f ? (E = u.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            marginBottom: 5,
            position: "relative",
            children: u.jsx(S, {
                onRemoveClick: function() {
                    return a(m, f)
                }
            })
        }), t[20] = a, t[21] = m, t[22] = f, t[23] = E) : E = t[23];
        var k;
        t[24] === Symbol.for("react.memo_cache_sentinel") ? (k = o("PolarisUA").isMobile() && u.jsx(v, {}), t[24] = k) : k = t[24];
        var I;
        return t[25] !== y || t[26] !== L || t[27] !== E ? (I = u.jsxs(r("IGDSBox.react"), {
            direction: "column",
            flex: "grow",
            children: [y, L, E, k]
        }), t[25] = y, t[26] = L, t[27] = E, t[28] = I) : I = t[28], I
    }

    function L(e) {
        var t = o("react-compiler-runtime").c(27),
            n = e.editMode,
            a = e.fbConnectedUser,
            i = e.handleLoginClick,
            l = e.handleManageAccountsClick,
            c = e.handleRemoveAccountClick,
            d = e.isLoginButtonDisabled,
            m = e.isLoginButtonLoading,
            f = e.loginNonces,
            h = e.onRequestFBLogin,
            y;
        t[0] !== n ? (y = n ? s._( /*BTDS*/ "Done Editing") : p, t[0] = n, t[1] = y) : y = t[1];
        var C = y,
            v;
        t[2] !== f ? (v = Object.keys(f), t[2] = f, t[3] = v) : v = t[3];
        var S;
        t[4] !== n || t[5] !== i || t[6] !== c || t[7] !== d || t[8] !== m || t[9] !== f || t[10] !== v ? (S = v.map(function(e) {
            return u.jsx(b, {
                editMode: n,
                handleLoginClick: i,
                handleRemoveAccountClick: c,
                isLoginButtonDisabled: d,
                isLoginButtonLoading: m,
                loginNonces: f,
                userId: e
            }, "account_" + e)
        }), t[4] = n, t[5] = i, t[6] = c, t[7] = d, t[8] = m, t[9] = f, t[10] = v, t[11] = S) : S = t[11];
        var R = S,
            L;
        t[12] !== a || t[13] !== d || t[14] !== m || t[15] !== h ? (L = u.jsx(g, {
            fbConnectedUser: a,
            isLoginButtonDisabled: d,
            isLoginButtonLoading: m,
            onRequestFBLogin: h
        }), t[12] = a, t[13] = d, t[14] = m, t[15] = h, t[16] = L) : L = t[16];
        var E;
        t[17] !== R || t[18] !== L ? (E = u.jsxs(r("IGDSBox.react"), {
            alignItems: "stretch",
            direction: "column",
            paddingX: 4,
            xstyle: _.multiContainer,
            children: [R, L]
        }), t[17] = R, t[18] = L, t[19] = E) : E = t[19];
        var k;
        t[20] !== l || t[21] !== C ? (k = u.jsx(r("IGDSBox.react"), {
            marginBottom: 6,
            position: "relative",
            children: u.jsx(r("IGDSBox.react"), {
                marginTop: 4,
                position: "relative",
                children: u.jsx(r("IGDSButton.react"), {
                    display: "block",
                    label: C,
                    onClick: l,
                    variant: "primary_link"
                })
            })
        }), t[20] = l, t[21] = C, t[22] = k) : k = t[22];
        var I;
        t[23] === Symbol.for("react.memo_cache_sentinel") ? (I = o("PolarisUA").isMobile() && u.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            position: "relative",
            children: u.jsx(r("PolarisAuthTypeSwitcher.react"), {
                primary: !0
            })
        }), t[23] = I) : I = t[23];
        var T;
        return t[24] !== E || t[25] !== k ? (T = u.jsxs(r("IGDSBox.react"), {
            direction: "column",
            flex: "grow",
            children: [E, k, I]
        }), t[24] = E, t[25] = k, t[26] = T) : T = t[26], T
    }

    function E(e) {
        var t = e.fbConnectedUser,
            n = e.loginNonces,
            a = e.onLoginClick,
            i = e.onRemoveClick,
            l = e.onRequestFBLogin,
            s = e.requestInFlight,
            c = e.requestUserId,
            p = e.showSingleAccountProfilePicture,
            g = p === void 0 ? !0 : p,
            h = m({
                id: "",
                username: ""
            }),
            y = h[0],
            C = h[1],
            b = m(!1),
            v = b[0],
            S = b[1],
            E = r("usePolarisOneTapLoginEditModeState")(),
            k = E[0],
            I = E[1];
        r("useSingleSimpleImpression")(function() {
            Object.keys(n).length === 1 ? o("PolarisLoginLogger").logLoginEvent({
                event_name: "one_tap_login_single_user_form_load",
                login_type: "device_based_login"
            }) : o("PolarisLoginLogger").logLoginEvent({
                event_name: "one_tap_login_multi_user_form_load",
                login_type: "device_based_login"
            }), o("PolarisLoginLogger").logLoginEvent({
                event_category: "aymh_home_page_init",
                event_flow: "aymh",
                event_name: "aymh_step_view_loaded",
                event_step: "home_page",
                extra_client_data: {
                    total_count: Object.keys(n).length.toString()
                }
            })
        });
        var T = d(function(e, t) {
                a(e, t, function() {
                    return T(e, t)
                }), o("PolarisLoginLogger").logLoginEvent({
                    event_flow: "aymh",
                    event_name: "one_tap_login_login_click",
                    extra_client_data: {
                        credential_type: "nonce"
                    },
                    login_type: "device_based_login"
                })
            }, [a]),
            D = d(function(e, t) {
                C({
                    id: e,
                    username: t
                }), S(!0), o("PolarisLoginLogger").logLoginEvent({
                    event_flow: "aymh",
                    event_name: "one_tap_login_remove_account_prompt_show",
                    login_type: "device_based_login"
                })
            }, []),
            x = d(function(e) {
                i(e)
            }, [i]),
            $ = d(function() {
                C({
                    id: "",
                    username: ""
                }), S(!1), o("PolarisLoginLogger").logLoginEvent({
                    event_name: "one_tap_login_remove_account_prompt_hide",
                    login_type: "device_based_login"
                })
            }, []),
            P = d(function() {
                I(!k)
            }, [k, I]),
            N = function(t) {
                return s && t !== c
            },
            M = function(t) {
                return s && t === c
            },
            w = Object.keys(n).length === 1 && !t;
        return u.jsxs(r("IGDSBox.react"), {
            alignItems: "stretch",
            direction: "column",
            xstyle: _.root,
            children: [w ? u.jsx(R, {
                handleLoginClick: T,
                handleRemoveAccountClick: D,
                isLoginButtonLoading: M,
                loginNonces: n,
                showSingleAccountProfilePicture: g
            }) : u.jsx(L, {
                editMode: k,
                fbConnectedUser: t,
                handleLoginClick: T,
                handleManageAccountsClick: P,
                handleRemoveAccountClick: D,
                isLoginButtonDisabled: N,
                isLoginButtonLoading: M,
                loginNonces: n,
                onRequestFBLogin: l
            }), v && y.id && y.username && u.jsx(f, {
                handleRemoveOneTapLoginDialogClose: $,
                handleRemoveOneTapLoginDialogConfirm: x,
                userId: y.id,
                username: y.username
            })]
        })
    }
    E.displayName = E.name + " [from " + i.id + "]";

    function k(e) {
        var t, n, r = e.auth;
        return {
            requestInFlight: (r == null || (t = r.login) == null ? void 0 : t.requestInFlight) === !0,
            requestUserId: r == null || (n = r.login) == null ? void 0 : n.userId
        }
    }

    function I(e) {
        return {
            onLoginClick: function(n, r, a) {
                e(o("PolarisLoginActionOneTapLogin").oneTapLogin({
                    loginNonce: r,
                    retry: a,
                    userId: n
                }))
            },
            onRemoveClick: function(n) {
                e(o("PolarisLoginActionOneTapLoginRemove").oneTapLoginRemove(n))
            }
        }
    }
    var T = o("PolarisReactRedux.react").connect(k, I)(E);
    l.default = T
}), 226)