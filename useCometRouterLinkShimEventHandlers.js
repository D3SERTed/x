__d("useCometRouterLinkShimEventHandlers", ["CometGHLRenderingContext", "ReactDOM", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useContext,
        c = s.useState;

    function d(e) {
        var t = e.onContextMenu,
            n = e.onHoverStart,
            a = e.onPress,
            i = e.shimmed,
            l = u(r("CometGHLRenderingContext")),
            s = c(l),
            d = s[0],
            m = s[1];

        function p(e) {
            t && t(e), d && o("ReactDOM").flushSync(function() {
                m(!1)
            })
        }

        function _(e) {
            a && a(e), d && o("ReactDOM").flushSync(function() {
                m(!1)
            })
        }

        function f(e) {
            n && n(e), i === !0 && m(!0)
        }
        return {
            onContextMenu: p,
            onHoverStart: f,
            onPress: _,
            useOrigHref: d
        }
    }
    l.default = d
}), 98)