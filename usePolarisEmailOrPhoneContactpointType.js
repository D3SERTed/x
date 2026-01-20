__d("usePolarisEmailOrPhoneContactpointType", ["PolarisReactRedux.react", "polarisIsPhoneNumber"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e, t = o("PolarisReactRedux.react").useSelector(s),
            n = t == null || (e = t.fields.emailOrPhone) == null ? void 0 : e.value;
        if (n == null) return null;
        var a = r("polarisIsPhoneNumber")(n);
        return a ? "phone" : "email"
    }

    function s(e) {
        var t;
        return (t = e.auth.signup) == null ? void 0 : t.signupResult
    }
    l.default = e
}), 98)