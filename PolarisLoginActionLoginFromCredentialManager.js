__d("PolarisLoginActionLoginFromCredentialManager", ["FBLogger", "PolarisAuthStrings", "PolarisLinkBuilder", "PolarisLoginActionBaseLogin", "PolarisLoginLogger", "PolarisRedirectHelper", "PolarisToastActions", "browserHistory_DO_NOT_USE"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        var a = "credential_manager";
        return function(i, l) {
            i(o("PolarisToastActions").showToast({
                text: o("PolarisAuthStrings").AUTO_LOGIN_ATTEMPT
            })), o("PolarisLoginLogger").logLoginEvent({
                event_name: "credential_manager_login_attempt",
                login_type: a
            });
            var s = i(o("PolarisLoginActionBaseLogin").baseLogin(e, t, a, n));
            return s.then(function(e) {
                var t = e.err,
                    r = e.isAuthenticated,
                    a = e.response,
                    s = l(),
                    u = s.auth.dyiJobID;
                r ? (o("PolarisRedirectHelper").reloadAfterLogin({
                    dyiJobID: u,
                    nonce: (a == null ? void 0 : a.nonce) || "",
                    oneTapPrompt: n.canOneTapLogin === !0 && (a == null ? void 0 : a.oneTapPrompt)
                }), i(o("PolarisToastActions").dismissToast())) : (t == null ? void 0 : t.type) !== "init_two_fac" && i(o("PolarisToastActions").showToast({
                    actionHandler: function() {
                        o("browserHistory_DO_NOT_USE").browserHistory.push(o("PolarisLinkBuilder").buildLoginLink(null, {
                            source: "credential_manager_failure"
                        }))
                    },
                    actionText: o("PolarisAuthStrings").LOG_IN_BUTTON_TEXT,
                    text: o("PolarisAuthStrings").AUTO_LOGIN_FAILED
                }))
            }).catch(function(e) {
                return r("FBLogger")("ig_web").catching(e).mustfix("unexpected")
            })
        }
    }
    l.loginFromCredentialManager = e
}), 98)