__d("getInstalledRelatedApps", ["FBLogger", "PolarisUA", "asyncToGeneratorRuntime", "getErrorSafe"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        is_ig4a_installed: !1,
        is_iglite_installed: !1
    };

    function s() {
        return u.apply(this, arguments)
    }

    function u() {
        return u = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
            try {
                if (typeof navigator.getInstalledRelatedApps == "function" && window.top === window && o("PolarisUA").isMobile()) {
                    var t = yield navigator.getInstalledRelatedApps(), n = !1, a = !1;
                    for (var i of t) i.id === "com.instagram.lite" ? n = !0 : i.id === "com.instagram.android" && (a = !0);
                    return {
                        is_ig4a_installed: a,
                        is_iglite_installed: n
                    }
                }
            } catch (e) {
                r("FBLogger")("ig_web").catching(r("getErrorSafe")(e))
            }
            return e
        }), u.apply(this, arguments)
    }
    l.default = s
}), 98)