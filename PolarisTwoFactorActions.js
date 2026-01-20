__d("PolarisTwoFactorActions", ["invariant", "CAAWebLoginLoggingUtils", "PolarisAPIFxcalAuthTwoFactorLogin", "PolarisAPILoginTwoFactor", "PolarisAPISendTwoFactorLoginSms", "PolarisAPISendTwoFactorLoginWhatsapp", "PolarisAuthStrings", "PolarisFXAuthActions", "PolarisInstajax", "PolarisLoginQPL", "PolarisOneTapLogin", "PolarisQueryParams", "PolarisRedirectHelper", "polarisGetAppPlatform", "polarisLogAction", "polarisUpdateTwoFactorLoginNoncesFromResponse"], (function(t, n, r, o, a, i, l, s) {
    "use strict";

    function e(e, t, n, a, i) {
        return i === void 0 && (i = !1),
            function(l, u) {
                var c = u(),
                    d = c.auth,
                    m = d.dyiJobID,
                    p = d.next,
                    _ = d.showOneTap,
                    f = c.auth.twoFactor;
                f || s(0, 51503);
                var g = f.fromFB,
                    h = f.fromFxAuth,
                    y = f.identifier,
                    C = f.username,
                    b = c.fxAuth,
                    v = b.appId,
                    S = b.etoken;
                l({
                    type: "TWO_FACTOR_VERIFY_ATTEMPTED"
                });
                var R = {
                        fb: g,
                        platform: o("polarisGetAppPlatform").getAppPlatform(),
                        source: e
                    },
                    L = h ? {} : o("PolarisQueryParams").parseQueryParams(),
                    E = h ? o("PolarisAPIFxcalAuthTwoFactorLogin").fxcalAuthTwoFactorLogin(y, t, C, n, a, v != null ? v : "0", S != null ? S : "") : o("PolarisAPILoginTwoFactor").loginTwoFactor(y, t, C, n, a, o("PolarisOneTapLogin").queryParamStringWithOneTapInfo(L), i);
                r("PolarisLoginQPL").isActive() && r("PolarisLoginQPL").addPointTwoFactorFormSubmit(a), r("polarisLogAction")("twoFacLoginAttempt", R), E.then(function(e) {
                    if (e.authenticated)
                        if (l({
                                type: "TWO_FACTOR_VERIFY_SUCCEEDED"
                            }), r("polarisLogAction")("loginSuccess", babelHelpers.extends({}, R, {
                                twoFac: !0
                            })), o("CAAWebLoginLoggingUtils").logLoginResult("two_fac_redirect", "two_fac", 1, !0, null, null, !1, e.cryptedUid), r("PolarisLoginQPL").isActive() && r("PolarisLoginQPL").endSuccess(), r("polarisUpdateTwoFactorLoginNoncesFromResponse")(e), h && e.blob !== null) l(o("PolarisFXAuthActions").fxAuthSucceededAction(C, String(e.profile_pic_url), String(e.blob), String(e.token)));
                        else {
                            var t, n = (t = L.dyi_job_id) != null ? t : "";
                            o("PolarisRedirectHelper").redirectAfterLogin(p, !!e.reactivated, _ && !!e.oneTapPrompt, e.nonce != null && e.nonce !== "" ? e.nonce : "", m || n)
                        }
                    else {
                        var a = o("PolarisAuthStrings").ERROR_LOGIN_UNKNOWN;
                        l({
                            message: a,
                            type: "TWO_FACTOR_VERIFY_FAILED"
                        }), r("polarisLogAction")("loginFailure", babelHelpers.extends({}, R, {
                            twoFac: !0
                        })), r("PolarisLoginQPL").isActive() && r("PolarisLoginQPL").addPointUserError("two_factor_failed")
                    }
                }, function(e) {
                    var t, n = e instanceof o("PolarisInstajax").AjaxError && ((t = e.responseObject) == null ? void 0 : t.message) || o("PolarisAuthStrings").ERROR_LOGIN_UNKNOWN,
                        a = e instanceof o("PolarisInstajax").AjaxError ? e.errorType : null;
                    l({
                        message: n,
                        type: "TWO_FACTOR_VERIFY_FAILED"
                    }), r("polarisLogAction")("loginFailure", babelHelpers.extends({}, R, {
                        twoFac: !0
                    })), o("CAAWebLoginLoggingUtils").logLoginResult("two_fac_redirect", "two_fac", 1, !1, null, String(n), void 0, null, void 0, void 0, a), r("PolarisLoginQPL").isActive() && r("PolarisLoginQPL").addPointUserError("two_factor_failed")
                })
            }
    }

    function u() {
        return {
            type: "TWO_FACTOR_CODE_REQUESTED"
        }
    }

    function c(e) {
        return {
            message: e,
            type: "TWO_FACTOR_CODE_REQUEST_FAILED"
        }
    }

    function d(e, t) {
        return {
            identifier: e,
            timeSent: Date.now(),
            type: "TWO_FACTOR_CODE_SENT",
            verificationMethod: t
        }
    }

    function m() {
        return _("SMS")
    }

    function p() {
        return _("WHATSAPP")
    }

    function _(e) {
        return function(t, n) {
            t(u());
            var a = n().auth.twoFactor;
            a || s(0, 51504);
            var i = a.identifier,
                l = a.username;
            return r("PolarisLoginQPL").isActive() && r("PolarisLoginQPL").addPointTwoFactorRequestNewSMSCode(), e === "SMS" ? o("PolarisAPISendTwoFactorLoginSms").sendTwoFactorLoginSms(l, i).then(function(e) {
                t(d(e.two_factor_info.two_factor_identifier, "SMS"))
            }, function(e) {
                var n, a = e instanceof o("PolarisInstajax").AjaxError && ((n = e.responseObject) == null ? void 0 : n.message) || o("PolarisAuthStrings").TWOFAC_CODE_RESEND_FAILED_TEXT;
                t(c(a)), r("polarisLogAction")("newCodeSentFailure", {
                    platform: o("polarisGetAppPlatform").getAppPlatform()
                }), r("PolarisLoginQPL").isActive() && r("PolarisLoginQPL").markError("request_new_sms_code_failed", e)
            }) : o("PolarisAPISendTwoFactorLoginWhatsapp").sendTwoFactorLoginWhatsapp(l, i).then(function(e) {
                t(d(e.xdt_send_two_factor_login_whatsapp.two_factor_info.two_factor_identifier, "WHATSAPP"))
            }, function(e) {
                var n, a = e instanceof o("PolarisInstajax").AjaxError && ((n = e.responseObject) == null ? void 0 : n.message) || o("PolarisAuthStrings").TWOFAC_CODE_RESEND_FAILED_TEXT;
                t(c(a)), r("polarisLogAction")("newCodeSentFailure", {
                    platform: o("polarisGetAppPlatform").getAppPlatform()
                }), r("PolarisLoginQPL").isActive() && r("PolarisLoginQPL").markError("request_new_whatsapp_code_failed", e)
            })
        }
    }

    function f(e) {
        return {
            eligibleForMultipleTotp: !1,
            fromFB: !1,
            fromFxAuth: !1,
            identifier: e.identifier || "",
            isInSowaExperience: e.isInSowaExperience,
            lastFourDigits: e.lastFourDigits || "",
            maskedPhoneNumber: e.maskedPhoneNumber || "",
            showTrustedDevice: !1,
            smsTwoFactorOn: e.smsTwoFactorOn || !1,
            timeReceived: Date.now(),
            totpTwoFactorOn: e.totpTwoFactorOn || !1,
            type: "TWO_FACTOR_CHALLENGE_RECEIVED",
            username: e.username || ""
        }
    }
    l.submitVerificationCode = e, l.requestSMSCode = m, l.requestWhatsappCode = p, l.loadTwoFactorAuthenticationData = f
}), 98)