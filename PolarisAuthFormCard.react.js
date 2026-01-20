__d("PolarisAuthFormCard.react", ["fbt", "invariant", "ix", "CometRouteParams", "FBLogger", "IGCoreImage.react", "IGDSBox.react", "IGDSDivider.react", "IGDSIgLogoFilledIcon.react", "IGDSSpinner.react", "IGDSText.react", "IGDSTextVariants.react", "InstagramQueryParamsHelper", "PolarisAppsellUnit.react", "PolarisAuthActionConstants", "PolarisAuthActions", "PolarisAuthTypeSwitcher.react", "PolarisBarcelonaAppSVGIcon.react", "PolarisConfig", "PolarisConsentModal.react", "PolarisExternalLink.react", "PolarisFBConnectActions", "PolarisFBConnectHelpers", "PolarisFBConnectV2LoginForm.react", "PolarisFacebookAccountPicker.react", "PolarisFacebookLoginForm.react", "PolarisIsLoggedIn", "PolarisLandingForm.react", "PolarisLoggedOutContentWallDialogAuthCTAs.react", "PolarisLoggedOutCtaClickLogger", "PolarisLoggedOutCtaImpressionLogger", "PolarisLoggedOutNetzDGReportLink.react", "PolarisLoggedOutUpsellStrings", "PolarisLoginActionClearStopDeletionNonce", "PolarisLoginActionLogin", "PolarisLoginActionLoginWithFBAccessToken", "PolarisLoginActionLoginWithFBJSSDK", "PolarisLoginLogger", "PolarisLoginQPL", "PolarisOneTapLogin", "PolarisOneTapLoginForm.react", "PolarisOneTapLoginStorage", "PolarisQueryParams", "PolarisReactRedux.react", "PolarisSenderNameHelpers", "PolarisSignupForm.react", "PolarisSignupTypes", "PolarisSlimLoginForm.react", "PolarisStrategicWebTraffic", "PolarisTwoFactorForm.react", "PolarisUA", "PolarisUserAvatar.react", "URI", "XPolarisLoginControllerParamsRefineValidator", "nullthrows", "polarisIsEligibleForFacebookLogin", "polarisUserSelectors", "react", "react-compiler-runtime", "stylex", "usePolarisCentralizedUpsellState", "usePolarisLOXMobileHomepageDesign", "usePolarisLoggedInFBUserForHomepage", "usePolarisPageID", "usePolarisRouteConfig", "usePrevious", "useSinglePartialViewImpression", "warning"], (function(t, n, r, o, a, i, l, s, u, c) {
    "use strict";
    var e, d, m, p = m || (m = o("react")),
        _ = m.useEffect,
        f = s._( /*BTDS*/ "Continue without login."),
        g = s._( /*BTDS*/ "Your password has been reset. Please try logging in again."),
        h = s._( /*BTDS*/ "Log in to follow people on Instagram."),
        y = s._( /*BTDS*/ "Two factor authentication lock icon"),
        C = {
            mobileBrandingForwardPadding: {
                paddingTop: "xexx8yu",
                $$css: !0
            },
            mobileBrandPadding: {
                paddingTop: "xnk5j39",
                $$css: !0
            },
            mobileFooterPadding: {
                paddingBottom: "xefzj8c",
                $$css: !0
            },
            redesignedRoot: {
                maxWidth: "x1k7vjkh xusnbm3",
                $$css: !0
            },
            root: {
                color: "x5n08af",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                flexGrow: "x1iyjqo2",
                justifyContent: "xl56j7k x7qam4e",
                marginTop: "x14vqqas x15lw1kp",
                maxWidth: "x1dc814f x1owpceq",
                width: "xh8yej3",
                $$css: !0
            },
            rootModal: {
                marginTop: "xdj266r",
                marginInlineEnd: "x14z9mp",
                marginBottom: "xat24cr",
                marginInlineStart: "x1lziwak",
                maxWidth: "x1319t99",
                width: "xh8yej3",
                $$css: !0
            }
        };

    function b(t) {
        var n = o("react-compiler-runtime").c(86),
            a = t.authTypeOverride,
            i = t.dialogSource,
            l = t.forceLoginIgId,
            s = t.forceLoginProfilePicUrl,
            c = t.forceLoginUsername,
            d = t.fromLoggedOutDialog,
            m = t.hideAppUpsells,
            f = t.hideBorder,
            g = t.hideForgotPassword,
            h = t.intentSource,
            y = t.isPrivacyPortalReq,
            b = t.pageIdentifier,
            S = t.pageType,
            R = t.shouldAutoPickUsername,
            L = t.shouldEnableShortFirstStep,
            E = t.shouldShowBirthdayStepInBaseForm,
            k = t.shouldShowBirthdayTransparency,
            I = t.shouldShowRedesignedSignupPage,
            T = t.showNetzDGReportLink,
            D = t.style,
            x = t.useMobileBrandPadding,
            $ = t.useMobileFooterPadding,
            M = t.usernameHint,
            w = t.xstyle,
            F = d === void 0 ? !1 : d,
            B = m === void 0 ? !1 : m,
            W = g === void 0 ? !1 : g,
            q = y === void 0 ? !1 : y,
            U = E === void 0 ? !1 : E,
            V = T === void 0 ? !1 : T,
            H = D === void 0 ? "default" : D,
            G = x === void 0 ? !0 : x,
            z = $ === void 0 ? !0 : $,
            j = r("usePolarisPageID")(),
            K = b != null ? b : j,
            Q = r("usePolarisLoggedInFBUserForHomepage")(),
            Y = N();
        Q = !Y && o("PolarisUA").isDesktop() ? Q : null;
        var J = o("PolarisReactRedux.react").useSelector(v),
            Z = J.auth,
            ee = Z.authType,
            te = a != null ? a : ee;
        te != null || u(0, 51551);
        var ae = I === !0 && te === o("PolarisAuthActionConstants").AUTH.signup,
            ie = r("usePolarisLOXMobileHomepageDesign")(),
            le = ie.isLOXMobileHomepageDesign,
            se = r("usePolarisRouteConfig")(),
            ue = se.showBrandingPageWithNav,
            ce = le || ue === !0,
            de = r("usePrevious")(te),
            me, pe;
        n[0] !== te || n[1] !== de ? (me = function() {
            !r("PolarisLoginQPL").isActive() && de !== o("PolarisAuthActionConstants").AUTH.login && te === o("PolarisAuthActionConstants").AUTH.login && r("PolarisLoginQPL").start()
        }, pe = [de, te], n[0] = te, n[1] = de, n[2] = me, n[3] = pe) : (me = n[2], pe = n[3]), _(me, pe);
        var _e = o("PolarisReactRedux.react").useStore(),
            fe, ge;
        n[4] !== te || n[5] !== _e ? (fe = function() {
            if (te === o("PolarisAuthActionConstants").AUTH.login || te === o("PolarisAuthActionConstants").AUTH.twoFactor) return (function() {
                var e = _e.getState().auth.authType === o("PolarisAuthActionConstants").AUTH.twoFactor;
                r("PolarisLoginQPL").isActive() && !e && r("PolarisLoginQPL").endCancel()
            })
        }, ge = [te, _e], n[4] = te, n[5] = _e, n[6] = fe, n[7] = ge) : (fe = n[6], ge = n[7]), _(fe, ge);
        var he = o("PolarisReactRedux.react").useDispatch(),
            ye = P(),
            Ce;
        n[8] !== te || n[9] !== Y || n[10] !== Q || n[11] !== ye ? (Ce = function() {
            var e;
            Q != null && ((e = Q) == null ? void 0 : e.profile_name) != null && o("PolarisUA").isDesktop() && !Y && te !== o("PolarisAuthActionConstants").AUTH.fbLogin && te !== o("PolarisAuthActionConstants").AUTH.fbAccountPicker && te !== o("PolarisAuthActionConstants").AUTH.oneTapLogin && ye(o("PolarisAuthActionConstants").AUTH.fbConnectV2)
        }, n[8] = te, n[9] = Y, n[10] = Q, n[11] = ye, n[12] = Ce) : Ce = n[12];
        var be;
        n[13] !== te || n[14] !== he || n[15] !== Y || n[16] !== Q || n[17] !== ye || n[18] !== de ? (be = [de, te, Q, Y, he, ye], n[13] = te, n[14] = he, n[15] = Y, n[16] = Q, n[17] = ye, n[18] = de, n[19] = be) : be = n[19], _(Ce, be);
        var ve;
        n[20] !== te || n[21] !== ce || n[22] !== ae || n[23] !== H || n[24] !== G || n[25] !== z || n[26] !== w ? (ve = (e || (e = r("stylex"))).props(C.root, H === "modal" && C.rootModal, ae && C.redesignedRoot, o("PolarisUA").isMobile() && !!z && C.mobileFooterPadding, o("PolarisUA").isMobile() && te === o("PolarisAuthActionConstants").AUTH.none && G && (ce ? C.mobileBrandingForwardPadding : C.mobileBrandPadding), w), n[20] = te, n[21] = ce, n[22] = ae, n[23] = H, n[24] = G, n[25] = z, n[26] = w, n[27] = ve) : ve = n[27];
        var Se;
        n[28] !== te || n[29] !== f || n[30] !== ae || n[31] !== H ? (Se = {
            0: {
                className: "x6s0dn4 xvbhtw8 x1pmru9 x1yvgwvq xjd31um x1ixjvfu xwt6s21 xkqq1k2 x91jh78 x1xkn691 x4oqio7 x13fuv20 x1qgpocp x18b5jzi xa0kie1 x1q0q8m5 xxrrrr8 x1t7ytsu x141z70w x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x78zum5 xjl7jj xdt5ytf x2lah0s xln7xf2 xk390pu xdj266r x14z9mp x1lziwak xyorhqc xzboxd6 x889kno xyri2b x1a8lsjc x1c1uobl x1n2onr6 x11njtxf"
            },
            4: {
                className: "x6s0dn4 x1yvgwvq xjd31um x1ixjvfu xwt6s21 xkqq1k2 x91jh78 x1xkn691 x4oqio7 x13fuv20 x1qgpocp x18b5jzi xa0kie1 x1q0q8m5 xxrrrr8 x1t7ytsu x141z70w x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x78zum5 xjl7jj xdt5ytf x2lah0s xln7xf2 xk390pu x1n2onr6 x11njtxf x7r02ix xdj266r x14z9mp xat24cr x1lziwak xyri2b x18d9i69 x1c1uobl xz9dl7a xh8yej3"
            },
            2: {
                className: "x6s0dn4 xvbhtw8 x1pmru9 x1yvgwvq xjd31um x1ixjvfu xwt6s21 xkqq1k2 x91jh78 x1xkn691 x4oqio7 x9f619 x78zum5 xjl7jj xdt5ytf x2lah0s xln7xf2 xk390pu xdj266r x14z9mp x1lziwak xyorhqc xzboxd6 x889kno xyri2b x1a8lsjc x1c1uobl x1n2onr6 x11njtxf x1ejq31n x18oe1m7 x1sy0etr xstzfhl x972fbf x10w94by x1qhh985 x14e42zd"
            },
            6: {
                className: "x6s0dn4 x1yvgwvq xjd31um x1ixjvfu xwt6s21 xkqq1k2 x91jh78 x1xkn691 x4oqio7 x9f619 x78zum5 xjl7jj xdt5ytf x2lah0s xln7xf2 xk390pu x1n2onr6 x11njtxf x7r02ix xdj266r x14z9mp xat24cr x1lziwak xyri2b x18d9i69 x1c1uobl xz9dl7a xh8yej3 x1ejq31n x18oe1m7 x1sy0etr xstzfhl x972fbf x10w94by x1qhh985 x14e42zd"
            },
            1: {
                className: "x6s0dn4 xvbhtw8 x1pmru9 x1yvgwvq xjd31um x1ixjvfu xwt6s21 xkqq1k2 x91jh78 x1xkn691 x4oqio7 x13fuv20 x1qgpocp x18b5jzi xa0kie1 x1q0q8m5 xxrrrr8 x1t7ytsu x141z70w x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x78zum5 xjl7jj xdt5ytf x2lah0s xln7xf2 xk390pu x1n2onr6 x11njtxf xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl"
            },
            5: {
                className: "x6s0dn4 x1yvgwvq xjd31um x1ixjvfu xwt6s21 xkqq1k2 x91jh78 x1xkn691 x4oqio7 x13fuv20 x1qgpocp x18b5jzi xa0kie1 x1q0q8m5 xxrrrr8 x1t7ytsu x141z70w x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x78zum5 xjl7jj xdt5ytf x2lah0s xln7xf2 xk390pu x1n2onr6 x11njtxf x7r02ix xh8yej3 xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl"
            },
            3: {
                className: "x6s0dn4 xvbhtw8 x1pmru9 x1yvgwvq xjd31um x1ixjvfu xwt6s21 xkqq1k2 x91jh78 x1xkn691 x4oqio7 x9f619 x78zum5 xjl7jj xdt5ytf x2lah0s xln7xf2 xk390pu x1n2onr6 x11njtxf x1ejq31n x18oe1m7 x1sy0etr xstzfhl x972fbf x10w94by x1qhh985 x14e42zd xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl"
            },
            7: {
                className: "x6s0dn4 x1yvgwvq xjd31um x1ixjvfu xwt6s21 xkqq1k2 x91jh78 x1xkn691 x4oqio7 x9f619 x78zum5 xjl7jj xdt5ytf x2lah0s xln7xf2 xk390pu x1n2onr6 x11njtxf x7r02ix xh8yej3 x1ejq31n x18oe1m7 x1sy0etr xstzfhl x972fbf x10w94by x1qhh985 x14e42zd xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl"
            }
        } [(H === "modal") << 2 | !!(f === !0 || ae) << 1 | (te === o("PolarisAuthActionConstants").AUTH.fbConnectV2 && H !== "modal") << 0], n[28] = te, n[29] = f, n[30] = ae, n[31] = H, n[32] = Se) : Se = n[32];
        var Re;
        n[33] !== te || n[34] !== K || n[35] !== ce || n[36] !== ae ? (Re = !ce && p.jsx(X, {
            authType: te,
            pageID: K,
            shouldShowRedesignedSignup: ae
        }), n[33] = te, n[34] = K, n[35] = ce, n[36] = ae, n[37] = Re) : Re = n[37];
        var Le;
        n[38] !== te || n[39] !== i || n[40] !== l || n[41] !== s || n[42] !== c || n[43] !== F || n[44] !== W || n[45] !== h || n[46] !== q || n[47] !== Q || n[48] !== K || n[49] !== S || n[50] !== R || n[51] !== L || n[52] !== U || n[53] !== k || n[54] !== ae || n[55] !== H || n[56] !== M ? (Le = p.jsx(O, {
            authType: te,
            dialogSource: i,
            forceLoginIgId: l,
            forceLoginProfilePicUrl: s,
            forceLoginUsername: c,
            fromLoggedOutDialog: F,
            hideForgotPassword: W,
            intentSource: h,
            isPrivacyPortalReq: q,
            loggedInFBUser: Q,
            pageID: K,
            pageType: S,
            shouldAutoPickUsername: R,
            shouldEnableShortFirstStep: L,
            shouldShowBirthdayStepInBaseForm: U,
            shouldShowBirthdayTransparency: k,
            shouldShowRedesignedSignup: ae,
            style: H,
            usernameHint: M
        }), n[38] = te, n[39] = i, n[40] = l, n[41] = s, n[42] = c, n[43] = F, n[44] = W, n[45] = h, n[46] = q, n[47] = Q, n[48] = K, n[49] = S, n[50] = R, n[51] = L, n[52] = U, n[53] = k, n[54] = ae, n[55] = H, n[56] = M, n[57] = Le) : Le = n[57];
        var Ee;
        n[58] !== te || n[59] !== Le ? (Ee = p.jsx(A, {
            authType: te,
            children: Le
        }), n[58] = te, n[59] = Le, n[60] = Ee) : Ee = n[60];
        var ke;
        n[61] !== K || n[62] !== V ? (ke = p.jsx(ne, {
            pageID: K,
            showNetzDGReportLink: V
        }), n[61] = K, n[62] = V, n[63] = ke) : ke = n[63];
        var Ie;
        n[64] === Symbol.for("react.memo_cache_sentinel") ? (Ie = p.jsx(re, {}), n[64] = Ie) : Ie = n[64];
        var Te;
        n[65] !== Se || n[66] !== Re || n[67] !== Ee || n[68] !== ke ? (Te = p.jsxs("div", babelHelpers.extends({}, Se, {
            "data-testid": void 0,
            children: [Re, Ee, ke, Ie]
        })), n[65] = Se, n[66] = Re, n[67] = Ee, n[68] = ke, n[69] = Te) : Te = n[69];
        var De;
        n[70] === Symbol.for("react.memo_cache_sentinel") ? (De = p.jsx(r("PolarisConsentModal.react"), {}), n[70] = De) : De = n[70];
        var xe;
        n[71] !== te || n[72] !== l || n[73] !== F || n[74] !== B || n[75] !== f || n[76] !== Q || n[77] !== K || n[78] !== S || n[79] !== ae || n[80] !== H ? (xe = ae !== !0 && p.jsx(oe, {
            authType: te,
            forceLoginIgId: l,
            fromLoggedOutDialog: F,
            hideAppUpsells: B,
            hideBorder: f,
            loggedInFBUser: Q,
            pageId: K,
            pageType: S,
            style: H
        }), n[71] = te, n[72] = l, n[73] = F, n[74] = B, n[75] = f, n[76] = Q, n[77] = K, n[78] = S, n[79] = ae, n[80] = H, n[81] = xe) : xe = n[81];
        var $e;
        return n[82] !== ve || n[83] !== Te || n[84] !== xe ? ($e = p.jsxs("div", babelHelpers.extends({}, ve, {
            children: [Te, De, xe]
        })), n[82] = ve, n[83] = Te, n[84] = xe, n[85] = $e) : $e = n[85], $e
    }

    function v(e) {
        return e
    }

    function S(e, t, n) {
        var a = o("react-compiler-runtime").c(4),
            i;
        return a[0] !== e || a[1] !== t || a[2] !== n ? (i = {
            onImpressionStart: function() {
                e || o("PolarisLoggedOutCtaImpressionLogger").logLoggedOutCtaImpressionEvent("auth_form", n, {}, t != null ? t : void 0)
            }
        }, a[0] = e, a[1] = t, a[2] = n, a[3] = i) : i = a[3], r("useSinglePartialViewImpression")(i)
    }

    function R(e) {
        var t = r("usePolarisCentralizedUpsellState")(),
            n = t[0],
            a = n.isProfileOrPostPage;
        return e === o("PolarisAuthActionConstants").AUTH.signup && a
    }

    function L(e) {
        var t = o("react-compiler-runtime").c(4),
            n = o("PolarisReactRedux.react").useSelector(E),
            a = n.auth,
            i = a.signup,
            l = r("usePolarisCentralizedUpsellState")(),
            s = l[0],
            u = s.isProfileOrPostPage,
            c;
        return t[0] !== e || t[1] !== u || t[2] !== (i == null ? void 0 : i.step) ? (c = !o("PolarisIsLoggedIn").isLoggedIn() && o("PolarisUA").isDesktop() && u && e !== o("PolarisAuthActionConstants").AUTH.fbConnectV2 && (e === o("PolarisAuthActionConstants").AUTH.signup ? (i == null ? void 0 : i.step) === o("PolarisSignupTypes").STEP.base : !0), t[0] = e, t[1] = u, t[2] = i == null ? void 0 : i.step, t[3] = c) : c = t[3], c
    }

    function E(e) {
        return e
    }

    function k() {
        var e = o("react-compiler-runtime").c(6),
            t = o("PolarisReactRedux.react").useSelector(I),
            n = t.fb,
            r = n.authResponse,
            a = n.igProfile,
            i = n.igProfiles,
            l = n.igSSODisabled;
        if (a == null) return null;
        var s = r == null ? void 0 : r.userID,
            u;
        return e[0] !== a.profilePictureUrl || e[1] !== a.username || e[2] !== i || e[3] !== l || e[4] !== s ? (u = {
            fbUserID: s,
            igSSODisabled: l,
            linkedIGProfiles: i,
            profilePictureUrl: a.profilePictureUrl,
            username: a.username
        }, e[0] = a.profilePictureUrl, e[1] = a.username, e[2] = i, e[3] = l, e[4] = s, e[5] = u) : u = e[5], u
    }

    function I(e) {
        return e
    }

    function T() {
        var e, t, n = o("PolarisReactRedux.react").useSelector(D),
            r = n.auth,
            a = r.login,
            i = r.twoFactor;
        return (a == null ? void 0 : a.errorMessage) != null ? a.errorMessage : (i == null || (e = i.message) == null ? void 0 : e.isError) === !0 && (i == null || (t = i.message) == null ? void 0 : t.text) != null ? i.message.text : null
    }

    function D(e) {
        return e
    }

    function x() {
        var e, t, n, r = o("PolarisReactRedux.react").useSelector($),
            a = r.auth,
            i = a.login,
            l = a.signup,
            s = a.twoFactor;
        return (e = (t = (n = i == null ? void 0 : i.requestInFlight) != null ? n : l == null ? void 0 : l.requestInFlight) != null ? t : s == null ? void 0 : s.requestInFlight) != null ? e : !1
    }

    function $(e) {
        return e
    }

    function P() {
        var e = o("react-compiler-runtime").c(2),
            t = o("PolarisReactRedux.react").useDispatch(),
            n;
        return e[0] !== t ? (n = function(n) {
            t(o("PolarisAuthActions").switchAuthType(n))
        }, e[0] = t, e[1] = n) : n = e[1], n
    }

    function N() {
        var e = o("react-compiler-runtime").c(2),
            t = o("PolarisReactRedux.react").useSelector(w),
            n = t.auth,
            a = n.next,
            i;
        if (e[0] !== a) {
            i = Symbol.for("react.early_return_sentinel");
            e: {
                var l = new(d || (d = r("URI")))(a),
                    s = l.getPath(),
                    u = l.getDomain();
                if (u === "" && s === "/oauth/authorize") {
                    var c, m = l.getQueryData(),
                        p = (c = m.scope) == null ? void 0 : c.split(",");
                    i = (p == null ? void 0 : p.every(M)) === !0;
                    break e
                }
            }
            e[0] = a, e[1] = i
        } else i = e[1];
        return i !== Symbol.for("react.early_return_sentinel") ? i : !1
    }

    function M(e) {
        return e.startsWith("threads_")
    }

    function w(e) {
        return e
    }

    function A(e) {
        var t = o("react-compiler-runtime").c(1),
            n = e.authType,
            a = e.children,
            i = o("PolarisReactRedux.react").useSelector(F),
            l = i.auth,
            s = l.isFBLoggedIn;
        if ((n === o("PolarisAuthActionConstants").AUTH.fbLogin || n === o("PolarisAuthActionConstants").AUTH.fbAccountPicker) && s == null) {
            var u;
            return t[0] === Symbol.for("react.memo_cache_sentinel") ? (u = p.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                justifyContent: "center",
                minHeight: 160,
                position: "relative",
                children: p.jsx(r("IGDSSpinner.react"), {
                    size: "small"
                })
            }), t[0] = u) : u = t[0], u
        }
        return a
    }

    function F(e) {
        return e
    }

    function O(e) {
        var t = o("react-compiler-runtime").c(36),
            n = e.authType,
            a = e.dialogSource,
            i = e.forceLoginIgId,
            l = e.forceLoginProfilePicUrl,
            s = e.forceLoginUsername,
            u = e.fromLoggedOutDialog,
            c = e.hideForgotPassword,
            d = e.intentSource,
            m = e.isPrivacyPortalReq,
            _ = e.loggedInFBUser,
            f = e.pageID,
            g = e.pageType,
            h = e.shouldAutoPickUsername,
            y = e.shouldEnableShortFirstStep,
            C = e.shouldShowBirthdayStepInBaseForm,
            b = e.shouldShowBirthdayTransparency,
            v = e.shouldShowRedesignedSignup,
            S = e.style,
            R = e.usernameHint,
            L = m === void 0 ? !1 : m,
            E = h === void 0 ? !1 : h,
            I = y === void 0 ? !1 : y,
            T = C === void 0 ? !1 : C,
            D = v === void 0 ? !1 : v,
            x = o("PolarisReactRedux.react").useSelector(B),
            $ = x.auth,
            P = $.isFBLoggedIn,
            M = k(),
            w = N(),
            A = i != null,
            F = (n === o("PolarisAuthActionConstants").AUTH.fbLogin || n === o("PolarisAuthActionConstants").AUTH.fbAccountPicker) && P === !0 && !!M;
        if (n === o("PolarisAuthActionConstants").AUTH.fbConnectV2 && _ != null && _.profile_name != null) {
            var O;
            return t[0] === Symbol.for("react.memo_cache_sentinel") ? (O = p.jsx(z, {}), t[0] = O) : O = t[0], O
        } else if (n === o("PolarisAuthActionConstants").AUTH.signup && !o("PolarisUA").isMobile()) {
            var V;
            return t[1] !== n || t[2] !== u || t[3] !== d || t[4] !== f || t[5] !== E || t[6] !== I || t[7] !== T || t[8] !== b || t[9] !== D || t[10] !== S ? (V = p.jsx(W, {
                authType: n,
                fromLoggedOutDialog: u,
                intentSource: d,
                pageID: f,
                shouldAutoPickUsername: E,
                shouldEnableShortFirstStep: I,
                shouldShowBirthdayStepInBaseForm: T,
                shouldShowBirthdayTransparency: b,
                shouldShowRedesignedSignup: D,
                style: S
            }), t[1] = n, t[2] = u, t[3] = d, t[4] = f, t[5] = E, t[6] = I, t[7] = T, t[8] = b, t[9] = D, t[10] = S, t[11] = V) : V = t[11], V
        } else if (n === o("PolarisAuthActionConstants").AUTH.twoFactor) {
            var H;
            return t[12] !== L || t[13] !== f || t[14] !== S ? (H = p.jsx(q, {
                isPrivacyPortalReq: L,
                pageID: f,
                style: S
            }), t[12] = L, t[13] = f, t[14] = S, t[15] = H) : H = t[15], H
        } else if (!A && F && !w && (M == null ? void 0 : M.igSSODisabled) !== !0) {
            var Q;
            return t[16] !== n || t[17] !== f || t[18] !== g ? (Q = p.jsx(U, {
                authType: n,
                pageID: f,
                pageType: g
            }), t[16] = n, t[17] = f, t[18] = g, t[19] = Q) : Q = t[19], Q
        } else if (!A && o("PolarisOneTapLogin").isOneTapLoginEligible() && n === o("PolarisAuthActionConstants").AUTH.oneTapLogin) {
            var X;
            return t[20] !== n ? (X = p.jsx(G, {
                authType: n
            }), t[20] = n, t[21] = X) : X = t[21], X
        } else if (o("PolarisUA").isMobile() && n === o("PolarisAuthActionConstants").AUTH.none) {
            var Y;
            return t[22] !== f ? (Y = p.jsx(j, {
                pageID: f
            }), t[22] = f, t[23] = Y) : Y = t[23], Y
        }
        r("warning")(n === o("PolarisAuthActionConstants").AUTH.login || n === o("PolarisAuthActionConstants").AUTH.oneTapLogin || n === o("PolarisAuthActionConstants").AUTH.multiStepSignup, 'Expected authType to be "login or oneTapLogin"; got "%s"', n);
        var J;
        return t[24] !== a || t[25] !== i || t[26] !== l || t[27] !== s || t[28] !== u || t[29] !== c || t[30] !== d || t[31] !== L || t[32] !== f || t[33] !== S || t[34] !== R ? (J = p.jsx(K, {
            dialogSource: a,
            forceLoginIgId: i,
            forceLoginProfilePicUrl: l,
            forceLoginUsername: s,
            fromLoggedOutDialog: u,
            hideForgotPassword: c,
            intentSource: d,
            isPrivacyPortalReq: L,
            pageID: f,
            style: S,
            usernameHint: R
        }), t[24] = a, t[25] = i, t[26] = l, t[27] = s, t[28] = u, t[29] = c, t[30] = d, t[31] = L, t[32] = f, t[33] = S, t[34] = R, t[35] = J) : J = t[35], J
    }

    function B(e) {
        return e
    }

    function W(e) {
        var t = o("react-compiler-runtime").c(14),
            n = e.authType,
            a = e.fromLoggedOutDialog,
            i = e.intentSource,
            l = e.pageID,
            s = e.shouldAutoPickUsername,
            u = e.shouldEnableShortFirstStep,
            c = e.shouldShowBirthdayStepInBaseForm,
            d = e.shouldShowBirthdayTransparency,
            m = e.shouldShowRedesignedSignup,
            _ = e.style,
            f = s === void 0 ? !1 : s,
            g = u === void 0 ? !1 : u,
            h = c === void 0 ? !1 : c,
            y = m === void 0 ? !1 : m,
            C = S(a, i, l),
            b = x(),
            v = R(n),
            L = r("usePolarisCentralizedUpsellState")(),
            E = L[0],
            k = E.isProfileOrPostPage;
        if (v) {
            var I;
            return t[0] === Symbol.for("react.memo_cache_sentinel") ? (I = p.jsx(r("PolarisLoggedOutContentWallDialogAuthCTAs.react"), {}), t[0] = I) : I = t[0], I
        }
        var T;
        t[1] !== k || t[2] !== l || t[3] !== b || t[4] !== f || t[5] !== g || t[6] !== h || t[7] !== d || t[8] !== y || t[9] !== _ ? (T = p.jsx(r("PolarisSignupForm.react"), {
            hideHeader: k,
            pageIdentifier: l,
            requestInFlight: b,
            shouldAutoPickUsername: f,
            shouldEnableShortFirstStep: g,
            shouldShowBirthdayStepInBaseForm: h,
            shouldShowBirthdayTransparency: d,
            shouldShowRedesignedSignup: y,
            style: _
        }), t[1] = k, t[2] = l, t[3] = b, t[4] = f, t[5] = g, t[6] = h, t[7] = d, t[8] = y, t[9] = _, t[10] = T) : T = t[10];
        var D;
        return t[11] !== C || t[12] !== T ? (D = p.jsx("div", {
            ref: C,
            children: T
        }), t[11] = C, t[12] = T, t[13] = D) : D = t[13], D
    }

    function q(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.isPrivacyPortalReq,
            a = e.pageID,
            i = e.style,
            l = n === void 0 ? !1 : n,
            s = T(),
            u = x(),
            c = s || "",
            d;
        return t[0] !== l || t[1] !== a || t[2] !== u || t[3] !== i || t[4] !== c ? (d = p.jsx(r("PolarisTwoFactorForm.react"), {
            errorMessage: c,
            isPrivacyPortalReq: l,
            pageIdentifier: a,
            requestInFlight: u,
            style: i
        }), t[0] = l, t[1] = a, t[2] = u, t[3] = i, t[4] = c, t[5] = d) : d = t[5], d
    }

    function U(e) {
        var t = o("react-compiler-runtime").c(31),
            n = e.authType,
            a = e.pageID,
            i = e.pageType,
            l = o("PolarisReactRedux.react").useSelector(H),
            s = l.auth,
            u = l.fb,
            c = s.login,
            d = u.status,
            m = o("PolarisReactRedux.react").useDispatch(),
            _ = k(),
            f = T(),
            g = P(),
            h = x(),
            y = L(n),
            C;
        if (t[0] !== (_ == null ? void 0 : _.linkedIGProfiles)) {
            var b;
            C = (b = _ == null ? void 0 : _.linkedIGProfiles) != null ? b : [], t[0] = _ == null ? void 0 : _.linkedIGProfiles, t[1] = C
        } else C = t[1];
        var v = C,
            S;
        t[2] !== m || t[3] !== a ? (S = function(t) {
            t != null ? (o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("login_with_fb", "auth_form", a), m(o("PolarisLoginActionLoginWithFBJSSDK").loginWithFBJSSDK({
                pageID: a,
                source: a
            }, t))) : (o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("fb_connect", "auth_form", a), o("PolarisFBConnectHelpers").redirectToFBOAuth("/", a).catch(V))
        }, t[2] = m, t[3] = a, t[4] = S) : S = t[4];
        var R = S,
            E = !!_ && o("PolarisFBConnectHelpers").isFBCUnique(_.username),
            I = v.length <= 1,
            D = o("PolarisQueryParams").getShouldRefreshFBCookie();
        if (o("PolarisOneTapLogin").isOneTapLoginEligible() && n !== o("PolarisAuthActionConstants").AUTH.fbAccountPicker && (!D || I)) {
            var $;
            t[5] === Symbol.for("react.memo_cache_sentinel") ? ($ = o("PolarisOneTapLoginStorage").getLoginNonces(), t[5] = $) : $ = t[5];
            var N = $;
            if (Object.values(N).length >= 1 || E) {
                var M = E && I ? _ : null,
                    w = E && I ? R : void 0,
                    A = !y,
                    F;
                return t[6] !== M || t[7] !== w || t[8] !== A ? (F = p.jsx(r("PolarisOneTapLoginForm.react"), {
                    fbConnectedUser: M,
                    loginNonces: N,
                    onRequestFBLogin: w,
                    showSingleAccountProfilePicture: A
                }), t[6] = M, t[7] = w, t[8] = A, t[9] = F) : F = t[9], F
            }
        } else if (v.length > 1 && E) {
            var O;
            t[10] !== (c == null ? void 0 : c.deletionNonce) || t[11] !== m || t[12] !== a ? (O = function(t) {
                m(o("PolarisLoginActionLoginWithFBAccessToken").loginWithFBAccessToken({
                    pageID: a,
                    skipped: !1,
                    source: "fbSignupPage"
                }, t, c == null ? void 0 : c.deletionNonce))
            }, t[10] = c == null ? void 0 : c.deletionNonce, t[11] = m, t[12] = a, t[13] = O) : O = t[13];
            var B = O,
                W;
            return t[14] !== v || t[15] !== B ? (W = p.jsx(r("PolarisFacebookAccountPicker.react"), {
                fbConnectedIgProfiles: v,
                onRequestFBLogin: B
            }), t[14] = v, t[15] = B, t[16] = W) : W = t[16], W
        }
        var q;
        t[17] !== d || t[18] !== g ? (q = function(t) {
            o("PolarisLoginLogger").logLoginEvent({
                event_name: "fb_switch_accounts_click",
                fbconnect_status: d
            }), g(t)
        }, t[17] = d, t[18] = g, t[19] = q) : q = t[19];
        var U = q,
            G;
        t[20] !== _ ? (G = r("nullthrows")(_), t[20] = _, t[21] = G) : G = t[21];
        var z = i != null ? i : void 0,
            j;
        return t[22] !== d || t[23] !== U || t[24] !== f || t[25] !== R || t[26] !== a || t[27] !== h || t[28] !== G || t[29] !== z ? (j = p.jsx(r("PolarisFacebookLoginForm.react"), {
            accountInfo: G,
            errorMessage: f,
            fbConnectStatus: d,
            onRequestLogin: R,
            onSwitchAccountsClick: U,
            pageID: a,
            pageType: z,
            requestInFlight: h
        }), t[22] = d, t[23] = U, t[24] = f, t[25] = R, t[26] = a, t[27] = h, t[28] = G, t[29] = z, t[30] = j) : j = t[30], j
    }

    function V(e) {
        return r("FBLogger")("ig_web").catching(e).mustfix("unexpected")
    }

    function H(e) {
        return e
    }

    function G(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.authType,
            a = L(n),
            i;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = o("PolarisOneTapLoginStorage").getLoginNonces(), t[0] = i) : i = t[0];
        var l = !a,
            s;
        return t[1] !== l ? (s = p.jsx(r("PolarisOneTapLoginForm.react"), {
            loginNonces: i,
            showSingleAccountProfilePicture: l
        }), t[1] = l, t[2] = s) : s = t[2], s
    }

    function z() {
        var e = o("react-compiler-runtime").c(1),
            t;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = p.jsx(r("PolarisFBConnectV2LoginForm.react"), {}), e[0] = t) : t = e[0], t
    }

    function j(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.pageID,
            a;
        t[0] !== n ? (a = {
            onImpressionStart: function() {
                o("PolarisLoggedOutCtaImpressionLogger").logLoggedOutCtaImpressionEvent("full_page", n)
            }
        }, t[0] = n, t[1] = a) : a = t[1];
        var i = r("useSinglePartialViewImpression")(a),
            l;
        return t[2] !== i ? (l = p.jsx(r("PolarisLandingForm.react"), {
            ref: i
        }), t[2] = i, t[3] = l) : l = t[3], l
    }

    function K(e) {
        var t = o("react-compiler-runtime").c(48),
            n = e.dialogSource,
            a = e.forceLoginIgId,
            i = e.forceLoginProfilePicUrl,
            l = e.forceLoginUsername,
            s = e.fromLoggedOutDialog,
            u = e.hideForgotPassword,
            c = e.intentSource,
            d = e.isPrivacyPortalReq,
            m = e.pageID,
            _ = e.style,
            f = e.usernameHint,
            y = d === void 0 ? !1 : d,
            C = o("PolarisReactRedux.react").useSelector(Q),
            b = C.auth,
            v = C.fb,
            R = b.isFBLoggedIn,
            L = b.login,
            E = b.next,
            I = v.status,
            D = o("PolarisReactRedux.react").useDispatch(),
            $ = P(),
            M = S(s, c, m),
            w = N(),
            A = k(),
            F = L && L.source === "follow" ? h : "",
            O = T(),
            B = x(),
            W = L && L.wasPasswordJustReset ? g : "",
            q;
        t[0] !== D || t[1] !== s || t[2] !== y || t[3] !== m ? (q = function(t, n, r) {
            D(o("PolarisLoginActionLogin").login(t, n, {
                source: m
            }, r, !1, null, s, y))
        }, t[0] = D, t[1] = s, t[2] = y, t[3] = m, t[4] = q) : q = t[4];
        var U = q,
            V;
        t[5] !== D ? (V = function(t) {
            D(o("PolarisFBConnectActions").setShowSSODisabledModal(t))
        }, t[5] = D, t[6] = V) : V = t[6];
        var H = V,
            G;
        t[7] !== D || t[8] !== s || t[9] !== m ? (G = function(t, n, r, a) {
            D(o("PolarisLoginActionLogin").login(t, n, {
                source: m
            }, r, !1, a, s))
        }, t[7] = D, t[8] = s, t[9] = m, t[10] = G) : G = t[10];
        var z = G,
            j;
        t[11] !== D ? (j = function() {
            D(o("PolarisLoginActionClearStopDeletionNonce").clearStopDeletionNonce())
        }, t[11] = D, t[12] = j) : j = t[12];
        var K = j,
            X;
        t[13] !== (A == null ? void 0 : A.igSSODisabled) || t[14] !== (A == null ? void 0 : A.linkedIGProfiles) || t[15] !== (A == null ? void 0 : A.username) || t[16] !== H || t[17] !== $ ? (X = function() {
            var e, t = (e = A == null ? void 0 : A.linkedIGProfiles) != null ? e : [];
            (A == null ? void 0 : A.igSSODisabled) === !0 ? ($(o("PolarisAuthActionConstants").AUTH.login), H(A == null ? void 0 : A.username)) : t.length > 1 ? $(o("PolarisAuthActionConstants").AUTH.fbAccountPicker) : $(o("PolarisAuthActionConstants").AUTH.fbLogin)
        }, t[13] = A == null ? void 0 : A.igSSODisabled, t[14] = A == null ? void 0 : A.linkedIGProfiles, t[15] = A == null ? void 0 : A.username, t[16] = H, t[17] = $, t[18] = X) : X = t[18];
        var Y = X,
            J;
        t[19] === Symbol.for("react.memo_cache_sentinel") ? (J = {
            className: "xod5an3 x1dc814f xh8yej3"
        }, t[19] = J) : J = t[19];
        var Z;
        t[20] === Symbol.for("react.memo_cache_sentinel") ? (Z = r("polarisIsEligibleForFacebookLogin")(), t[20] = Z) : Z = t[20];
        var ee = !!R,
            te = (A == null ? void 0 : A.igSSODisabled) === !0,
            ne = L == null ? void 0 : L.deletionDate,
            re = L == null ? void 0 : L.deletionNonce,
            oe = f != null ? f : void 0,
            ae;
        t[21] !== n || t[22] !== I || t[23] !== a || t[24] !== i || t[25] !== l || t[26] !== s || t[27] !== Y || t[28] !== u || t[29] !== F || t[30] !== w || t[31] !== O || t[32] !== E || t[33] !== K || t[34] !== U || t[35] !== z || t[36] !== B || t[37] !== _ || t[38] !== W || t[39] !== ee || t[40] !== te || t[41] !== ne || t[42] !== re || t[43] !== oe ? (ae = p.jsx(r("PolarisSlimLoginForm.react"), {
            dialogSource: n,
            errorMessage: O,
            fbConnectStatus: I,
            forceLoginIgId: a,
            forceLoginProfilePicUrl: i,
            forceLoginUsername: l,
            fromLoggedOutDialog: s,
            hideFBLogin: !Z,
            hideForgotPassword: u,
            infoMessage: F,
            isFBLoggedIn: ee,
            isIGSSODisabled: te,
            isThreadsRequest: w,
            nextUrl: E,
            onClearStopDeletionNonce: K,
            onLoginWithFBClick: Y,
            onStopAccountDeletion: z,
            onSubmit: U,
            requestInFlight: B,
            stopDeletionDate: ne,
            stopDeletionNonce: re,
            style: _,
            successMessage: W,
            usernameHint: oe
        }), t[21] = n, t[22] = I, t[23] = a, t[24] = i, t[25] = l, t[26] = s, t[27] = Y, t[28] = u, t[29] = F, t[30] = w, t[31] = O, t[32] = E, t[33] = K, t[34] = U, t[35] = z, t[36] = B, t[37] = _, t[38] = W, t[39] = ee, t[40] = te, t[41] = ne, t[42] = re, t[43] = oe, t[44] = ae) : ae = t[44];
        var ie;
        return t[45] !== M || t[46] !== ae ? (ie = p.jsx("div", babelHelpers.extends({}, J, {
            ref: M,
            children: ae
        })), t[45] = M, t[46] = ae, t[47] = ie) : ie = t[47], ie
    }

    function Q(e) {
        return e
    }

    function X(e) {
        var t = o("react-compiler-runtime").c(9),
            n = e.authType,
            a = e.pageID,
            i = e.shouldShowRedesignedSignup,
            l = o("PolarisReactRedux.react").useSelector(Y),
            s = l.auth,
            u = s.signup,
            c = L(n),
            d = r("usePolarisCentralizedUpsellState")(),
            m = d[0],
            _ = m.isProfileOrPostPage,
            f = m.lastViewedOwnerID,
            g;
        t[0] !== _ || t[1] !== f ? (g = function(t) {
            var e;
            return _ && f != null ? (e = o("polarisUserSelectors").maybeGetUserById(t, f)) != null ? e : {} : {}
        }, t[0] = _, t[1] = f, t[2] = g) : g = t[2];
        var h = o("PolarisReactRedux.react").useSelector(g),
            y = !c && o("PolarisUA").isDesktop() && n === o("PolarisAuthActionConstants").AUTH.signup ? (u == null ? void 0 : u.step) === o("PolarisSignupTypes").STEP.base : !0;
        if (c && (h == null ? void 0 : h.username) != null) {
            var C;
            return t[3] !== a || t[4] !== h ? (C = p.jsx(ee, {
                pageID: a,
                user: h
            }), t[3] = a, t[4] = h, t[5] = C) : C = t[5], C
        } else if (y) {
            var b;
            return t[6] !== n || t[7] !== i ? (b = p.jsx(J, {
                authType: n,
                shouldShowRedesignedSignup: i
            }), t[6] = n, t[7] = i, t[8] = b) : b = t[8], b
        }
        return null
    }

    function Y(e) {
        return e
    }

    function J(e) {
        var t = o("react-compiler-runtime").c(8),
            n = e.authType,
            a = e.shouldShowRedesignedSignup,
            i = N(),
            l = n === o("PolarisAuthActionConstants").AUTH.fbConnectV2 ? 2 : 3,
            u = n === o("PolarisAuthActionConstants").AUTH.fbConnectV2 || a === !0 ? 2 : 9,
            d;
        t[0] !== n || t[1] !== i || t[2] !== a ? (d = i ? p.jsx(r("PolarisBarcelonaAppSVGIcon.react"), {
            fill: "var(--barcelona-logo)",
            size: 34
        }) : n === o("PolarisAuthActionConstants").AUTH.twoFactor ? p.jsx(r("IGCoreImage.react"), {
            alt: y,
            src: {
                light: c("222729")
            }
        }) : a === !0 ? p.jsx(r("IGDSIgLogoFilledIcon.react"), {
            alt: s._( /*BTDS*/ "Instagram"),
            size: 50
        }) : p.jsx(r("IGCoreImage.react"), {
            alt: s._( /*BTDS*/ "Instagram"),
            src: {
                dark: c("222731"),
                light: c("222730")
            }
        }), t[0] = n, t[1] = i, t[2] = a, t[3] = d) : d = t[3];
        var m;
        return t[4] !== l || t[5] !== u || t[6] !== d ? (m = p.jsx(r("IGDSBox.react"), {
            marginBottom: l,
            marginTop: u,
            position: "relative",
            children: d
        }), t[4] = l, t[5] = u, t[6] = d, t[7] = m) : m = t[7], m
    }
    var Z = {
        container: {
            borderTopColor: "x1yhmmig",
            borderInlineEndColor: "xpcrz0c",
            borderBottomColor: "xyb01ml",
            borderInlineStartColor: "x1vpptxl",
            borderTopStyle: "x13fuv20",
            borderInlineEndStyle: "x18b5jzi",
            borderBottomStyle: "x1q0q8m5",
            borderInlineStartStyle: "x1t7ytsu",
            borderTopWidth: "xmn4e3e",
            borderInlineEndWidth: "x1if355w",
            borderBottomWidth: "x2x41l1",
            borderInlineStartWidth: "xct1zlm",
            position: "x1n2onr6",
            $$css: !0
        }
    };

    function ee(e) {
        var t, n, a, i, l = o("react-compiler-runtime").c(15),
            s = e.pageID,
            u = e.user,
            c = u.fullName,
            d = u.profilePictureUrl,
            m = u.username,
            _ = r("nullthrows")(m),
            f = o("PolarisReactRedux.react").useSelector(te),
            g = f.sharerInformation,
            h = o("PolarisSenderNameHelpers").shouldShowSenderName(s),
            y = g != null && h ? o("PolarisLoggedOutUpsellStrings").seePhotosFromFullNameBodyText((t = g.fullName) != null ? t : g.username) : o("PolarisLoggedOutUpsellStrings").seePhotosFromFullNameBodyText(c != null ? c : _),
            C = g != null && h ? o("PolarisLoggedOutUpsellStrings").joinSharerHeaderText((n = g.fullName) != null ? n : g.username) : o("PolarisLoggedOutUpsellStrings").getSeeMoreFrom(_),
            b = g != null && h && (a = g.profilePicUrl) != null ? a : d,
            v;
        l[0] !== y || l[1] !== C || l[2] !== b ? (v = {
            body: y,
            header: C,
            sharerProfilePictureUrl: b
        }, l[0] = y, l[1] = C, l[2] = b, l[3] = v) : v = l[3];
        var S = v,
            R = S.body,
            L = S.header,
            E = S.sharerProfilePictureUrl,
            k = E != null ? E : d,
            I = (i = g == null ? void 0 : g.username) != null ? i : _,
            T;
        l[4] !== k || l[5] !== I ? (T = p.jsx(r("IGDSBox.react"), {
            height: 104,
            justifyContent: "center",
            marginBottom: 4,
            marginTop: 8,
            shape: "circle",
            width: 104,
            xstyle: Z.container,
            children: p.jsx(r("PolarisUserAvatar.react"), {
                isLink: !1,
                profilePictureUrl: k,
                size: 96,
                username: I
            })
        }), l[4] = k, l[5] = I, l[6] = T) : T = l[6];
        var D;
        l[7] !== L ? (D = p.jsx(r("IGDSBox.react"), {
            marginBottom: 5,
            width: "100%",
            children: p.jsx(r("IGDSText.react"), {
                color: "primaryText",
                size: "title",
                textAlign: "center",
                weight: "semibold",
                children: L
            })
        }), l[7] = L, l[8] = D) : D = l[8];
        var x;
        l[9] !== R ? (x = p.jsx(r("IGDSBox.react"), {
            paddingX: 10,
            children: p.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                textAlign: "center",
                children: R
            })
        }), l[9] = R, l[10] = x) : x = l[10];
        var $;
        return l[11] !== T || l[12] !== D || l[13] !== x ? ($ = p.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            marginBottom: 4,
            children: [T, D, x]
        }), l[11] = T, l[12] = D, l[13] = x, l[14] = $) : $ = l[14], $
    }

    function te(e) {
        return e.upsell
    }

    function ne(e) {
        var t, n = o("react-compiler-runtime").c(3),
            a = e.pageID,
            i = e.showNetzDGReportLink;
        if (i !== !0 || !o("PolarisConfig").isLoggedOutFRXEligible()) return null;
        var l = (t = o("InstagramQueryParamsHelper").getQueryParams(window.location.search)) == null ? void 0 : t.next,
            s = l != null ? "" + window.location.origin + l : a === "StoriesPage" ? window.location.href : null,
            u;
        n[0] === Symbol.for("react.memo_cache_sentinel") ? (u = o("PolarisUA").isMobile() && p.jsx(r("IGDSBox.react"), {
            marginBottom: 6,
            position: "relative",
            children: p.jsx(r("IGDSDivider.react"), {})
        }), n[0] = u) : u = n[0];
        var c;
        return n[1] !== s ? (c = p.jsxs(r("IGDSBox.react"), {
            marginEnd: o("PolarisUA").isMobile() ? 1 : 0,
            marginStart: o("PolarisUA").isMobile() ? 1 : 0,
            paddingX: o("PolarisUA").isMobile() ? 12 : 8,
            paddingY: o("PolarisUA").isMobile() ? 8 : 4,
            position: "relative",
            children: [u, p.jsx(r("PolarisLoggedOutNetzDGReportLink.react"), {
                reportedUrlOrContentId: s,
                textSize: "footnote"
            })]
        }), n[1] = s, n[2] = c) : c = n[2], c
    }

    function re() {
        var e = o("react-compiler-runtime").c(3),
            t = o("CometRouteParams").useCometRefinedRouteParams(o("XPolarisLoginControllerParamsRefineValidator").refineXPolarisLoginControllerParams),
            n = t == null ? void 0 : t.logged_out_reporting_url;
        if (n == null) return null;
        var a;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = o("PolarisUA").isMobile() && p.jsx(r("IGDSBox.react"), {
            marginBottom: 6,
            position: "relative",
            width: "100%",
            children: p.jsx(r("IGDSDivider.react"), {})
        }), e[0] = a) : a = e[0];
        var i;
        return e[1] !== n ? (i = p.jsxs(r("IGDSBox.react"), {
            marginEnd: o("PolarisUA").isMobile() ? 1 : 0,
            marginStart: o("PolarisUA").isMobile() ? 1 : 0,
            paddingX: o("PolarisUA").isMobile() ? 12 : 8,
            paddingY: o("PolarisUA").isMobile() ? 8 : 4,
            position: "relative",
            children: [a, p.jsx(r("IGDSText.react"), {
                color: "secondaryText",
                size: "footnote",
                textAlign: "center",
                children: p.jsx(r("PolarisExternalLink.react"), {
                    href: n,
                    children: f
                })
            })]
        }), e[1] = n, e[2] = i) : i = e[2], i
    }

    function oe(e) {
        var t, n = o("react-compiler-runtime").c(22),
            a = e.authType,
            i = e.forceLoginIgId,
            l = e.fromLoggedOutDialog,
            s = e.hideAppUpsells,
            u = e.hideBorder,
            c = e.loggedInFBUser,
            d = e.pageId,
            m = e.pageType,
            _ = e.style,
            f = o("PolarisReactRedux.react").useSelector(ie),
            g = f.auth,
            h = f.navigation,
            y = g.isFBLoggedIn,
            C = h.isAccountSwitcherOpen,
            b = N(),
            v = R(a),
            S = k(),
            L = i != null,
            E = (t = S == null ? void 0 : S.linkedIGProfiles) != null ? t : [],
            I = (a === o("PolarisAuthActionConstants").AUTH.fbLogin || a === o("PolarisAuthActionConstants").AUTH.fbAccountPicker) && y === !0 && !!S,
            T = function() {
                var e = E.length > 1,
                    t = !L && I && e;
                return !b && o("PolarisUA").isDesktop() && !o("PolarisQueryParams").hasForceAuthenticationParam() && (!(a === o("PolarisAuthActionConstants").AUTH.fbLogin && !o("PolarisOneTapLogin").isOneTapLoginEligible()) || t) && !v
            };
        if (!T() || C) return null;
        var D = ae,
            x;
        n[0] !== s ? (x = !(s == null || s) && !o("PolarisStrategicWebTraffic").isStrategicTraffic(), n[0] = s, n[1] = x) : x = n[1];
        var $ = x,
            P;
        n[2] !== a || n[3] !== u || n[4] !== _ ? (P = {
            0: {
                className: "x6s0dn4 xvbhtw8 x1pmru9 x1yvgwvq xjd31um x1ixjvfu xwt6s21 xkqq1k2 x91jh78 x1xkn691 x4oqio7 x13fuv20 x1qgpocp x18b5jzi xa0kie1 x1q0q8m5 xxrrrr8 x1t7ytsu x141z70w x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x78zum5 xjl7jj xdt5ytf x2lah0s xln7xf2 xk390pu xdj266r x14z9mp x1lziwak xyorhqc xzboxd6 x889kno xyri2b x1a8lsjc x1c1uobl x1n2onr6 x11njtxf"
            },
            4: {
                className: "x6s0dn4 x1yvgwvq xjd31um x1ixjvfu xwt6s21 xkqq1k2 x91jh78 x1xkn691 x4oqio7 x13fuv20 x1qgpocp x18b5jzi xa0kie1 x1q0q8m5 xxrrrr8 x1t7ytsu x141z70w x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x78zum5 xjl7jj xdt5ytf x2lah0s xln7xf2 xk390pu xdj266r x14z9mp x1lziwak xyorhqc xzboxd6 x889kno xyri2b x1a8lsjc x1c1uobl x1n2onr6 x11njtxf x7r02ix"
            },
            2: {
                className: "x6s0dn4 xvbhtw8 x1pmru9 x1yvgwvq xjd31um x1ixjvfu xwt6s21 xkqq1k2 x91jh78 x1xkn691 x4oqio7 x9f619 x78zum5 xjl7jj xdt5ytf x2lah0s xln7xf2 xk390pu xdj266r x14z9mp x1lziwak xyorhqc xzboxd6 x889kno xyri2b x1a8lsjc x1c1uobl x1n2onr6 x11njtxf x1ejq31n x18oe1m7 x1sy0etr xstzfhl x972fbf x10w94by x1qhh985 x14e42zd"
            },
            6: {
                className: "x6s0dn4 x1yvgwvq xjd31um x1ixjvfu xwt6s21 xkqq1k2 x91jh78 x1xkn691 x4oqio7 x9f619 x78zum5 xjl7jj xdt5ytf x2lah0s xln7xf2 xk390pu xdj266r x14z9mp x1lziwak xyorhqc xzboxd6 x889kno xyri2b x1a8lsjc x1c1uobl x1n2onr6 x11njtxf x7r02ix x1ejq31n x18oe1m7 x1sy0etr xstzfhl x972fbf x10w94by x1qhh985 x14e42zd"
            },
            1: {
                className: "x6s0dn4 xvbhtw8 x1pmru9 x1yvgwvq xjd31um x1ixjvfu xwt6s21 xkqq1k2 x91jh78 x1xkn691 x4oqio7 x13fuv20 x1qgpocp x18b5jzi xa0kie1 x1q0q8m5 xxrrrr8 x1t7ytsu x141z70w x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x78zum5 xjl7jj xdt5ytf x2lah0s xln7xf2 xk390pu x1n2onr6 x11njtxf xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl"
            },
            5: {
                className: "x6s0dn4 x1yvgwvq xjd31um x1ixjvfu xwt6s21 xkqq1k2 x91jh78 x1xkn691 x4oqio7 x13fuv20 x1qgpocp x18b5jzi xa0kie1 x1q0q8m5 xxrrrr8 x1t7ytsu x141z70w x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x78zum5 xjl7jj xdt5ytf x2lah0s xln7xf2 xk390pu x1n2onr6 x11njtxf x7r02ix xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl"
            },
            3: {
                className: "x6s0dn4 xvbhtw8 x1pmru9 x1yvgwvq xjd31um x1ixjvfu xwt6s21 xkqq1k2 x91jh78 x1xkn691 x4oqio7 x9f619 x78zum5 xjl7jj xdt5ytf x2lah0s xln7xf2 xk390pu x1n2onr6 x11njtxf x1ejq31n x18oe1m7 x1sy0etr xstzfhl x972fbf x10w94by x1qhh985 x14e42zd xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl"
            },
            7: {
                className: "x6s0dn4 x1yvgwvq xjd31um x1ixjvfu xwt6s21 xkqq1k2 x91jh78 x1xkn691 x4oqio7 x9f619 x78zum5 xjl7jj xdt5ytf x2lah0s xln7xf2 xk390pu x1n2onr6 x11njtxf x7r02ix x1ejq31n x18oe1m7 x1sy0etr xstzfhl x972fbf x10w94by x1qhh985 x14e42zd xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl"
            }
        } [(_ === "modal") << 2 | (u === !0) << 1 | (a === o("PolarisAuthActionConstants").AUTH.fbConnectV2 && _ !== "modal") << 0], n[2] = a, n[3] = u, n[4] = _, n[5] = P) : P = n[5];
        var M;
        n[6] !== a ? (M = {
            0: "x5n08af x1f6kntn xcxhlts xjx09e3 x1fqp7bg xx6jrq6 x2b8uid",
            1: "x1f6kntn xcxhlts xjx09e3 x1fqp7bg xx6jrq6 x2b8uid x1roi4f4"
        } [(a === o("PolarisAuthActionConstants").AUTH.oneTapLogin) << 0], n[6] = a, n[7] = M) : M = n[7];
        var w = m != null ? m : void 0,
            A;
        n[8] !== l || n[9] !== c || n[10] !== M || n[11] !== w ? (A = p.jsx(r("PolarisAuthTypeSwitcher.react"), {
            className: M,
            fromLoggedOutDialog: l,
            loggedInFBUser: c,
            onNavigate: D,
            pageType: w,
            primary: !0
        }), n[8] = l, n[9] = c, n[10] = M, n[11] = w, n[12] = A) : A = n[12];
        var F;
        n[13] !== P || n[14] !== A ? (F = p.jsx("div", babelHelpers.extends({}, P, {
            children: A
        })), n[13] = P, n[14] = A, n[15] = F) : F = n[15];
        var O;
        n[16] !== $ || n[17] !== d ? (O = $ ? p.jsx(r("PolarisAppsellUnit.react"), {
            appInstallCampaign: d,
            ctaTypeV2: "auth_form"
        }) : null, n[16] = $, n[17] = d, n[18] = O) : O = n[18];
        var B;
        return n[19] !== F || n[20] !== O ? (B = p.jsxs(p.Fragment, {
            children: [F, O]
        }), n[19] = F, n[20] = O, n[21] = B) : B = n[21], B
    }

    function ae(e) {
        r("PolarisLoginQPL").isActive() && e === "signup" && r("PolarisLoginQPL").endCancelNavigateToSignup()
    }

    function ie(e) {
        return e
    }
    l.default = b
}), 226)