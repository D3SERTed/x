__d("usePolarisSendAccountRecoveryEmailForBoost", ["PolarisAPISendAccountRecoveryEmail", "PolarisAuthStrings", "PolarisInstajax", "PolarisLoginLogger", "PolarisReactRedux.react", "nullthrows", "react-compiler-runtime", "useIGDSToaster"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e instanceof o("PolarisInstajax").AjaxError && e.message ? e.message : o("PolarisAuthStrings").SEND_ACCOUNT_RECOVERY_LINK_FAILED_TEXT
    }

    function s() {
        var t = o("react-compiler-runtime").c(6),
            n = r("useIGDSToaster")(),
            a = n.add,
            i = o("PolarisReactRedux.react").useDispatch(),
            l = o("PolarisReactRedux.react").useSelector(u),
            s;
        t[0] !== a ? (s = function(t) {
            a({
                message: t,
                target: "bottom"
            }, {
                duration: 1e4
            })
        }, t[0] = a, t[1] = s) : s = t[1];
        var c = s,
            d;
        t[2] !== c || t[3] !== i || t[4] !== l ? (d = function() {
            i({
                type: "ACCOUNT_RECOVERY_MODAL_DISMISSED"
            });
            var t = l.accountRecovery,
                n = t == null ? void 0 : t.targetUsername,
                a = n != null ? n : t == null ? void 0 : t.query,
                s = {
                    event_flow: "account_recovery",
                    login_identifier: a != null ? a : void 0
                };
            o("PolarisLoginLogger").logLoginEvent(babelHelpers.extends({
                event_name: "boost_account_recovery_send_email_submit"
            }, s)), o("PolarisAPISendAccountRecoveryEmail").sendAccountRecoveryEmail(r("nullthrows")(a)).then(function(e) {
                c(e.toast_message), o("PolarisLoginLogger").logLoginEvent(babelHelpers.extends({
                    event_name: "boost_account_recovery_send_email_success"
                }, s))
            }).catch(function(t) {
                c(e(t)), o("PolarisLoginLogger").logLoginEvent(babelHelpers.extends({
                    event_name: "boost_account_recovery_send_email_error",
                    extra_client_data: {
                        error_message: t.message
                    }
                }, s))
            })
        }, t[2] = c, t[3] = i, t[4] = l, t[5] = d) : d = t[5];
        var m = d;
        return m
    }

    function u(e) {
        return e.auth
    }
    l.default = s
}), 98)