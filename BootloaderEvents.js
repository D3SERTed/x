__d("BootloaderEvents", ["Arbiter", "objectValues"], (function(t, n, r, o, a, i, l) {
    var e = "bootloader/bootload",
        s = "bootloader/bootload_started",
        u = "bootloader/callback_timeout",
        c = "bootloader/defer_timeout",
        d = "hasteResponse/handle",
        m = "bootloader/resource_in_longtail_bt_manifest",
        p = "bootloader/bootload_error",
        _ = new(r("Arbiter")),
        f = new Set,
        g = new Set,
        h = !1;

    function y(e, t) {
        return "haste_response_ef:" + e + ":" + (t != null ? t : "<unknown>")
    }

    function C(e) {
        var t = new Map;
        for (var n of r("objectValues")(e))
            for (var o of n) {
                var a = o[0],
                    i = o[1];
                t.set(a, i)
            }
        return t
    }

    function b() {
        return {
            blocking: new Map,
            nonblocking: new Map,
            default: new Map
        }
    }

    function v(e) {
        f.add(e), _.inform(s, e, "persistent")
    }

    function S(t) {
        f.delete(t), _.inform(e, t, "persistent")
    }

    function R(e, t) {
        g.add(y(e, t))
    }

    function L(e, t, n) {
        _.inform(y(e, t), n, "persistent")
    }

    function E(e) {
        _.inform(c, e, "persistent")
    }

    function k(e) {
        return _.subscribe(s, function(t, n) {
            return e(n)
        })
    }

    function I(t) {
        return _.subscribe(e, function(e, n) {
            return t(n)
        })
    }

    function T(e) {
        return _.subscribe(c, function(t, n) {
            return e(n)
        })
    }

    function D() {
        return new Set(f)
    }

    function x(e) {
        _.inform(d, e, "persistent")
    }

    function $(e) {
        return _.subscribe(d, function(t, n) {
            var r = y(n.source, n.sourceDetail);
            if (g.has(r)) {
                _.subscribe(r, function(t, r) {
                    return e(babelHelpers.extends({}, n, {
                        efData: r
                    }))
                });
                return
            }
            e(n)
        })
    }

    function P(e) {
        return _.subscribe(m, function(t, n) {
            e(n)
        })
    }

    function N() {
        return h
    }

    function M(e, t) {
        h = !0, _.inform(m, {
            hashes: e,
            source: t
        }, "persistent")
    }

    function w(e) {
        return _.subscribe(u, function(t, n) {
            e(n)
        })
    }

    function A(e) {
        _.inform(u, e, "persistent")
    }

    function F(e) {
        return _.subscribe(p, function(t, n) {
            return e(n)
        })
    }

    function O(e) {
        _.inform(p, e, "persistent")
    }
    l.flattenResourceMapSet = C, l.newResourceMapSet = b, l.notifyBootloadStart = v, l.notifyBootload = S, l.notifyHasteResponseEFStart = R, l.notifyHasteResponseEF = L, l.notifyDeferTimeout = E, l.onBootloadStarted = k, l.onBootload = I, l.onDeferTimeout = T, l.getActiveBootloads = D, l.notifyHasteResponse = x, l.onHasteResponse = $, l.onResourceInLongTailBTManifest = P, l.getHasDetectedResourceInLongTailBTManifest = N, l.notifyResourceInLongTailBTManifest = M, l.onBootloaderCallbackTimeout = w, l.notifyBootloaderCallbackTimeout = A, l.onBootloadError = F, l.notifyBootloadError = O
}), 98)