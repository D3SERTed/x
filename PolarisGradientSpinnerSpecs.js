__d("PolarisGradientSpinnerSpecs", ["PolarisIGTheme.react", "getRGBString_NOT_SSR_SAFE_DO_NOT_USE", "memoize", "polarisMemoizeLast"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        return t === !0 ? e < 22 ? 1.8 : e < 32 ? 2.3 : e < 37 ? 2.7 : 3.2 : e < 17 ? 1 : e < 40 ? 2 : 3
    }

    function s() {
        return {
            lineWidth: e,
            strokeStyle: r("polarisMemoizeLast")(function(e, t, n) {
                var o, a = e.createLinearGradient(0, n, t, 0);
                return a.addColorStop(.1218, (o = r("getRGBString_NOT_SSR_SAFE_DO_NOT_USE"))("gradient-yellow")), a.addColorStop(.3546, o("gradient-orange")), a.addColorStop(.5822, o("gradient-pink")), a.addColorStop(.8047, o("gradient-lavender")), a
            })
        }
    }
    var u = r("polarisMemoizeLast")(function(t) {
            return {
                lineWidth: function(n, r) {
                    return r === !0 ? e(n, r) : n < 53 ? 1 : 2
                },
                strokeStyle: function() {
                    return r("getRGBString_NOT_SSR_SAFE_DO_NOT_USE")("ig-elevated-separator", t === o("PolarisIGTheme.react").IGTheme.Dark ? "dark" : "light")
                }
            }
        }),
        c = r("polarisMemoizeLast")(function(t) {
            return {
                lineWidth: e,
                strokeStyle: r("polarisMemoizeLast")(function(e, n, a) {
                    var i = e.createLinearGradient(0, a, n, 0);
                    return i.addColorStop(0, r("getRGBString_NOT_SSR_SAFE_DO_NOT_USE")("ig-close-friends-refreshed", t === o("PolarisIGTheme.react").IGTheme.Dark ? "dark" : "light")), i
                })
            }
        }),
        d = r("memoize")(function() {
            return {
                lineWidth: e,
                strokeStyle: r("polarisMemoizeLast")(function(e, t, n) {
                    var r = e.createLinearGradient(0, n, t, 0);
                    return r.addColorStop(0, "#7638fa"), r
                })
            }
        }),
        m = r("memoize")(function() {
            return {
                lineWidth: e,
                strokeStyle: r("polarisMemoizeLast")(function(e, t, n) {
                    var o, a = e.createLinearGradient(0, 0, t, n);
                    return a.addColorStop(0, (o = r("getRGBString_NOT_SSR_SAFE_DO_NOT_USE"))("red-5")), a.addColorStop(.37, o("yellow-5")), a.addColorStop(.64, o("green-5")), a.addColorStop(.76, o("blue-5")), a.addColorStop(.9, o("purple-5")), a
                })
            }
        }),
        p = r("memoize")(function() {
            return {
                lineWidth: e,
                strokeStyle: r("polarisMemoizeLast")(function(e, t, n) {
                    var o, a = e.createLinearGradient(0, n, t, 0);
                    return a.addColorStop(.1218, (o = r("getRGBString_NOT_SSR_SAFE_DO_NOT_USE"))("gradient-yellow")), a.addColorStop(.3546, o("gradient-orange")), a.addColorStop(.5822, o("gradient-pink")), a.addColorStop(.8047, o("gradient-lavender")), a
                })
            }
        });
    l.getUnseenStorySpec = s, l.getSeenStorySpec = u, l.getCloseFriendsStorySpec = c, l.getFanClubStorySpec = d, l.getRainbowGradientStorySpec = m, l.getLiveGradientStorySpec = p
}), 98)