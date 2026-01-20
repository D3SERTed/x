__d("useCometPressableContextMenu", ["CometContainerPressableContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useContext,
        c = s.useEffect,
        d = s.useRef;

    function m(e) {
        var t = e.isContainerTarget,
            n = t === void 0 ? !1 : t,
            o = e.linkProps,
            a = e.localRef,
            i = e.onContextMenu,
            l = e.preventContextMenu,
            s = u(r("CometContainerPressableContext")),
            m = d(null);
        c(function() {
            n && s && s.onMount({
                onContextMenu: function(t) {
                    l === !0 && t.preventDefault(), i != null && i(t)
                },
                onPress: function(t) {
                    var e = a.current;
                    e && e.click()
                },
                target: o == null ? void 0 : o.target,
                url: o == null ? void 0 : o.url
            }, m)
        }, [s, n, i, l, o == null ? void 0 : o.url, o == null ? void 0 : o.target, a])
    }
    l.default = m
}), 98)