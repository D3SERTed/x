__d("CometFullScreen", ["Promise"], (function(t, n, r, o, a, i) {
    "use strict";
    var e;

    function l(t) {
        var r = t.requestFullscreen || t.mozRequestFullScreen || t.msRequestFullscreen || t.webkitRequestFullscreen;
        return typeof r == "function" ? r.call(t) : (e || (e = n("Promise"))).reject()
    }

    function s() {
        var t = document.exitFullscreen || document.mozCancelFullScreen || document.msExitFullscreen || document.webkitExitFullscreen;
        return typeof t == "function" ? t.call(document) : (e || (e = n("Promise"))).reject()
    }

    function u() {
        return (document.webkitFullscreenEnabled === !0 || document.mozFullScreenEnabled === !0 || document.msFullscreenEnabled === !0 || document.fullscreenEnabled === !0) && (typeof document.webkitExitFullscreen == "function" || typeof document.mozCancelFullScreen == "function" || typeof document.msExitFullscreen == "function" || typeof document.exitFullscreen == "function")
    }

    function c() {
        return document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement || document.mozFullScreenElement || null
    }

    function d() {
        return c() != null
    }

    function m() {
        return ["webkitfullscreenchange", "mozfullscreenchange", "MSFullscreenChange", "fullscreenchange"]
    }

    function p(e) {
        var t = window.document,
            n = !1,
            r = !0;
        return m().forEach(function(o) {
                t.addEventListener(o, e, {
                    capture: n,
                    passive: r
                })
            }),
            function() {
                m().forEach(function(r) {
                    t.removeEventListener(r, e, n)
                })
            }
    }
    i.requestFullScreen = l, i.exitFullScreen = s, i.isSupported = u, i.getFullScreenElement = c, i.isFullScreen = d, i.getFullScreenChangeEventNames = m, i.subscribeToFullScreenChangeEvent = p
}), 66)