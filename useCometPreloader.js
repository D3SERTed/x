__d("useCometPreloader", ["Bootloader", "CometMouseActivity", "ServerJsRuntimeEnvironment", "emptyFunction", "gkx", "react", "useCometPreloaderBase"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useMemo,
        d = s.useRef;

    function m(e) {
        return e.pointerType === "mouse"
    }

    function p(e, t, n, o, a) {
        var i;
        return {
            onFocusInPreloader: i = r("emptyFunction"),
            onFocusOutPreloader: i,
            onHighIntentPreloader: i,
            onHoverInPreloader: i,
            onHoverMovePreloader: i,
            onHoverOutPreloader: i,
            onPressInPreloader: i
        }
    }

    function _(e, t, n, o, a) {
        var i = c(function() {
                var e = function(t) {
                        r("Bootloader").forceFlush(), a == null || a.lowSignalPreloaderCallback == null || a.lowSignalPreloaderCallback(t)
                    },
                    t = function(t) {
                        r("Bootloader").forceFlush(), a == null || a.highSignalPreloaderCallback == null || a.highSignalPreloaderCallback(t)
                    };
                return {
                    highSignalPreloaderCallback: t,
                    lowSignalPreloaderCallback: e
                }
            }, [a]),
            l = d(),
            s = e === "button_aggressive" ? "button" : e,
            p = u(function() {
                l.current == null || l.current(), l.current = null, o == null || o()
            }, [o]),
            _ = r("useCometPreloaderBase")(s, t, n, p, i),
            f = _.onFocusInPreloader,
            g = _.onFocusOutPreloader,
            h = _.onHighIntentPreloader,
            y = _.onHoverInPreloader,
            C = _.onHoverOutPreloader,
            b = _.onPressInPreloader,
            v = u(function(e) {
                m(e) && b(e)
            }, [b]),
            S = u(function(t) {
                if (y(t), e === "button_aggressive") {
                    var o = function() {
                        n == null || n(), i.highSignalPreloaderCallback == null || i.highSignalPreloaderCallback("onhoverin")
                    };
                    l.current != null && (l.current(), l.current = null), l.current = r("CometMouseActivity").addOnMouseStopCallbackOnce(o)
                }
            }, [i, n, y, e]);
        return {
            onFocusInPreloader: r("gkx")("4225") ? f : r("emptyFunction"),
            onFocusOutPreloader: r("gkx")("4225") ? g : r("emptyFunction"),
            onHighIntentPreloader: h,
            onHoverInPreloader: S,
            onHoverMovePreloader: r("emptyFunction"),
            onHoverOutPreloader: C,
            onPressInPreloader: v
        }
    }
    var f = o("ServerJsRuntimeEnvironment").isRunningServerJsRuntime() ? p : _;
    l.default = f
}), 98)