__d("sdk.modFeatureCheck", ["JSSDKConfig"], function(e, t, n, r, o, a, i) {
    function e(e, t, n) {
        if (n === void 0 && (n = !1), r("JSSDKConfig").features && e in r("JSSDKConfig").features) {
            var o = r("JSSDKConfig").features[e];
            if (typeof o == "object" && Array.isArray(o)) return t.some(function(e) {
                return o.some(function(t) {
                    return e % t === 0
                })
            })
        }
        return n
    }
    i.forIDs = e
}, 98)