__d("QE2Logger", ["Qe2JsExposureFalcoEvent"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {};

    function s(e, t, n) {
        V(e, t != null ? t : "", 9, n)
    }

    function u(e, t) {
        V(e, t != null ? t : "", 9, null, "immediate")
    }

    function c(e) {
        V(e, "", 32)
    }

    function d(e) {
        V(e, "", 32, null, "immediate")
    }

    function m(e) {
        V(e, "", 54)
    }

    function p(e, t) {
        V(e, t, 126)
    }

    function _(e, t) {
        V(e, "", 54, t, "immediate")
    }

    function f(e, t) {
        V(e, "", 54, t, "critical")
    }

    function g(e, t) {
        V(e, t, 3)
    }

    function h(e) {
        V(e, "", 5)
    }

    function y(e) {
        V(e, "", 5, null, "immediate")
    }

    function C(e, t) {
        t === void 0 && (t = null), V(e, "", 5, t, "critical")
    }

    function b(e) {
        V(e, "", 31)
    }

    function v(e) {
        V(e, "", 98)
    }

    function S(e, t) {
        V(e, t, 7)
    }

    function R(e, t) {
        V(e, t, 7, null, "immediate")
    }

    function L(e, t) {
        V(e, t, 7, null, "critical")
    }

    function E(e, t) {
        V(e, t, 55)
    }

    function k(e, t) {
        V(e, t, 17)
    }

    function I(e, t) {
        V(e, t, 25)
    }

    function T(e, t) {
        V(e, t, 115)
    }

    function D(e, t) {
        V(e, t, 8)
    }

    function x(e, t) {
        V(e, t, 22)
    }

    function $(e, t) {
        V(e, t, 27)
    }

    function P(e, t) {
        V(e, t, 0)
    }

    function N(e, t) {
        V(e, t, 0, null, "immediate")
    }

    function M(e, t) {
        V(e, t, 0, null, "critical")
    }

    function w(e, t, n) {
        V(e, t != null ? t : "", 89, n)
    }

    function A(e, t) {
        V(e, t != null ? t : "", 89, null, "immediate")
    }

    function F(e, t) {
        V(e, t != null ? t : "", 89, null, "critical")
    }

    function O(e, t) {
        V(e, t, 60)
    }

    function B(e, t) {
        V(e, t, 90)
    }

    function W(e, t) {
        V(e, t, 144)
    }

    function q(e, t, n) {
        V(e, t, n)
    }

    function U(e, t, n) {
        V(e, t, n, null, "immediate")
    }

    function V(t, n, o, a, i) {
        var l = t + "|" + n;
        a != null && (l = l + "|" + a), !e[l] && (i === "immediate" ? r("Qe2JsExposureFalcoEvent").logImmediately(function() {
            return {
                universe: t,
                unit_id: n,
                unit_type: o,
                param: a
            }
        }) : i === "critical" ? r("Qe2JsExposureFalcoEvent").logCritical(function() {
            return {
                universe: t,
                unit_id: n,
                unit_type: o,
                param: a
            }
        }) : r("Qe2JsExposureFalcoEvent").log(function() {
            return {
                universe: t,
                unit_id: n,
                unit_type: o,
                param: a
            }
        }), e[l] = !0)
    }
    l.logExposureForUser = s, l.logExposureForUserImmediately = u, l.logExposureForIGUser = c, l.logExposureForIGUserImmediately = d, l.logExposureForIGWebCookie = m, l.logExposureForIGAccountFBIDV2 = p, l.logExposureForIGWebCookieImmediately = _, l.logExposureForIGWebCookieCritical = f, l.logExposureForEmail = g, l.logExposureForDatr = h, l.logExposureForDatrImmediately = y, l.logExposureForDatrCritical = C, l.logExposureForOculusLoggedOut = b, l.logExposureForOculusLoggedOutCookieID = v, l.logExposureForPage = S, l.logExposureForPageImmediately = R, l.logExposureForPageCritical = L, l.logExposureForPaymentAccountID = E, l.logExposureForBusiness = k, l.logExposureForGroup = I, l.logExposureForPhabricatorDiff = T, l.logExposureForPhoneNumber = D, l.logExposureForScimCompanyID = x, l.logExposureForAnalyticsEntityID = $, l.logExposureForAdAccountID = P, l.logExposureForAdAccountIDImmediately = N, l.logExposureForAdAccountIDCritical = M, l.logExposureForActingAccount = w, l.logExposureForActingAccountImmediately = A, l.logExposureForActingAccountCritical = F, l.logExposureForMixedUserAndPage = O, l.logExposureForCommerceMerchantSettings = B, l.logExposureForShopifyApplicationInstallationID = W, l.logExposure = q, l.logExposureImmediately = U
}), 98)