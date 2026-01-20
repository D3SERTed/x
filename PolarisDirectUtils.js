__d("PolarisDirectUtils", ["PolarisEmojiConstants", "immutable-4.0.0-rc.9"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return Date.now() * 1e3
    }

    function s(e) {
        return {
            frequentlyUsed: o("immutable-4.0.0-rc.9").List(Array.from(e.entries()).sort(function(e, t) {
                return t[1] - e[1]
            }).map(function(e) {
                return e[0]
            }).slice(0, o("PolarisEmojiConstants").countOfMaxShownFrequentlyUsedEmojis)),
            usageFrequenciesCounter: e
        }
    }
    l.getCurrentTimestampForDirect = e, l.toEmojiState = s
}), 98)