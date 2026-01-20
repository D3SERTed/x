__d("ReauthenticationErrorCodes", ["errorCode"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 3490037,
        u = 2136001,
        c = {
            SECURED_ACTION__CHALLENGE_REQUIRED: u,
            WORK_ACCOUNTS__SSO_REAUTH_REQUIRED: e
        };

    function d(e) {
        return Object.values(c).includes(e)
    }
    l.WORK_ACCOUNTS__SSO_REAUTH_REQUIRED = e, l.SECURED_ACTION__CHALLENGE_REQUIRED = u, l.isReauthenticationErrorCode = d
}), 98)