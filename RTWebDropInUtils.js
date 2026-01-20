__d("RTWebDropInUtils", ["FBLogger", "getErrorSafe"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "drop_in_metadata",
        s = function(n) {
            var t;
            return t = {}, t[e] = JSON.stringify({
                is_drop_in: n ? "1" : "0"
            }), t
        },
        u = function(t) {
            var e = c(t),
                n = e.isDropIn;
            return n
        },
        c = function(n) {
            var t = n == null ? void 0 : n[e];
            if (t != null) try {
                var o = JSON.parse(t);
                return {
                    isDropIn: o.is_drop_in === "1"
                }
            } catch (e) {
                var a = r("getErrorSafe")(e);
                return r("FBLogger")("rtc_www").catching(a).warn("Failed to parse drop_in_metadata app message"), {
                    isDropIn: !1
                }
            }
            return {
                isDropIn: !1
            }
        };
    l.getDropInAppMessages = s, l.isDropInFromAppMessages = u
}), 98)