__d("PolarisAPISignup", ["invariant", "PolarisAPIConstants", "PolarisEncryptionHelper", "PolarisInstapi", "PolarisPasswordEncryptionLogger", "WebSession", "asyncToGeneratorRuntime", "uuidv4"], (function(t, n, r, o, a, i, l, s) {
    "use strict";

    function e(e, t, n) {
        return u.apply(this, arguments)
    }

    function u() {
        return u = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n) {
            var a = e.email,
                i = e.password,
                l = e.phoneNumber,
                u = e.username;
            (a != null || l != null || u != null) && i != null || s(0, 51789);
            var c = {
                    requestUUID: r("uuidv4")()
                },
                d = babelHelpers.extends({}, yield o("PolarisEncryptionHelper").getEncryptedParam("password", i, c), {
                    captcha: e.captcha,
                    day: e.day,
                    email: a,
                    failed_birthday_year_count: e.failedBirthdayYearCount,
                    first_name: e.fullName,
                    month: e.month,
                    phone_number: typeof e.phoneNumber == "string" ? e.phoneNumber : null,
                    subno_key: e.subnoKey,
                    username: e.username,
                    year: e.year
                });
            typeof e.smsCode == "string" && (d.sms_code = e.smsCode), typeof e.clientId == "string" && (d.client_id = e.clientId), typeof e.seamlessLoginEnabled == "string" && (d.seamless_login_enabled = e.seamlessLoginEnabled), typeof e.gdpr_s == "string" && (d.gdpr_s = e.gdpr_s), typeof e.tosVersion == "string" && (d.tos_version = e.tosVersion), typeof e.phoneId == "string" && (d.phone_id = e.phoneId), typeof e.optIntoOneTap == "boolean" && (d.opt_into_one_tap = e.optIntoOneTap), typeof e.fbToken == "string" && (d.big_blue_token = e.fbToken), typeof e.emailSignupCode == "string" && (d.force_sign_up_code = e.emailSignupCode), typeof e.failedBirthdayYearCount == "string" && (d.failed_birthday_year_count = e.failedBirthdayYearCount), t ? d.use_new_suggested_user_name = "true" : d.extra_session_id = o("WebSession").getId();
            var m = t ? "/api/v1/web/accounts/web_create_ajax/attempt/" : "/api/v1/web/accounts/web_create_ajax/";
            return o("PolarisPasswordEncryptionLogger").logEncryptedPayloadSend(m, d, c), o("PolarisInstapi").apiPost(m, {
                body: d
            }, {
                before: n,
                options: {
                    timeout: o("PolarisAPIConstants").SIGNUP_TIMEOUT
                }
            }).then(function(e) {
                return e.data
            })
        }), u.apply(this, arguments)
    }

    function c(t) {
        return e(t, !1)
    }

    function d(t, n) {
        return e(t, !0, n)
    }
    l.signup = c, l.signupDryRun = d
}), 98)