__d("polarisActivityUtils", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        var t = ["comments", "likes", "relationships", "usertags"];
        for (var n of t)
            if (n in e && e[n] > 0) return !0;
        return !1
    }
    i.hasUnreadCountsV2 = e
}), 66)