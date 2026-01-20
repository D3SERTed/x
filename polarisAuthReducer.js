__d("polarisAuthReducer", ["invariant", "ExecutionEnvironment", "FBLogger", "PolarisAuthActionConstants", "PolarisFXCalLinkingLogger", "PolarisInitAction", "PolarisIsLoggedIn", "PolarisLoggedOutHomePageSSRQE", "PolarisOneTapLogin", "PolarisRoutes", "PolarisUA", "URI", "isStringNullOrEmpty", "polarisAccountRecoveryReducer", "polarisLoginReducer", "polarisMultiSignupReducer", "polarisSignupReducer", "polarisTwoFactorReducer", "vulture"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = {
        accountRecovery: void 0,
        authType: r("PolarisLoggedOutHomePageSSRQE").is_home_page_ssr ? o("PolarisAuthActionConstants").AUTH.none : void 0,
        dyiJobID: "",
        fbLoginFallback: void 0,
        hasSeenFBConnectV2: !1,
        isFBLoggedIn: void 0,
        login: void 0,
        multiSignup: void 0,
        next: "/",
        showOneTap: !0,
        sideloadURL: "",
        signup: void 0,
        twoFactor: void 0
    };

    function d(e) {
        if (!(e.authType === "fbLogin" && e.isFBLoggedIn !== !0)) return e.authType
    }

    function m(t, n) {
        var a = t;
        (e || (e = r("ExecutionEnvironment"))).canUseDOM && [o("PolarisAuthActionConstants").AUTH.login, o("PolarisAuthActionConstants").AUTH.signup].includes(a) && (a = o("PolarisAuthActionConstants").AUTH.fbLogin), n === !0 && a === o("PolarisAuthActionConstants").AUTH.login && (a = o("PolarisAuthActionConstants").AUTH.oneTapLogin);
        var i = [o("PolarisAuthActionConstants").AUTH.login, o("PolarisAuthActionConstants").AUTH.signup, o("PolarisAuthActionConstants").AUTH.oneTapLogin],
            l = i.includes(t) ? t : o("PolarisAuthActionConstants").AUTH.signup;
        return {
            fbFallbackAuthType: l,
            nextAuthType: a
        }
    }

    function p(e, t, n) {
        if (t === o("PolarisAuthActionConstants").AUTH.fbConnectV2 && e.hasSeenFBConnectV2) return e;
        var a = babelHelpers.extends({}, e, {
            authType: t,
            fbLoginFallback: n
        });
        (t === o("PolarisAuthActionConstants").AUTH.fbLogin || t === o("PolarisAuthActionConstants").AUTH.fbAccountPicker) && e.isFBLoggedIn === !1 && (n ? a.authType = n : (r("FBLogger")("ig_web").mustfix("Expected fallback for fbLogin"), a.authType = o("PolarisAuthActionConstants").AUTH.login)), t === o("PolarisAuthActionConstants").AUTH.fbConnectV2 && !e.hasSeenFBConnectV2 && (a.hasSeenFBConnectV2 = !0);
        var i = d(a);
        if (i !== d(e)) switch (i) {
            case o("PolarisAuthActionConstants").AUTH.signup:
                a.login = void 0, a.twoFactor = void 0, a.signup = o("polarisSignupReducer").signupReducer(void 0, o("PolarisInitAction").getInitAction());
                break;
            case o("PolarisAuthActionConstants").AUTH.fbLogin:
            case o("PolarisAuthActionConstants").AUTH.fbConnectV2:
            case o("PolarisAuthActionConstants").AUTH.fbAccountPicker:
            case o("PolarisAuthActionConstants").AUTH.login:
            case o("PolarisAuthActionConstants").AUTH.oneTapLogin:
            case o("PolarisAuthActionConstants").AUTH.fxSSO:
                a.twoFactor = void 0, a.signup = void 0, a.multiSignup = void 0, a.login = r("polarisLoginReducer")(void 0, o("PolarisInitAction").getInitAction());
                break;
            case o("PolarisAuthActionConstants").AUTH.twoFactor:
                a.login = void 0, a.signup = void 0, a.multiSignup = void 0, a.twoFactor = o("polarisTwoFactorReducer").twoFactorReducer(void 0, o("PolarisInitAction").getInitAction());
                break;
            case o("PolarisAuthActionConstants").AUTH.captcha:
                r("vulture")("Or6NQR58jAgZIgHW_rm5S0VjEKM=");
                break;
            case o("PolarisAuthActionConstants").AUTH.none:
                a.login = void 0, a.signup = void 0, a.multiSignup = void 0, a.twoFactor = void 0;
                break;
            case void 0:
                break;
            case o("PolarisAuthActionConstants").AUTH.multiStepSignup:
                a.login = void 0, a.twoFactor = void 0, a.signup = void 0;
                break;
            default:
                r("FBLogger")("ig_web").mustfix("Unknown form " + i);
                break
        }
        return a
    }

    function _(e) {
        if (e.authType !== o("PolarisAuthActionConstants").AUTH.fbLogin && e.authType !== o("PolarisAuthActionConstants").AUTH.fbAccountPicker) return babelHelpers.extends({}, e, {
            isFBLoggedIn: !1
        });
        var t = e.fbLoginFallback;
        t || (r("FBLogger")("ig_web").mustfix("FB login not possible but no fallback set"), t = o("PolarisAuthActionConstants").AUTH.login);
        var n = p(e, t, void 0);
        return n.isFBLoggedIn = !1, n
    }

    function f(t, n) {
        var a;
        t === void 0 && (t = c);
        var i = t;
        switch (n.type) {
            case "AUTH_RESET":
                return babelHelpers.extends({}, c, {
                    isFBLoggedIn: t.isFBLoggedIn
                });
            case "FB_CONNECT_INITIALIZED":
                n.eligible || (i = _(t));
                break;
            case "FB_CONNECT_STATUS_RECEIVED":
                if (n.status !== "connected") i = _(t);
                else if (r("PolarisLoggedOutHomePageSSRQE").is_home_page_ssr) {
                    var l = o("PolarisOneTapLogin").isOneTapLoginEligible() ? o("PolarisAuthActionConstants").AUTH.oneTapLogin : o("PolarisAuthActionConstants").AUTH.none,
                        f = (e || (e = r("ExecutionEnvironment"))).canUseDOM ? o("PolarisAuthActionConstants").AUTH.fbLogin : o("PolarisAuthActionConstants").AUTH.none;
                    i = p(t, f, l)
                }
                break;
            case "FB_LINK_INFO_RECEIVED":
                n.igProfile == null ? i = _(t) : i = babelHelpers.extends({}, t, {
                    isFBLoggedIn: !0
                });
                break;
            case "SIGNUP_FAILED":
                t.authType || s(0, 51521), i = p(t, t.authType, o("PolarisAuthActionConstants").AUTH.signup), i.next = "/";
                break;
            case "LANDING_PAGE_LOADED":
                if (!r("PolarisLoggedOutHomePageSSRQE").is_home_page_ssr) {
                    var g = o("PolarisAuthActionConstants").AUTH.login,
                        h = o("PolarisUA").isMobile() ? o("PolarisAuthActionConstants").AUTH.none : g,
                        y = n.isOneTapLoginEligible ? o("PolarisAuthActionConstants").AUTH.oneTapLogin : h,
                        C = (e || (e = r("ExecutionEnvironment"))).canUseDOM ? o("PolarisAuthActionConstants").AUTH.fbLogin : h;
                    i = p(t, C, y)
                }
                i.next = "/", i.sideloadURL = n.sideloadURL;
                break;
            case "NAVIGATION_ACCOUNT_SWITCHER_OPEN":
                if (n.initialAuth != null) i = p(t, n.initialAuth, void 0);
                else {
                    var b = n.isOneTapLoginEligible ? o("PolarisAuthActionConstants").AUTH.oneTapLogin : o("PolarisAuthActionConstants").AUTH.login,
                        v = (e || (e = r("ExecutionEnvironment"))).canUseDOM ? o("PolarisAuthActionConstants").AUTH.fbLogin : b,
                        S = b;
                    i = p(t, v, S)
                }
                i.next = n.next, i.dyiJobID = n.dyiJobID || "";
                break;
            case "STORY_PAGE_SET_AUTH":
            case "NAVIGATION_LOGIN_DIALOG_OPENED":
            case "INTER_APP_REDIRECT_PAGE_LOADED":
            case "LOGIN_OR_SIGNUP_PAGE_LOADED": {
                var R = n.initialAuth || o("PolarisAuthActionConstants").AUTH.login,
                    L = m(R, n.isOneTapLoginEligible || !1),
                    E = L.fbFallbackAuthType,
                    k = L.nextAuthType;
                i = p(t, k, E), i.next = n.next, i.dyiJobID = n.dyiJobID || "";
                break
            }
            case "MULTI_SIGNUP_ENTERED":
                i.next = (a = n.next) != null ? a : "/";
                break;
            case "MULTI_STEP_SIGNUP_PAGE_LOADED":
                i = p(t, o("PolarisAuthActionConstants").AUTH.multiStepSignup, void 0), i.multiSignup || (i.multiSignup = r("polarisMultiSignupReducer")(void 0, o("PolarisInitAction").getInitAction()));
                break;
            case "FB_SIGNUP_OAUTH_RECEIVED":
                i.next = n.response.returnURL != null && n.response.returnURL !== "" ? n.response.returnURL : "/";
                break;
            case "FB_SIGNUP_OAUTH_LANDED": {
                i = p(t, o("PolarisAuthActionConstants").AUTH.signup, void 0);
                var I = n.response.returnURL,
                    T = function() {
                        var e = o("PolarisIsLoggedIn").isLoggedIn();
                        if (!r("isStringNullOrEmpty")(I)) {
                            if (e) {
                                var t = "file: authReducer.js\nreturn_url: " + I;
                                o("PolarisFXCalLinkingLogger").logDisclosuresRedirectEvent(t)
                            }
                            if (e) return I !== o("PolarisRoutes").FXCAL_DISCLOSURE_PATH ? I : o("PolarisRoutes").LANDING_PAGE_PATH;
                            if (I.startsWith(o("PolarisRoutes").FXCAL_DISCLOSURE_PATH)) {
                                var n = new(u || (u = r("URI")))(I),
                                    a = n.getQueryData().next;
                                if (!r("isStringNullOrEmpty")(a)) return a
                            }
                        }
                        return !r("isStringNullOrEmpty")(I) && !I.startsWith(o("PolarisRoutes").FXCAL_DISCLOSURE_PATH) ? I : o("PolarisRoutes").LANDING_PAGE_PATH
                    };
                i.next = T();
                break
            }
            case "AUTH_TYPE_SWITCHED":
                i = p(t, n.newAuthType, n.newAuthType === o("PolarisAuthActionConstants").AUTH.fbLogin || n.newAuthType === o("PolarisAuthActionConstants").AUTH.fbAccountPicker ? o("PolarisAuthActionConstants").AUTH.login : void 0);
                break;
            case "TWO_FACTOR_CHALLENGE_RECEIVED":
                i = p(t, o("PolarisAuthActionConstants").AUTH.twoFactor, void 0);
                break;
            case "CAA_TWO_FACTOR_INIT":
                n.next != null && (i.next = n.next);
                break
        }
        var D = d(i);
        return D === o("PolarisAuthActionConstants").AUTH.fbLogin || D === o("PolarisAuthActionConstants").AUTH.fbAccountPicker || D === o("PolarisAuthActionConstants").AUTH.login || D === o("PolarisAuthActionConstants").AUTH.oneTapLogin ? (i === t && (i = babelHelpers.extends({}, t)), i.login = r("polarisLoginReducer")(i.login || void 0, n), D === o("PolarisAuthActionConstants").AUTH.login && (i.accountRecovery = r("polarisAccountRecoveryReducer")(i.accountRecovery || void 0, n))) : D === o("PolarisAuthActionConstants").AUTH.signup || D === o("PolarisAuthActionConstants").AUTH.captcha ? (i === t && (i = babelHelpers.extends({}, t)), i.signup = o("polarisSignupReducer").signupReducer(i.signup || void 0, n)) : D === o("PolarisAuthActionConstants").AUTH.twoFactor ? (i === t && (i = babelHelpers.extends({}, t)), i.twoFactor = o("polarisTwoFactorReducer").twoFactorReducer(i.twoFactor || void 0, n)) : D === o("PolarisAuthActionConstants").AUTH.multiStepSignup && (i === t && (i = babelHelpers.extends({}, t)), i.multiSignup = r("polarisMultiSignupReducer")(i.multiSignup || void 0, n)), i
    }
    l.INITIAL_STATE = c, l.authReducer = f
}), 98)