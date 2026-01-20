__d("PolarisScrollPositionHistory", ["CometEventListener", "ExecutionEnvironment", "FBLogger", "PolarisIGWebStorage", "PolarisRoutes", "browserHistory_DO_NOT_USE", "isStringNullOrEmpty"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {},
        u = !1;

    function c() {
        var e = {},
            t = o("PolarisIGWebStorage").getStorageForUser();
        if (t) {
            var n = t.getItem("routeScrollPos");
            try {
                e = r("isStringNullOrEmpty")(n) ? {} : JSON.parse(n)
            } catch (e) {
                r("FBLogger")("ig_web").mustfix("Error parsing routeScrollPos from scrollPositionHistory")
            }
        }
        s = e
    }
    c();

    function d() {
        u = !0, (e || (e = r("ExecutionEnvironment"))).canUseDOM && "scrollRestoration" in history && (history.scrollRestoration = "manual")
    }

    function m(e) {
        var t = o("PolarisIGWebStorage").getStorageForUser(),
            n = e.pathname;
        !t || !n || (delete s[n], t.setItem("routeScrollPos", JSON.stringify(s)))
    }

    function p(t, n) {
        if (!(!(e || (e = r("ExecutionEnvironment"))).canUseDOM || !document.querySelectorAll("#react-root > *"))) {
            var a = o("PolarisIGWebStorage").getStorageForUser(),
                i = t.pathname;
            !a || !i || (s[i] = {
                x: n == null ? window.scrollX : n.scrollLeft,
                y: n == null ? window.scrollY : n.scrollTop
            }, a.setItem("routeScrollPos", JSON.stringify(s)))
        }
    }

    function _() {
        var e = o("browserHistory_DO_NOT_USE").getPath(o("browserHistory_DO_NOT_USE").browserHistory),
            t = {};
        return e && (t = s[e] || {}), babelHelpers.extends({
            x: 0,
            y: 0
        }, t)
    }

    function f(e, t, n) {
        e == null ? document.fullscreenElement || window.scrollTo(t, n) : (e.scrollLeft = t, e.scrollTop = n)
    }

    function g(t, n) {
        if (u || r("FBLogger")("ig_web").mustfix("you should disableNativeScrollRestoration in your router"), !(!(e || (e = r("ExecutionEnvironment"))).canUseDOM || !document.querySelectorAll("#react-root > *"))) {
            var o = t ? _() : {
                    x: 0,
                    y: 0
                },
                a = o.x,
                i = o.y;
            f(n, a, i)
        }
    }

    function h() {
        return window.location.pathname === o("PolarisRoutes").FEED_PATH || window.location.pathname === o("PolarisRoutes").POLARIS_CLIPS_TAB_PAGE_PATH
    }

    function y(e) {
        var t;
        return e.action === o("browserHistory_DO_NOT_USE").ACTION.POP || !!((t = e.location.state) != null && t.scrollRestore) || h()
    }

    function C() {
        p(o("browserHistory_DO_NOT_USE").browserHistory.location);
        var e = r("CometEventListener").listen(document, "webkitfullscreenchange", function() {
            if (!document.fullscreenElement) {
                e.remove();
                var t = _(),
                    n = t.x,
                    r = t.y;
                window.scrollTo(n, r)
            }
        })
    }
    l.disableNativeScrollRestoration = d, l.clearScrollPosition = m, l.saveScrollPosition = p, l.setScrollPosition = f, l.restoreScrollPosition = g, l.shouldRestoreScroll = y, l.restoreScrollPositionOnFullscreenExit = C
}), 98)