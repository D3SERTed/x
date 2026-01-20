__d("PolarisSlimLoginForm.react", ["fbt", "CometImage.react", "IGDSBox.react", "IGDSButton.react", "IGDSCheckbox.react", "IGDSIconButton.react", "IGDSInfoPanoFilledIcon.react", "IGDSText.react", "IGDSTextVariants.react", "InstagramQueryParamsHelper", "PolarisAccountSwitcherActions", "PolarisAuthStrings", "PolarisAuthTestIDs", "PolarisAuthTypeSwitcher.react", "PolarisConsentQEHelpers", "PolarisConsentStrings.react", "PolarisFacebookLoginButtonRevamped", "PolarisFastLink.react", "PolarisIGCoreButton.react", "PolarisIsLoggedIn", "PolarisLoggedOutCtaClickLogger", "PolarisLoginLogger", "PolarisLoginQPL", "PolarisOneTapLogin", "PolarisOrBar.react", "PolarisQueryParams", "PolarisReactRedux.react", "PolarisRoutes", "PolarisSlimTextInput.react", "PolarisStopDeletionDialog.react", "PolarisThirdPartyAuthHelpers", "PolarisTooManyAccountsDialog.react", "PolarisUA", "gkx", "justknobx", "qex", "react", "react-compiler-runtime", "usePolarisPageID", "usePolarisSendAccountRecoveryEmailForBoost"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useEffect,
        m = c.useMemo,
        p = c.useRef,
        _ = c.useState,
        f = "slfErrorAlert",
        g = 6,
        h = {
            profilePicture: {
                maxWidth: "x193iq5w",
                $$css: !0
            }
        };

    function y(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.checkboxId,
            a = e.checkboxOnChange,
            i = e.checkboxState,
            l = e.checkboxText,
            s = e.disabled,
            c = o("PolarisReactRedux.react").useSelector(C),
            d = o("PolarisUA").isMobile() && c && o("PolarisIsLoggedIn").isLoggedIn() ? 4 : 10,
            m = s ? "secondaryText" : "primaryText",
            p;
        t[0] !== l || t[1] !== m ? (p = u.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
            color: m,
            children: l
        }), t[0] = l, t[1] = m, t[2] = p) : p = t[2];
        var _;
        t[3] !== a || t[4] !== i || t[5] !== s || t[6] !== p ? (_ = u.jsx(r("IGDSCheckbox.react"), {
            checkboxShape: "square",
            isChecked: i,
            isDisabled: s,
            name: "LoginCheckbox",
            onChange: a,
            size: 16,
            zeroPadding: !0,
            children: p
        }), t[3] = a, t[4] = i, t[5] = s, t[6] = p, t[7] = _) : _ = t[7];
        var f;
        return t[8] !== n || t[9] !== d || t[10] !== _ ? (f = u.jsx(r("IGDSBox.react"), {
            id: n,
            marginBottom: 3,
            marginEnd: 2,
            marginStart: d,
            marginTop: 3,
            position: "relative",
            children: _
        }), t[8] = n, t[9] = d, t[10] = _, t[11] = f) : f = t[11], f
    }

    function C(e) {
        return e.navigation.isAccountSwitcherOpen
    }

    function b(e) {
        var t = o("react-compiler-runtime").c(23),
            n = e.fromLoggedOutDialog,
            a = e.hideForgotPassword,
            i = e.isThreadsRequest,
            l = e.newAuthDesign,
            c = e.onClick,
            d = n === void 0 ? !1 : n,
            m = i === void 0 ? !1 : i,
            p = l === void 0 ? !1 : l,
            _ = o("PolarisReactRedux.react").useDispatch(),
            f;
        t[0] !== _ ? (f = function() {
            return _(o("PolarisAccountSwitcherActions").closeAccountSwitcher())
        }, t[0] = _, t[1] = f) : f = t[1];
        var g = f,
            h = o("PolarisReactRedux.react").useSelector(v),
            y = m ? "center" : "end";
        if (a === !0) return null;
        var C;
        t[2] !== p ? (C = p ? s._( /*BTDS*/ "Forgot?") : s._( /*BTDS*/ "Forgot password?"), t[2] = p, t[3] = C) : C = t[3];
        var b = C,
            S = o("PolarisRoutes").PASSWORD_RESET_PATH;
        if (o("PolarisQueryParams").isFromLoginForAPI()) {
            var R;
            t[4] === Symbol.for("react.memo_cache_sentinel") ? (R = o("InstagramQueryParamsHelper").appendQueryParams(o("PolarisRoutes").PASSWORD_RESET_PATH, {
                source: "api-login"
            }), t[4] = R) : R = t[4], S = R
        } else if (o("PolarisQueryParams").isFromFxcal()) {
            var L;
            t[5] === Symbol.for("react.memo_cache_sentinel") ? (L = o("InstagramQueryParamsHelper").appendQueryParams(o("PolarisRoutes").PASSWORD_RESET_PATH, {
                source: "fxcal"
            }), t[5] = L) : L = t[5], S = L
        }
        var E;
        t[6] !== b || t[7] !== m || t[8] !== p ? (E = m ? u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
            color: "secondaryText",
            textAlign: "center",
            children: b
        }) : p ? u.jsx(o("IGDSTextVariants.react").IGDSTextFootnote, {
            color: "link",
            maxLines: 1,
            textAlign: "center",
            children: b
        }) : o("PolarisUA").isMobile() ? u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
            color: "primaryButton",
            textAlign: "center",
            children: b
        }) : u.jsx(r("IGDSText.react"), {
            color: "link",
            zeroMargin: !0,
            children: b
        }), t[6] = b, t[7] = m, t[8] = p, t[9] = E) : E = t[9];
        var k = E,
            I;
        t[10] !== d || t[11] !== h || t[12] !== c || t[13] !== g ? (I = function(t) {
            c == null || c(), o("PolarisLoginLogger").logLoginEvent({
                event_flow: "login_manual",
                event_name: "forgot_password_click"
            }), o("PolarisLoginLogger").logLoginEvent({
                event_category: "search",
                event_flow: "account_recovery_start",
                event_name: "account_recovery_start",
                event_step: "search",
                extra_client_data: d ? {
                    event_source: "login_logged_out_dialog_forgot"
                } : null
            }), h && g()
        }, t[10] = d, t[11] = h, t[12] = c, t[13] = g, t[14] = I) : I = t[14];
        var T = I,
            D;
        return t[15] !== b || t[16] !== T || t[17] !== h || t[18] !== m || t[19] !== y || t[20] !== p || t[21] !== k ? (D = o("PolarisUA").isMobile() && !(h && o("PolarisIsLoggedIn").isLoggedIn()) || m ? u.jsx(r("IGDSBox.react"), {
            direction: "row",
            justifyContent: y,
            marginBottom: p ? 0 : 2,
            marginEnd: p ? 0 : 10,
            marginStart: 10,
            paddingY: 3,
            position: "relative",
            children: u.jsx(r("PolarisFastLink.react"), {
                href: S,
                onClick: T,
                children: k
            }, "reset")
        }) : u.jsx(r("IGDSBox.react"), {
            alignContent: "center",
            alignSelf: "center",
            display: "flex",
            marginTop: 3,
            children: u.jsx(r("IGDSButton.react"), {
                href: S,
                label: b,
                onClick: T,
                variant: o("PolarisUA").isMobile() && h ? "primary_link" : "secondary_link"
            }, "reset")
        }), t[15] = b, t[16] = T, t[17] = h, t[18] = m, t[19] = y, t[20] = p, t[21] = k, t[22] = D) : D = t[22], D
    }

    function v(e) {
        return e.navigation.isAccountSwitcherOpen
    }

    function S(e) {
        var t = o("react-compiler-runtime").c(20),
            n = e.fromLoggedOutDialog,
            a = e.hideForgotPassword,
            i = e.isThreadsRequest,
            l = e.onForgotPasswordClick,
            s = e.onNavigate,
            c = n === void 0 ? !1 : n,
            d = i === void 0 ? !1 : i,
            m = o("PolarisReactRedux.react").useSelector(R);
        if (d) return null;
        if (o("PolarisUA").isMobile() && !(m && o("PolarisIsLoggedIn").isLoggedIn())) {
            if (o("PolarisQueryParams").isFromFxcal() || o("PolarisQueryParams").hasDisableSignupParam()) return null;
            var p;
            t[0] === Symbol.for("react.memo_cache_sentinel") ? (p = o("PolarisConsentQEHelpers").shouldShowIPFingerPrintingDisclosure(), t[0] = p) : p = t[0];
            var _ = p,
                f;
            t[1] !== s ? (f = u.jsx(r("PolarisAuthTypeSwitcher.react"), {
                onNavigate: s
            }), t[1] = s, t[2] = f) : f = t[2];
            var g;
            t[3] === Symbol.for("react.memo_cache_sentinel") ? (g = _ && u.jsx(r("IGDSBox.react"), {
                paddingY: 9,
                width: "80%",
                children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                    color: "secondaryText",
                    textAlign: "center",
                    children: o("PolarisConsentStrings.react").INSTAGRAM_TERMS_OF_USE_AND_PRIVACY_POLICY_TEXT
                })
            }), t[3] = g) : g = t[3];
            var h;
            return t[4] !== f ? (h = u.jsxs(r("IGDSBox.react"), {
                alignItems: "center",
                marginTop: 4,
                position: "relative",
                children: [f, g]
            }), t[4] = f, t[5] = h) : h = t[5], h
        }
        if (o("PolarisUA").isDesktop() && !(m && o("PolarisIsLoggedIn").isLoggedIn()) && o("PolarisQueryParams").hasEnableSignupWeb()) {
            var y;
            t[6] !== c || t[7] !== a || t[8] !== l ? (y = u.jsx(b, {
                fromLoggedOutDialog: c,
                hideForgotPassword: a,
                onClick: l
            }), t[6] = c, t[7] = a, t[8] = l, t[9] = y) : y = t[9];
            var C;
            t[10] !== c || t[11] !== s ? (C = u.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                marginTop: 4,
                position: "relative",
                children: u.jsx(r("PolarisAuthTypeSwitcher.react"), {
                    fromLoggedOutDialog: c,
                    onNavigate: s
                })
            }), t[10] = c, t[11] = s, t[12] = C) : C = t[12];
            var v;
            return t[13] !== y || t[14] !== C ? (v = u.jsxs(u.Fragment, {
                children: [y, C]
            }), t[13] = y, t[14] = C, t[15] = v) : v = t[15], v
        }
        var S;
        return t[16] !== c || t[17] !== a || t[18] !== l ? (S = u.jsx(b, {
            fromLoggedOutDialog: c,
            hideForgotPassword: a,
            onClick: l
        }), t[16] = c, t[17] = a, t[18] = l, t[19] = S) : S = t[19], S
    }

    function R(e) {
        return e.navigation.isAccountSwitcherOpen
    }

    function L(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.className,
            a = e.message,
            i = e.testid,
            l;
        t[0] !== n || t[1] !== a ? (l = u.jsx("div", {
            className: n,
            children: a
        }), t[0] = n, t[1] = a, t[2] = l) : l = t[2];
        var s;
        return t[3] !== l || t[4] !== i ? (s = u.jsx(r("IGDSText.react"), {
            testid: void 0,
            children: l
        }), t[3] = l, t[4] = i, t[5] = s) : s = t[5], s
    }

    function E(e) {
        var t, n = o("react-compiler-runtime").c(18),
            a = e.errorMessage,
            i;
        n[0] === Symbol.for("react.memo_cache_sentinel") ? (i = "xkmlbd1 xvs91rp xd4r4e8 x1anpbxc x11gldyt xyorhqc x11hdunq x2b8uid", n[0] = i) : i = n[0];
        var l;
        n[1] !== a ? (l = u.jsx(L, {
            className: i,
            message: a,
            testid: void 0
        }), n[1] = a, n[2] = l) : l = n[2];
        var s = l,
            c = r("usePolarisSendAccountRecoveryEmailForBoost")(),
            m = _(!1),
            p = m[0],
            f = m[1],
            g = a === o("PolarisAuthStrings").ERROR_LOGIN_PASSWORD_BOOST_ACCOUNT_RECOVERY || a === o("PolarisAuthStrings").ERROR_LOGIN_USERNAME_BOOST_ACCOUNT_RECOVERY,
            h = o("PolarisReactRedux.react").useSelector(k),
            y = h == null || (t = h.accountRecovery) == null || (t = t.options) == null ? void 0 : t.is_boost_user_eligible_for_account_recovery,
            C;
        n[3] !== p || n[4] !== c ? (C = function() {
            p || (f(!0), c(), o("PolarisLoginLogger").logLoginEvent({
                event_flow: "account_recovery",
                event_name: "boost_account_recovery_error_message_click"
            }))
        }, n[3] = p, n[4] = c, n[5] = C) : C = n[5];
        var b = C,
            v;
        n[6] !== g ? (v = function() {
            g && o("PolarisLoginLogger").logLoginEvent({
                event_flow: "account_recovery",
                event_name: "boost_account_recovery_error_message_view"
            })
        }, n[6] = g, n[7] = v) : v = n[7];
        var S;
        if (n[8] !== a || n[9] !== g ? (S = [g, a], n[8] = a, n[9] = g, n[10] = S) : S = n[10], d(v, S), g && y === !0) {
            var R;
            n[11] === Symbol.for("react.memo_cache_sentinel") ? (R = u.jsx(r("IGDSText.react"), {
                color: "link",
                maxLines: 1,
                textAlign: "center",
                zeroMargin: !0,
                children: o("PolarisAuthStrings").ERROR_LOGIN_BOOST_ACCOUNT_RECOVERY_EMAIL_LINK
            }), n[11] = R) : R = n[11];
            var E;
            n[12] !== p || n[13] !== b ? (E = u.jsx(r("IGDSBox.react"), {
                margin: "auto",
                children: u.jsx(r("PolarisFastLink.react"), {
                    disabled: p,
                    onClick: b,
                    children: R
                })
            }), n[12] = p, n[13] = b, n[14] = E) : E = n[14];
            var I;
            return n[15] !== s || n[16] !== E ? (I = u.jsxs(r("IGDSBox.react"), {
                children: [s, E]
            }), n[15] = s, n[16] = E, n[17] = I) : I = n[17], I
        }
        return s
    }

    function k(e) {
        return e.auth
    }

    function I(e) {
        var t, n = o("react-compiler-runtime").c(142),
            a = e.dialogSource,
            i = e.errorMessage,
            l = e.fbConnectStatus,
            c = e.forceLoginIgId,
            m = e.forceLoginProfilePicUrl,
            C = e.forceLoginUsername,
            v = e.fromLoggedOutDialog,
            R = e.hideFBLogin,
            k = e.hideForgotPassword,
            I = e.infoMessage,
            M = e.isFBLoggedIn,
            w = e.isIGSSODisabled,
            A = e.isThreadsRequest,
            F = e.nextUrl,
            O = e.onClearStopDeletionNonce,
            B = e.onLoginWithFBClick,
            W = e.onStopAccountDeletion,
            q = e.onSubmit,
            U = e.requestInFlight,
            V = e.stopDeletionDate,
            H = e.stopDeletionNonce,
            G = e.style,
            z = e.successMessage,
            j = e.usernameHint,
            K = v === void 0 ? !1 : v,
            Q = A === void 0 ? !1 : A,
            X = _((t = C != null ? C : j) != null ? t : ""),
            Y = X[0],
            J = X[1],
            Z = _(""),
            ee = Z[0],
            te = Z[1],
            ne = _(!1),
            re = ne[0],
            oe = ne[1],
            ae;
        n[0] === Symbol.for("react.memo_cache_sentinel") ? (ae = o("PolarisOneTapLogin").hasMaxOneTapNonces(), n[0] = ae) : ae = n[0];
        var ie = ae,
            le = r("usePolarisPageID")(),
            se = o("PolarisReactRedux.react").useSelector(N),
            ue;
        n[1] !== M || n[2] !== w || n[3] !== F || n[4] !== B || n[5] !== le ? (ue = function() {
            o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("fb_connect", "auth_form", le), o("PolarisThirdPartyAuthHelpers").handleLoginOrFacebookAuth(F != null ? F : void 0, B, M, w)
        }, n[1] = M, n[2] = w, n[3] = F, n[4] = B, n[5] = le, n[6] = ue) : ue = n[6];
        var ce = ue,
            de;
        n[7] !== K || n[8] !== q || n[9] !== re || n[10] !== ee || n[11] !== Y ? (de = function(t) {
            o("PolarisLoginLogger").logLoginEvent({
                event_category: K ? "logged_out_dialog_interaction" : null,
                event_flow: "login_manual",
                event_name: "login_button_clicked",
                event_step: K ? "logged_out_dialog" : null
            }), t.preventDefault(), re === !0 ? o("PolarisLoginLogger").logLoginEvent({
                event_name: "one_tap_login_optin"
            }) : o("PolarisLoginLogger").logLoginEvent({
                event_name: "one_tap_login_optout"
            }), r("PolarisLoginQPL").addPointLoginButtonClick(), q(Y, ee, re)
        }, n[7] = K, n[8] = q, n[9] = re, n[10] = ee, n[11] = Y, n[12] = de) : de = n[12];
        var me = de,
            pe, _e;
        n[13] === Symbol.for("react.memo_cache_sentinel") ? (pe = function() {
            var e = r("qex")._("871") === !0;
            oe(e)
        }, _e = [], n[13] = pe, n[14] = _e) : (pe = n[13], _e = n[14]), d(pe, _e);
        var fe;
        e: {
            if (o("PolarisQueryParams").isFromFxcal() || o("PolarisIsLoggedIn").isLoggedIn() || Q || o("PolarisQueryParams").isFromBizappIGBoostMsite() || o("PolarisQueryParams").isFromIGBoostSteering()) {
                fe = !1;
                break e
            }
            fe = !R && r("gkx")("5230") === !1
        }
        var ge = fe,
            he = _(!1),
            ye = he[0],
            Ce = he[1],
            be = _(!0),
            ve = be[0],
            Se = be[1],
            Re = p(null),
            Le = o("PolarisAuthStrings").PHONE_USERNAME_OR_EMAIL,
            Ee;
        e: {
            if (o("PolarisUA").isMobile()) {
                var ke;
                n[15] !== se ? (ke = se && o("PolarisIsLoggedIn").isLoggedIn() ? "xdj266r x1ys307a xzueoph xyqm7xq" : "xdj266r x11gldyt xzueoph x11hdunq", n[15] = se, n[16] = ke) : ke = n[16], Ee = ke;
                break e
            }
            var Ie;n[17] === Symbol.for("react.memo_cache_sentinel") ? (Ie = "xdj266r x11gldyt xzueoph x11hdunq", n[17] = Ie) : Ie = n[17],
            Ee = Ie
        }
        var Te = Ee,
            De, xe;
        n[18] !== a || n[19] !== l || n[20] !== K ? (De = function() {
            o("PolarisLoginLogger").logLoginEvent({
                event_name: "login_form_load",
                fbconnect_status: l
            }), K ? o("PolarisLoginLogger").logLoginEvent({
                event_category: "logged_out_dialog_init",
                event_flow: "login_manual",
                event_name: "login_step_view_loaded",
                event_step: "logged_out_dialog",
                extra_client_data: {
                    dialog_source: a != null ? a : ""
                }
            }) : o("PolarisLoginLogger").logLoginEvent({
                event_flow: "login_manual",
                event_name: "login_step_view_loaded"
            }), o("PolarisQueryParams").hasForceAuthenticationParam() && Re.current != null && Re.current.focus()
        }, xe = [a, l, K], n[18] = a, n[19] = l, n[20] = K, n[21] = De, n[22] = xe) : (De = n[21], xe = n[22]), d(De, xe);
        var $e = _(!1),
            Pe = $e[0],
            Ne = $e[1],
            Me;
        n[23] === Symbol.for("react.memo_cache_sentinel") ? (Me = r("justknobx")._("912"), n[23] = Me) : Me = n[23];
        var we = Me,
            Ae, Fe;
        n[24] === Symbol.for("react.memo_cache_sentinel") ? (Ae = function() {
            var e = function() {
                if (we) {
                    var e, t = !!((e = document.querySelector("input[name=username]")) != null && e.matches("*:-webkit-autofill"));
                    Ne(t)
                }
            };
            e(), window.setTimeout(e, 200)
        }, Fe = [we], n[24] = Ae, n[25] = Fe) : (Ae = n[24], Fe = n[25]), d(Ae, Fe);
        var Oe;
        n[26] !== ve ? (Oe = function(t) {
            Se(!ve), t.preventDefault()
        }, n[26] = ve, n[27] = Oe) : Oe = n[27];
        var Be = Oe,
            We;
        n[28] !== re ? (We = function() {
            ie ? Ce(!0) : oe(!re)
        }, n[28] = re, n[29] = We) : We = n[29];
        var qe = We,
            Ue = P,
            Ve = $,
            He;
        n[30] !== Pe ? (He = function() {
            Pe && Ne(!1)
        }, n[30] = Pe, n[31] = He) : He = n[31];
        var Ge = He,
            ze = x,
            je;
        n[32] !== se ? (je = o("PolarisUA").isMobile() && se && o("PolarisIsLoggedIn").isLoggedIn(), n[32] = se, n[33] = je) : je = n[33];
        var Ke = je,
            Qe;
        n[34] !== se ? (Qe = o("PolarisUA").isMobile() && !(se && o("PolarisIsLoggedIn").isLoggedIn()), n[34] = se, n[35] = Qe) : Qe = n[35];
        var Xe = Qe,
            Ye = !Y && !ee && !Pe && we,
            Je = !Y || !ee || ee.length < g || Ye,
            Ze;
        n[36] !== se ? (Ze = se && o("PolarisIsLoggedIn").isLoggedIn(), n[36] = se, n[37] = Ze) : Ze = n[37];
        var et = Ze,
            tt = et,
            nt, rt = i == null || i === "" ? void 0 : f,
            ot;
        n[38] !== rt || n[39] !== c || n[40] !== m || n[41] !== C || n[42] !== Ge || n[43] !== Te || n[44] !== Y ? (ot = u.jsx(u.Fragment, {
            children: c != null && C != null && m != null ? u.jsxs("div", {
                className: "x6s0dn4 x78zum5 x1q0g3np xdj266r x11gldyt x1fqp7bg x11hdunq",
                children: [u.jsx("div", {
                    className: "x1ekkm8c x1143rjc xum4auv xj21bgg x972fbf x10w94by x1qhh985 x14e42zd xj87blo xln7xf2 xk390pu xc9qbxq xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x11njtxf x14qfxbe",
                    children: u.jsx(r("CometImage.react"), {
                        alt: s._( /*BTDS*/ "{username}'s profile picture", [s._param("username", C)]),
                        src: m,
                        xstyle: h.profilePicture
                    })
                }), u.jsx("div", {
                    className: "xj87blo x13fj5qh",
                    children: u.jsx(r("IGDSText.react"), {
                        size: "label",
                        textAlign: "start",
                        weight: "normal",
                        children: C
                    })
                })]
            }) : u.jsx(r("PolarisSlimTextInput.react"), {
                "aria-describedby": rt,
                "aria-label": Le,
                "aria-required": "true",
                autoCapitalize: "off",
                autoCorrect: "off",
                className: Te,
                "data-testid": void 0,
                isInputFocused: ze(),
                maxLength: 75,
                name: "username",
                onChange: function(t) {
                    var e = t.target,
                        n = e.value;
                    J(n), Ge()
                },
                onFocus: D,
                placeholder: Le,
                ref: Re,
                value: Y
            })
        }), n[38] = rt, n[39] = c, n[40] = m, n[41] = C, n[42] = Ge, n[43] = Te, n[44] = Y, n[45] = ot) : ot = n[45];
        var at = ot,
            it = o("PolarisAuthStrings").PASSWORD,
            lt = o("PolarisAuthStrings").ONE_TAP_CHECKBOX_TEXT,
            st;
        n[46] !== c || n[47] !== Ge || n[48] !== ee.length ? (st = function(t) {
            var e = t.target,
                n = e.value;
            ee.length === 0 && n.length >= 6 && o("PolarisLoginLogger").logLoginEvent({
                event_name: "login_form_autofill",
                ig_userid: c != null ? c : void 0
            }), te(n), Ge()
        }, n[46] = c, n[47] = Ge, n[48] = ee.length, n[49] = st) : st = n[49];
        var ut = !!ee,
            ct = ve ? "password" : "text",
            dt;
        n[50] !== rt || n[51] !== Be || n[52] !== Te || n[53] !== ve || n[54] !== ee || n[55] !== st || n[56] !== ut || n[57] !== ct ? (dt = u.jsx(r("PolarisSlimTextInput.react"), {
            "aria-describedby": rt,
            "aria-label": it,
            "aria-required": "true",
            autoCapitalize: "off",
            autoCorrect: "off",
            className: Te,
            "data-testid": void 0,
            isInputFocused: ze(),
            isPasswordHidden: ve,
            name: "password",
            onChange: st,
            onFocus: T,
            onPasswordToggle: Be,
            placeholder: it,
            showPasswordToggleLink: ut,
            type: ct,
            value: ee
        }), n[50] = rt, n[51] = Be, n[52] = Te, n[53] = ve, n[54] = ee, n[55] = st, n[56] = ut, n[57] = ct, n[58] = dt) : dt = n[58];
        var mt;
        n[59] !== qe || n[60] !== re || n[61] !== tt || n[62] !== ye ? (mt = tt && u.jsxs(u.Fragment, {
            children: [u.jsxs(r("IGDSBox.react"), {
                direction: "row",
                position: "relative",
                children: [u.jsx(y, {
                    checkboxId: "optIntoOneTap",
                    checkboxOnChange: qe,
                    checkboxState: re,
                    checkboxText: lt,
                    disabled: ie
                }), ie && u.jsx(r("IGDSIconButton.react"), {
                    onClick: qe,
                    padding: 0,
                    children: u.jsx(r("IGDSInfoPanoFilledIcon.react"), {
                        alt: lt,
                        color: "ig-secondary-text",
                        size: 16
                    })
                })]
            }), ye && u.jsx(r("PolarisTooManyAccountsDialog.react"), {
                onClose: function() {
                    Ce(!1)
                }
            })]
        }), n[59] = qe, n[60] = re, n[61] = tt, n[62] = ye, n[63] = mt) : mt = n[63];
        var pt;
        n[64] !== k || n[65] !== Xe || n[66] !== Q ? (pt = Xe && !Q && u.jsx(b, {
            hideForgotPassword: k,
            onClick: Ue
        }), n[64] = k, n[65] = Xe, n[66] = Q, n[67] = pt) : pt = n[67];
        var _t;
        n[68] !== dt || n[69] !== mt || n[70] !== pt ? (_t = u.jsxs(u.Fragment, {
            children: [dt, mt, pt]
        }), n[68] = dt, n[69] = mt, n[70] = pt, n[71] = _t) : _t = n[71];
        var ft = _t,
            gt = Ke ? 4 : 10,
            ht = Ke ? 4 : 10,
            yt = Ke ? 3 : 2,
            Ct = Q ? "barcelona-primary-button" : "ig-primary-button",
            bt;
        n[72] === Symbol.for("react.memo_cache_sentinel") ? (bt = u.jsx(r("IGDSBox.react"), {
            position: "relative",
            children: s._( /*BTDS*/ "Log in")
        }), n[72] = bt) : bt = n[72];
        var vt;
        n[73] !== me || n[74] !== Je || n[75] !== U || n[76] !== Ct ? (vt = u.jsx(r("PolarisIGCoreButton.react"), {
            color: Ct,
            "data-testid": void 0,
            disabled: Je,
            loading: U,
            onClick: me,
            type: "submit",
            children: bt
        }), n[73] = me, n[74] = Je, n[75] = U, n[76] = Ct, n[77] = vt) : vt = n[77];
        var St;
        n[78] !== gt || n[79] !== ht || n[80] !== yt || n[81] !== vt ? (St = u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            marginEnd: gt,
            marginStart: ht,
            marginTop: yt,
            position: "relative",
            children: vt
        }), n[78] = gt, n[79] = ht, n[80] = yt, n[81] = vt, n[82] = St) : St = n[82];
        var Rt;
        n[83] !== k || n[84] !== Q ? (Rt = Q && u.jsx(b, {
            hideForgotPassword: k,
            isThreadsRequest: Q,
            onClick: Ue
        }), n[83] = k, n[84] = Q, n[85] = Rt) : Rt = n[85];
        var Lt;
        n[86] !== St || n[87] !== Rt ? (Lt = u.jsxs(u.Fragment, {
            children: [St, Rt]
        }), n[86] = St, n[87] = Rt, n[88] = Lt) : Lt = n[88];
        var Et = Lt,
            kt;
        n[89] !== at || n[90] !== ft || n[91] !== Et ? (kt = u.jsxs(u.Fragment, {
            children: [at, ft, Et]
        }), n[89] = at, n[90] = ft, n[91] = Et, n[92] = kt) : kt = n[92];
        var It = kt,
            Tt;
        n[93] === Symbol.for("react.memo_cache_sentinel") ? (Tt = u.jsx("div", {
            className: "x1hmvnq2 x11gldyt x91k8ka x11hdunq",
            children: u.jsx(r("PolarisOrBar.react"), {})
        }), n[93] = Tt) : Tt = n[93];
        var Dt = Tt;
        if (!ge) nt = It;
        else if (o("PolarisUA").isMobile() || se) {
            var xt;
            n[94] !== se || n[95] !== ce ? (xt = u.jsx(r("PolarisFacebookLoginButtonRevamped"), {
                isAccountSwitcherOpen: se,
                onClick: ce
            }), n[94] = se, n[95] = ce, n[96] = xt) : xt = n[96];
            var $t;
            n[97] !== It || n[98] !== xt ? ($t = u.jsxs(u.Fragment, {
                children: [xt, Dt, It]
            }), n[97] = It, n[98] = xt, n[99] = $t) : $t = n[99], nt = $t
        } else {
            var Pt;
            n[100] !== se || n[101] !== ce ? (Pt = u.jsx(r("PolarisFacebookLoginButtonRevamped"), {
                isAccountSwitcherOpen: se,
                onClick: ce
            }), n[100] = se, n[101] = ce, n[102] = Pt) : Pt = n[102];
            var Nt;
            n[103] !== It || n[104] !== Pt ? (Nt = u.jsxs(u.Fragment, {
                children: [It, Dt, Pt]
            }), n[103] = It, n[104] = Pt, n[105] = Nt) : Nt = n[105], nt = Nt
        }
        var Mt;
        n[106] !== I ? (Mt = I != null && I !== "" && u.jsx(L, {
            className: "x1roi4f4 xvs91rp xd4r4e8 x1anpbxc x11gldyt x4n8cb0 x11hdunq x2b8uid",
            message: I,
            testid: void 0
        }), n[106] = I, n[107] = Mt) : Mt = n[107];
        var wt;
        n[108] !== z ? (wt = z != null && z !== "" && u.jsx(L, {
            className: "x5n08af xvs91rp xd4r4e8 x1anpbxc x11gldyt x4n8cb0 x11hdunq x2b8uid",
            message: z,
            testid: void 0
        }), n[108] = z, n[109] = wt) : wt = n[109];
        var At;
        n[110] === Symbol.for("react.memo_cache_sentinel") ? (At = {
            className: "x972fbf x10w94by x1qhh985 x14e42zd x78zum5 xdt5ytf xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x11njtxf"
        }, n[110] = At) : At = n[110];
        var Ft = Ke ? 3 : 6,
            Ot;
        n[111] !== nt || n[112] !== Ft ? (Ot = u.jsx(r("IGDSBox.react"), {
            marginTop: Ft,
            position: "relative",
            children: nt
        }), n[111] = nt, n[112] = Ft, n[113] = Ot) : Ot = n[113];
        var Bt;
        n[114] !== i ? (Bt = i != null && i !== "" && u.jsx(E, {
            errorMessage: i
        }), n[114] = i, n[115] = Bt) : Bt = n[115];
        var Wt;
        n[116] !== K || n[117] !== k || n[118] !== Q ? (Wt = u.jsx(S, {
            fromLoggedOutDialog: K,
            hideForgotPassword: k,
            isThreadsRequest: Q,
            onForgotPasswordClick: Ue,
            onNavigate: Ve
        }), n[116] = K, n[117] = k, n[118] = Q, n[119] = Wt) : Wt = n[119];
        var qt;
        n[120] !== O || n[121] !== W || n[122] !== re || n[123] !== ee || n[124] !== V || n[125] !== H || n[126] !== Y ? (qt = H != null && V != null && u.jsx(r("PolarisStopDeletionDialog.react"), {
            onClose: O,
            onStopDeletion: function(t) {
                return W(Y, ee, re, t)
            },
            stopDeletionDate: V,
            stopDeletionNonce: H,
            username: Y
        }), n[120] = O, n[121] = W, n[122] = re, n[123] = ee, n[124] = V, n[125] = H, n[126] = Y, n[127] = qt) : qt = n[127];
        var Ut;
        n[128] !== Ke || n[129] !== G ? (Ut = G === "modal" && !Ke && u.jsx(r("IGDSBox.react"), {
            marginBottom: 6,
            position: "relative"
        }), n[128] = Ke, n[129] = G, n[130] = Ut) : Ut = n[130];
        var Vt;
        n[131] !== me || n[132] !== Ot || n[133] !== Bt || n[134] !== Wt || n[135] !== qt || n[136] !== Ut ? (Vt = u.jsxs("form", babelHelpers.extends({}, At, {
            "data-testid": void 0,
            id: "loginForm",
            method: "post",
            onSubmit: me,
            children: [Ot, Bt, Wt, qt, Ut]
        })), n[131] = me, n[132] = Ot, n[133] = Bt, n[134] = Wt, n[135] = qt, n[136] = Ut, n[137] = Vt) : Vt = n[137];
        var Ht;
        return n[138] !== Mt || n[139] !== wt || n[140] !== Vt ? (Ht = u.jsxs("div", {
            children: [Mt, wt, Vt]
        }), n[138] = Mt, n[139] = wt, n[140] = Vt, n[141] = Ht) : Ht = n[141], Ht
    }

    function T() {
        return r("PolarisLoginQPL").addPointPasswordFocus()
    }

    function D() {
        return r("PolarisLoginQPL").addPointUsernameFocus()
    }

    function x() {
        return !o("PolarisIsLoggedIn").isLoggedIn() && !o("PolarisUA").isMobile()
    }

    function $(e) {
        e === "signup" && r("PolarisLoginQPL").endCancelNavigateToSignup()
    }

    function P() {
        r("PolarisLoginQPL").endCancelNavigateToForgotPassword()
    }

    function N(e) {
        return e.navigation.isAccountSwitcherOpen
    }
    l.default = I
}), 226)