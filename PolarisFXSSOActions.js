__d("PolarisFXSSOActions", ["PolarisAPIExtractTwoFactorChallengeIfPresent", "PolarisAPIFetchFXSSOLinkedUsers", "PolarisAPILoginWithFXIGSSO", "PolarisLoginActionGoToTwoFactorLogin", "PolarisRedirectHelper", "Promise", "polarisGetAppPlatform"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(e, t) {
        return {
            fbProfile: t,
            igProfiles: e,
            type: "FX_LINKED_USERS_RECEIVED"
        }
    }

    function u() {
        return function(e, t) {
            return e({
                type: "FX_LINKED_USERS_REQUESTED"
            }), o("PolarisAPIFetchFXSSOLinkedUsers").fetchFXSSOLinkedUsers().then(function(t) {
                e(s(t.igAccounts, t.fbAccount))
            }).catch(function() {
                e({
                    type: "FX_LINKED_USERS_FAILED"
                })
            })
        }
    }

    function c(t, r) {
        var a = {
            fb: !1,
            platform: o("polarisGetAppPlatform").getAppPlatform()
        };
        return function(i, l) {
            i({
                ssoUsername: t,
                type: "FX_IG_SSO_ATTEMPTED"
            }), o("PolarisAPILoginWithFXIGSSO").loginWithFXIGSSO({
                igUsername: t
            }).then(function(e) {
                if (e.authenticated) {
                    i({
                        ssoUsername: t,
                        type: "FX_IG_SSO_SUCCEEDED"
                    });
                    var n = l(),
                        r = n.auth,
                        a = r.dyiJobID,
                        s = r.next;
                    o("PolarisRedirectHelper").redirectAfterLogin(s, !1, !1, "", a)
                } else i({
                    ssoUsername: t,
                    type: "FX_IG_SSO_FAILED"
                })
            }).catch(function(s) {
                var u = l(),
                    c = u.auth.next,
                    d = o("PolarisAPIExtractTwoFactorChallengeIfPresent").extractTwoFactorChallengeIfPresent(s);
                if (d) return r && r(), i(o("PolarisLoginActionGoToTwoFactorLogin").goToTwoFactorLogin(d, a, c)), (e || (e = n("Promise"))).resolve({
                    err: {
                        type: "init_two_fac"
                    },
                    isAuthenticated: !1
                });
                i({
                    ssoUsername: t,
                    type: "FX_IG_SSO_FAILED"
                })
            })
        }
    }
    l.getFXConnectedUsers = u, l.loginWithIGSSO = c
}), 98)