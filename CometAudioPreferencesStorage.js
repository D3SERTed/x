__d("CometAudioPreferencesStorage", ["WebStorage", "clearTimeout", "setTimeout"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {
            MEDIA_MUTED: "comet_video_muted",
            MEDIA_VOLUME: "comet_video_volume"
        },
        u = 1,
        c = !0,
        d = null,
        m = 500,
        p = null,
        _ = null;

    function f() {
        try {
            return (e || (e = r("WebStorage"))).getLocalStorage()
        } catch (e) {
            return null
        }
    }

    function g(e, t) {
        if (e == null) return null;
        try {
            return e.getItem(t)
        } catch (e) {
            return null
        }
    }

    function h(e, t, n) {
        if (e != null) try {
            e.setItem(t, n)
        } catch (e) {}
    }

    function y() {
        if (p != null && _ != null) return {
            muted: _,
            volume: p
        };
        var e = p == null || _ == null ? f() : null,
            t;
        if (p != null) t = p;
        else {
            t = u;
            var n = g(e, s.MEDIA_VOLUME);
            if (n != null) {
                var r = parseFloat(n);
                !isNaN(r) && r >= 0 && r <= 1 && (t = r)
            }
        }
        var o;
        if (_ != null) o = _;
        else {
            o = c;
            var a = g(e, s.MEDIA_MUTED);
            a != null && (o = a === "true")
        }
        return {
            muted: o,
            volume: t
        }
    }

    function C(e) {
        var t = f(),
            n = Math.max(0, Math.min(1, e));
        h(t, s.MEDIA_VOLUME, String(n))
    }

    function b(e) {
        var t = f();
        h(t, s.MEDIA_MUTED, String(e))
    }

    function v(e, t) {
        C(e), b(t)
    }

    function S(e, t) {
        p = e, _ = t, d != null && r("clearTimeout")(d), d = r("setTimeout")(function() {
            v(e, t), p = null, _ = null, d = null
        }, m)
    }

    function R(e, t, n) {
        n === "user_initiated" && (b(t), S(e, t))
    }
    var L = {
        getMediaVolumeSettings: y,
        recordUserInitiatedVolumeChange: R
    };
    l.getMediaVolumeSettings = y, l.recordUserInitiatedVolumeChange = R, l.CometAudioPreferencesStorage = L
}), 98)