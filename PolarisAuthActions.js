__d("PolarisAuthActions", ["invariant", "PolarisAuthActionConstants", "PolarisLoginQPL", "PolarisMultiSignupTypes", "PolarisRoutes", "PolarisUA", "browserHistory_DO_NOT_USE", "polarisIsInternalURIString"], (function(t, n, r, o, a, i, l, s) {
    "use strict";

    function e() {
        return function(e) {
            e({
                type: "AUTH_RESET"
            })
        }
    }

    function u(e) {
        return function(t, n) {
            var r = n(),
                a = r.auth,
                i = a.isFBLoggedIn,
                l = o("PolarisAuthActionConstants").AUTH.login;
            e ? l = o("PolarisAuthActionConstants").AUTH.oneTapLogin : i === !0 && (l = o("PolarisAuthActionConstants").AUTH.fbLogin), t({
                newAuthType: l,
                type: "AUTH_TYPE_SWITCHED"
            })
        }
    }

    function c(e) {
        return function(t, n) {
            var a = n().auth.authType;
            o("PolarisUA").isMobile() ? e === o("PolarisAuthActionConstants").AUTH.signup ? o("browserHistory_DO_NOT_USE").browserHistory.push("" + o("PolarisRoutes").SIGNUP_PATH + o("PolarisMultiSignupTypes").getFirstStep()) : (e === o("PolarisAuthActionConstants").AUTH.login || e === o("PolarisAuthActionConstants").AUTH.fbLogin || e === o("PolarisAuthActionConstants").AUTH.oneTapLogin || e === o("PolarisAuthActionConstants").AUTH.fbAccountPicker || e === o("PolarisAuthActionConstants").AUTH.fbConnectV2) && t({
                newAuthType: e,
                type: "AUTH_TYPE_SWITCHED"
            }) : t({
                newAuthType: e,
                type: "AUTH_TYPE_SWITCHED"
            });
            var i = n().auth.authType;
            if (a !== o("PolarisAuthActionConstants").AUTH.login && i === o("PolarisAuthActionConstants").AUTH.login && r("PolarisLoginQPL").start(), r("PolarisLoginQPL").isActive()) {
                var l = new Set([o("PolarisAuthActionConstants").AUTH.login, o("PolarisAuthActionConstants").AUTH.twoFactor]);
                l.has(a) && !l.has(i) && (i === o("PolarisAuthActionConstants").AUTH.signup || i === o("PolarisAuthActionConstants").AUTH.multiStepSignup ? r("PolarisLoginQPL").endCancelNavigateToSignup() : r("PolarisLoginQPL").endCancel())
            }
        }
    }

    function d(e, t, n, a) {
        return function(i, l) {
            i({
                gdprRequired: t,
                isOneTapLoginEligible: e,
                sideloadURL: a,
                tosVersion: n,
                type: "LANDING_PAGE_LOADED"
            });
            var s = l().auth.authType;
            !r("PolarisLoginQPL").isActive() && s === o("PolarisAuthActionConstants").AUTH.login && r("PolarisLoginQPL").start()
        }
    }

    function m(e, t, n, a, i, l) {
        return function(u, c) {
            var d;
            t.oneClickLogin && (typeof t.lastFourDigits == "string" && typeof t.username == "string" && typeof t.identifier == "string" || s(0, 51496), d = {
                identifier: t.identifier,
                lastFourDigits: t.lastFourDigits,
                username: t.username
            });
            var m = c().auth.authType,
                p = String(t.dyi_job_id),
                _ = typeof t.next == "string" && r("polarisIsInternalURIString")(t.next) ? String(t.next) : "/",
                f = typeof t.source == "string" ? t.source : null;
            u({
                confirmReset: !!t.confirmReset,
                dyiJobID: p,
                gdprRequired: i,
                initialAuth: e,
                isFBCLoginEligible: n,
                isOneTapLoginEligible: a,
                next: _,
                source: f,
                tosVersion: l,
                twoFacDetailsForOneClickLogin: d,
                type: "LOGIN_OR_SIGNUP_PAGE_LOADED"
            });
            var g = c().auth.authType;
            m !== o("PolarisAuthActionConstants").AUTH.login && g === o("PolarisAuthActionConstants").AUTH.login && r("PolarisLoginQPL").start(), r("PolarisLoginQPL").isActive() && m === o("PolarisAuthActionConstants").AUTH.login && g !== o("PolarisAuthActionConstants").AUTH.login && r("PolarisLoginQPL").endCancelNavigateToSignup()
        }
    }

    function p(e, t) {
        return {
            gdprRequired: e,
            tosVersion: t,
            type: "MULTI_STEP_SIGNUP_PAGE_LOADED"
        }
    }

    function _(e) {
        return {
            tosVersion: e,
            type: "SET_TOS_VERSION"
        }
    }
    l.resetAuth = e, l.switchToLogin = u, l.switchAuthType = c, l.loadLandingPage = d, l.loadLoginOrSignupPage = m, l.loadMultiStepSignupPage = p, l.setTosVersion = _
}), 98)