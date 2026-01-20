__d("PolarisSignupSeamlessLogin", ["PolarisLoginActionLogin", "PolarisRegistrationLogger", "nullthrows", "polarisLogAction"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, a, i, l) {
        var s = r("nullthrows")(e.username),
            u = t.password;
        r("polarisLogAction")("signupWithValidCredentialsLoginAttempt", n), o("PolarisRegistrationLogger").logRegistrationEvent({
            contactpoint_type: a,
            containermodule: i,
            event_name: "reg_existing_login",
            username: s
        }), l(o("PolarisLoginActionLogin").login(s, u || "", {
            isFromReg: !0,
            source: i
        }))
    }
    l.seamlessLogin = e
}), 98)