__d("sdk.cp.Storage", ["MPNSingletonProvider", "sdk.WebStorage", "sdk.cp.Constants"], function(e, t, n, r, o, a, i) {
    "use strict";
    var l = (function() {
        function e() {}
        var t = e.prototype;
        return t.setState = function(e) {
            var t = r("sdk.WebStorage").getLocalStorageForRead();
            if (t) try {
                if (e == null) t.removeItem(n("sdk.cp.Constants").localStateKey);
                else {
                    var o = t.getItem(n("sdk.cp.Constants").localStateKey);
                    o == null ? t.setItem(n("sdk.cp.Constants").localStateKey, c("JSON", "stringify", !1, c("JSON", "parse", !1, e))) : (o = c("JSON", "parse", !1, o), e = c("JSON", "parse", !1, e), t.setItem(n("sdk.cp.Constants").localStateKey, c("JSON", "stringify", !1, d.extends({}, o, e))))
                }
            } catch (e) {
                return
            }
        }, t.getStateJSON = function() {
            var e = r("sdk.WebStorage").getLocalStorageForRead();
            return e ? (e = e.getItem(n("sdk.cp.Constants").localStateKey), e == null ? "{}" : c("JSON", "stringify", !1, c("JSON", "parse", !1, e))) : "{}"
        }, e
    })();
    e = new(n("MPNSingletonProvider"))(function() {
        return new l
    }), t = e.get(), i.default = t
}, 98)