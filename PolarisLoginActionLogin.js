__d("PolarisLoginActionLogin", ["FBLogger", "PolarisLoginActionBaseLogin", "PolarisOneTapLogin", "PolarisRedirectHelper", "PolarisTrustedDevicesUtils", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, a, i, l, s, u, c) {
        i === void 0 && (i = !1), l === void 0 && (l = null), s === void 0 && (s = !1), u === void 0 && (u = !1), c === void 0 && (c = null);
        var d = n.isFromReg === !0 ? "from_reg_password" : "password",
            m = JSON.stringify(o("PolarisTrustedDevicesUtils").getTrustedDevicesNonces());
        return function(p, _) {
            var f = p(o("PolarisLoginActionBaseLogin").baseLogin(e, t, d, n, a, i, l, m, s, u));
            return f.then(function(t) {
                var n = t.isAuthenticated,
                    i = t.response,
                    l = _(),
                    s = l.auth,
                    u = s.dyiJobID,
                    d = s.next;
                if (n) {
                    var m = i == null ? void 0 : i.loginNonce;
                    a === !0 && m != null && m !== "" && o("PolarisOneTapLogin").addLoginNonce(r("nullthrows")(i == null ? void 0 : i.userId), r("nullthrows")(i == null ? void 0 : i.loginNonce), e, r("nullthrows")(i == null ? void 0 : i.profilePictureUrl));
                    var p = d;
                    c != null && (p = d + "&destination_url=" + c);
                    var f = !!(i != null && i.oneTapPrompt);
                    o("PolarisRedirectHelper").redirectAfterLogin(p, !!(i != null && i.reactivated), f, (i == null ? void 0 : i.nonce) || "", u, (i == null ? void 0 : i.shouldShowProfileSelector) || !1)
                }
            }).catch(function(e) {
                return r("FBLogger")("ig_web").catching(e).mustfix("unexpected")
            })
        }
    }
    l.login = e
}), 98)