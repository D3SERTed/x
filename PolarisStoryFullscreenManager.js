__d("PolarisStoryFullscreenManager", ["CometEventListener", "CometFullScreen", "ExecutionEnvironment", "PolarisLockOrientation", "PolarisUA", "memoize"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = null,
        u = null;

    function c() {
        return o("PolarisUA").isUCBrowserWithUnsupportedFullscreen() || o("PolarisUA").isOperaWithUnsupportedFullscreen()
    }
    var d = r("memoize")(function() {
        return (e || (e = r("ExecutionEnvironment"))).canUseDOM && o("PolarisUA").isMobile() && !("e2eDisableFullscreen" in window) && o("CometFullScreen").isSupported() && !c()
    });

    function m() {
        s != null && s.remove(), s = null
    }

    function p(e, t) {
        d() && (!document.fullscreenElement && document.body && (o("CometFullScreen").requestFullScreen(document.body), e(), m(), u = t, s = r("CometEventListener").listen(document, "fullscreenchange", _)), o("PolarisLockOrientation").lockOrientation("portrait").catch(function() {}))
    }

    function _() {
        document.fullscreenElement || (m(), u && (u(), u = null))
    }

    function f() {
        m(), (e || (e = r("ExecutionEnvironment"))).canUseDOM && o("PolarisUA").isMobile() && document.fullscreenElement && o("CometFullScreen").exitFullScreen();
        try {
            o("PolarisLockOrientation").unlockOrientation()
        } catch (e) {}
    }
    l.fullscreenAvailable = d, l.onStoryWillOpen = p, l.onStoryDidExit = f
}), 98)