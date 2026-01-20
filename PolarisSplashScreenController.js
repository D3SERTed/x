__d("PolarisSplashScreenController", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = !1;

    function l() {
        e || u()
    }

    function s() {
        if (!e) {
            e = !0;
            var t = document.getElementById("splash-screen");
            t != null && (t.style.display = "block")
        }
    }

    function u() {
        e = !0;
        var t = document.getElementById("splash-screen");
        if (t != null) {
            var n = null,
                r = function() {
                    n != null && (window.clearTimeout(n), n = null), t.style.display = "none"
                };
            n == null && c() ? n = window.setTimeout(r, 2e3) : r()
        }
    }

    function c() {
        var e = document.getElementById("caa-reg-welcome-content");
        return e != null
    }
    i.hideIfControllerNotCalled = l, i.showSplash = s, i.hideSplash = u, i.checkIfCAAWelcomeContent = c
}), 66)