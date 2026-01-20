__d("PolarisWWWClaim", ["PolarisIGWebStorage"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "www-claim-v2";

    function s() {
        var t = o("PolarisIGWebStorage").getStorageForUser();
        return t ? t.getItem(e) : null
    }

    function u(t) {
        var n = o("PolarisIGWebStorage").getStorageForUser();
        n && n.setItem(e, t)
    }
    l.getWWWClaim = s, l.setWWWClaim = u
}), 98)