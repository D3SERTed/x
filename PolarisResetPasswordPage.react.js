__d("PolarisResetPasswordPage.react", ["IGCoreDialog.react", "IGDSBox.react", "IGDSButton.react", "IGDSLockOutline96Icon.react", "IGDSTextVariants.react", "PolarisCAAAccountRecoveryLogger", "PolarisFXCalSSOLogger", "PolarisFormFitToSize.react", "PolarisGenericStrings", "PolarisIGCoreLabeledTextInput", "PolarisIsLoggedIn", "PolarisLinkBuilder", "PolarisLoginLogger", "PolarisOrBar.react", "PolarisPageMetadata.react", "PolarisQueryParams", "PolarisResetPasswordStrings", "PolarisRoutes", "PolarisUA", "PolarisUHLAccountRecoveryLink.react", "PolarisViewer", "gkx", "isStringNullOrEmpty", "keyMirror", "react", "react-compiler-runtime", "usePrevious", "useSingleSimpleImpression"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useEffect,
        m = u.useState,
        p = "resetPassword",
        _ = r("keyMirror")({
            fxcal: null
        });

    function f(e) {
        var t = o("react-compiler-runtime").c(125),
            n = e.isResetProcessing,
            a = e.location,
            i = e.modal,
            l = e.onFormSubmit,
            u = e.onSubmitPasswordReset,
            c = e.query,
            f = e.apiStatus,
            v = e.history,
            S = r("useSingleSimpleImpression")(b),
            R;
        t[0] !== c ? (R = function() {
            var e, t = o("PolarisQueryParams").parseQueryParams(),
                n = t.source,
                a = t.username,
                i = r("PolarisViewer") == null || (e = r("PolarisViewer").data) == null ? void 0 : e.username;
            if (r("isStringNullOrEmpty")(c)) {
                if (n === _.fxcal && a != null && a !== "") return a;
                if (i != null && i !== "" && r("gkx")("18636")) return i
            } else return c;
            return ""
        }, t[0] = c, t[1] = R) : R = t[1];
        var L = R,
            E;
        t[2] !== L ? (E = L(), t[2] = L, t[3] = E) : E = t[3];
        var k = m(E),
            I = k[0],
            T = k[1],
            D = m(!1),
            x = D[0],
            $ = D[1],
            P = r("usePrevious")(i),
            N = C,
            M;
        t[4] === Symbol.for("react.memo_cache_sentinel") ? (M = function() {
            var e = N();
            return e === _.fxcal ? _.fxcal : null
        }, t[4] = M) : M = t[4];
        var w = M,
            A;
        t[5] !== i || t[6] !== P ? (A = function() {
            var e = w();
            e === _.fxcal && o("PolarisFXCalSSOLogger").logEvent({
                event: "passwordless_flow_trouble_logging_in_page_view"
            }), P !== i && $(!1)
        }, t[5] = i, t[6] = P, t[7] = A) : A = t[7];
        var F;
        t[8] !== f || t[9] !== v || t[10] !== n || t[11] !== a.pathname || t[12] !== i || t[13] !== P ? (F = [w, i, a.pathname, v, P, n, f], t[8] = f, t[9] = v, t[10] = n, t[11] = a.pathname, t[12] = i, t[13] = P, t[14] = F) : F = t[14], d(A, F);
        var O;
        t[15] === Symbol.for("react.memo_cache_sentinel") ? (O = function() {
            var e = N();
            return e === "api-login" || e === "fxcal"
        }, t[15] = O) : O = t[15];
        var B = O,
            W = y,
            q = h,
            U;
        t[16] === Symbol.for("react.memo_cache_sentinel") ? (U = function(t) {
            T(t.target.value)
        }, t[16] = U) : U = t[16];
        var V = U,
            H, G, z, j, K, Q, X, Y, J, Z, ee, te, ne, re, oe, ae, ie, le, se, ue, ce, de, me, pe, _e, fe, ge, he, ye, Ce, be, ve, Se, Re, Le;
        if (t[17] !== x || t[18] !== v || t[19] !== n || t[20] !== S || t[21] !== i || t[22] !== l || t[23] !== u || t[24] !== c || t[25] !== I) {
            Y = function(t) {
                if (t && t.preventDefault(), !De()) {
                    var e = w();
                    e === _.fxcal && o("PolarisFXCalSSOLogger").logEvent({
                        event: "passwordless_flow_trouble_logging_in_page_button_tapped"
                    }), o("PolarisCAAAccountRecoveryLogger").logAREvent({
                        event: "search_sent_client",
                        event_category: "search",
                        event_step: "SEARCH"
                    }), l && l(I);
                    var n = W(),
                        r = q();
                    u(I, e, n, r)
                }
            }, X = g;
            var Ee;
            t[61] !== v ? (Ee = function(t) {
                o("PolarisLoginLogger").logLoginEvent({
                    event_name: "account_recovery_page_login_clicked"
                }), B() && (t.preventDefault(), v.goBack())
            }, t[61] = v, t[62] = Ee) : Ee = t[62], Q = Ee;
            var ke;
            t[63] === Symbol.for("react.memo_cache_sentinel") ? (ke = function() {
                $(!0)
            }, t[63] = ke) : ke = t[63];
            var Ie = ke,
                Te = function() {
                    var e = o("PolarisIsLoggedIn").isLoggedIn() && !r("isStringNullOrEmpty")(c);
                    return s.jsx("form", {
                        method: "post",
                        onSubmit: Y,
                        children: s.jsx(r("PolarisIGCoreLabeledTextInput"), {
                            disabled: e || n,
                            name: "cppEmailOrUsername",
                            onChange: V,
                            placeholder: o("PolarisResetPasswordStrings").EMAIL_OR_USERNAME_OR_PHONE,
                            value: I
                        })
                    })
                },
                De = function() {
                    return I.length === 0
                };
            Se = S, K = r("IGDSBox.react"), Ce = "relative", t[64] === Symbol.for("react.memo_cache_sentinel") ? (be = s.jsx(r("PolarisPageMetadata.react"), {
                id: p,
                title: o("PolarisResetPasswordStrings").RESET_PASSWORD_BUTTON
            }), t[64] = be) : be = t[64], t[65] !== x || t[66] !== i ? (ve = i && !x ? s.jsx(o("IGCoreDialog.react").IGCoreDialog, {
                body: i.body,
                title: i.title,
                children: s.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                    color: "ig-primary-button",
                    onClick: Ie,
                    children: o("PolarisGenericStrings").OK_TEXT
                })
            }) : null, t[65] = x, t[66] = i, t[67] = ve) : ve = t[67], j = r("IGDSBox.react"), t[68] === Symbol.for("react.memo_cache_sentinel") ? (de = o("PolarisIsLoggedIn").isLoggedIn() && !o("PolarisUA").isMobile(), t[68] = de) : de = t[68], me = o("PolarisIsLoggedIn").isLoggedIn() && !o("PolarisUA").isMobile() ? "primaryBackground" : void 0, pe = "grow", _e = "center", fe = "auto", ge = "auto", he = 388, ye = "relative", z = r("IGDSBox.react"), oe = o("PolarisIsLoggedIn").isLoggedIn() ? 4 : void 0, ae = o("PolarisIsLoggedIn").isLoggedIn() ? 4 : void 0, ie = "relative", t[69] === Symbol.for("react.memo_cache_sentinel") ? (le = s.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                marginBottom: 4,
                marginTop: 6,
                position: "relative",
                children: s.jsx(r("IGDSLockOutline96Icon.react"), {
                    alt: o("PolarisResetPasswordStrings").ACCOUNT_RECOVERY_TITLE,
                    size: 96
                })
            }), t[69] = le) : le = t[69], t[70] === Symbol.for("react.memo_cache_sentinel") ? (se = s.jsx(r("IGDSBox.react"), {
                marginBottom: 4,
                marginEnd: 11,
                marginStart: 11,
                marginTop: 0,
                position: "relative",
                children: s.jsx(o("IGDSTextVariants.react").IGDSTextSection, {
                    textAlign: "center",
                    children: s.jsx("div", {
                        "aria-level": "1",
                        role: "heading",
                        children: o("PolarisResetPasswordStrings").ACCOUNT_RECOVERY_TITLE
                    })
                })
            }), t[70] = se) : se = t[70], t[71] === Symbol.for("react.memo_cache_sentinel") ? (ue = s.jsx(r("IGDSBox.react"), {
                marginBottom: 4,
                marginEnd: 11,
                marginStart: 11,
                marginTop: 0,
                position: "relative",
                children: s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                    color: "secondaryText",
                    textAlign: "center",
                    children: o("PolarisResetPasswordStrings").ACCOUNT_RECOVERY_PARAGRAPH_WITH_PHONE
                })
            }), t[71] = ue) : ue = t[71], t[72] !== Te ? (ce = s.jsx(r("IGDSBox.react"), {
                marginBottom: 4,
                marginEnd: 11,
                marginStart: 11,
                marginTop: 0,
                position: "relative",
                children: Te()
            }), t[72] = Te, t[73] = ce) : ce = t[73], G = r("IGDSBox.react"), J = 4, Z = 11, ee = 11, te = 0, ne = "relative", re = 3, H = r("IGDSButton.react"), Re = "block", Le = De() || n, t[17] = x, t[18] = v, t[19] = n, t[20] = S, t[21] = i, t[22] = l, t[23] = u, t[24] = c, t[25] = I, t[26] = H, t[27] = G, t[28] = z, t[29] = j, t[30] = K, t[31] = Q, t[32] = X, t[33] = Y, t[34] = J, t[35] = Z, t[36] = ee, t[37] = te, t[38] = ne, t[39] = re, t[40] = oe, t[41] = ae, t[42] = ie, t[43] = le, t[44] = se, t[45] = ue, t[46] = ce, t[47] = de, t[48] = me, t[49] = pe, t[50] = _e, t[51] = fe, t[52] = ge, t[53] = he, t[54] = ye, t[55] = Ce, t[56] = be, t[57] = ve, t[58] = Se, t[59] = Re, t[60] = Le
        } else H = t[26], G = t[27], z = t[28], j = t[29], K = t[30], Q = t[31], X = t[32], Y = t[33], J = t[34], Z = t[35], ee = t[36], te = t[37], ne = t[38], re = t[39], oe = t[40], ae = t[41], ie = t[42], le = t[43], se = t[44], ue = t[45], ce = t[46], de = t[47], me = t[48], pe = t[49], _e = t[50], fe = t[51], ge = t[52], he = t[53], ye = t[54], Ce = t[55], be = t[56], ve = t[57], Se = t[58], Re = t[59], Le = t[60];
        var xe;
        t[74] !== H || t[75] !== Y || t[76] !== Re || t[77] !== Le ? (xe = s.jsx(H, {
            display: Re,
            isDisabled: Le,
            label: o("PolarisResetPasswordStrings").SEND_LOGIN_LINK,
            onClick: Y
        }), t[74] = H, t[75] = Y, t[76] = Re, t[77] = Le, t[78] = xe) : xe = t[78];
        var $e;
        t[79] !== I ? ($e = s.jsx(r("PolarisUHLAccountRecoveryLink.react"), {
            isAccountSwitcherOpen: !1,
            isLoginScreen: !1,
            source: "web_account_recovery",
            username: I
        }), t[79] = I, t[80] = $e) : $e = t[80];
        var Pe;
        t[81] !== G || t[82] !== J || t[83] !== Z || t[84] !== ee || t[85] !== te || t[86] !== ne || t[87] !== re || t[88] !== xe || t[89] !== $e ? (Pe = s.jsxs(G, {
            marginBottom: J,
            marginEnd: Z,
            marginStart: ee,
            marginTop: te,
            position: ne,
            rowGap: re,
            children: [xe, $e]
        }), t[81] = G, t[82] = J, t[83] = Z, t[84] = ee, t[85] = te, t[86] = ne, t[87] = re, t[88] = xe, t[89] = $e, t[90] = Pe) : Pe = t[90];
        var Ne;
        t[91] !== Q || t[92] !== X ? (Ne = !o("PolarisIsLoggedIn").isLoggedIn() && w() !== _.fxcal && s.jsxs(s.Fragment, {
            children: [s.jsx(r("IGDSBox.react"), {
                marginBottom: 4,
                marginEnd: 11,
                marginStart: 11,
                marginTop: 4,
                position: "relative",
                children: s.jsx(r("PolarisOrBar.react"), {})
            }), s.jsx(r("IGDSBox.react"), {
                marginBottom: 4,
                marginEnd: 11,
                marginStart: 11,
                marginTop: 0,
                position: "relative",
                children: s.jsx(r("IGDSButton.react"), {
                    display: "block",
                    href: o("PolarisRoutes").EMAIL_SIGNUP_PATH,
                    label: o("PolarisResetPasswordStrings").CREATE_A_NEW_ACCOUNT,
                    onClick: X,
                    variant: "secondary_link"
                })
            }), s.jsx(r("IGDSBox.react"), {
                bottom: !0,
                left: !0,
                marginTop: o("PolarisUA").isMobile() ? 0 : 17,
                position: o("PolarisUA").isMobile() ? "fixed" : "static",
                right: !0,
                children: s.jsx(r("IGDSBox.react"), {
                    border: !0,
                    color: "secondaryBackground",
                    height: 44,
                    justifyContent: "around",
                    position: "relative",
                    children: s.jsx(r("IGDSButton.react"), {
                        display: "block",
                        href: o("PolarisLinkBuilder").buildLoginLink("", {
                            source: "reset_password"
                        }),
                        label: o("PolarisResetPasswordStrings").BACK_TO_LOGIN,
                        onClick: Q,
                        variant: "secondary_link"
                    })
                })
            })]
        }), t[91] = Q, t[92] = X, t[93] = Ne) : Ne = t[93];
        var Me;
        t[94] !== z || t[95] !== oe || t[96] !== ae || t[97] !== ie || t[98] !== le || t[99] !== se || t[100] !== ue || t[101] !== ce || t[102] !== Pe || t[103] !== Ne ? (Me = s.jsxs(z, {
            marginBottom: oe,
            marginTop: ae,
            position: ie,
            children: [le, se, ue, ce, Pe, Ne]
        }), t[94] = z, t[95] = oe, t[96] = ae, t[97] = ie, t[98] = le, t[99] = se, t[100] = ue, t[101] = ce, t[102] = Pe, t[103] = Ne, t[104] = Me) : Me = t[104];
        var we;
        t[105] !== j || t[106] !== de || t[107] !== me || t[108] !== pe || t[109] !== _e || t[110] !== fe || t[111] !== ge || t[112] !== he || t[113] !== ye || t[114] !== Me ? (we = s.jsx(j, {
            border: de,
            color: me,
            flex: pe,
            justifyContent: _e,
            marginEnd: fe,
            marginStart: ge,
            maxWidth: he,
            position: ye,
            children: Me
        }), t[105] = j, t[106] = de, t[107] = me, t[108] = pe, t[109] = _e, t[110] = fe, t[111] = ge, t[112] = he, t[113] = ye, t[114] = Me, t[115] = we) : we = t[115];
        var Ae;
        t[116] !== K || t[117] !== Ce || t[118] !== be || t[119] !== ve || t[120] !== we ? (Ae = s.jsxs(K, {
            position: Ce,
            children: [be, ve, we]
        }), t[116] = K, t[117] = Ce, t[118] = be, t[119] = ve, t[120] = we, t[121] = Ae) : Ae = t[121];
        var Fe;
        if (t[122] !== Se || t[123] !== Ae) {
            var Oe = s.jsx("div", {
                ref: Se,
                children: Ae
            });
            Fe = s.jsx(r("PolarisFormFitToSize.react"), {
                children: Oe
            }), t[122] = Se, t[123] = Ae, t[124] = Fe
        } else Fe = t[124];
        return Fe
    }

    function g() {
        o("PolarisLoginLogger").logLoginEvent({
            event_name: "account_recovery_page_signup_clicked"
        })
    }

    function h() {
        return o("PolarisQueryParams").parseQueryParams().source_account_id
    }

    function y() {
        return o("PolarisQueryParams").parseQueryParams().app_id
    }

    function C() {
        return o("PolarisQueryParams").parseQueryParams().source
    }

    function b() {
        o("PolarisCAAAccountRecoveryLogger").logAREvent({
            event: "search_viewed_client",
            event_category: "search",
            event_step: "SEARCH"
        })
    }
    l.default = f
}), 98)