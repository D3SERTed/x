__d("FocusInertRegion.react", ["react", "setElementCanTab"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useLayoutEffect,
        d = u.useRef,
        m = s.unstable_Scope;

    function p(e) {
        var t = e.children,
            n = e.disabled,
            r = n === void 0 ? !1 : n,
            a = e.focusQuery,
            i = e.forceHTMLInert,
            l = i === void 0 ? !1 : i,
            u = d(null);
        return c(function() {
            var e = u.current;
            if (a && e != null) {
                var t = e.DO_NOT_USE_queryAllNodes(a);
                if (t !== null)
                    for (var n = 0; n < t.length; n++) {
                        var i = t[n];
                        o("setElementCanTab").setElementCanTab(i, r)
                    }
            }
        }, [r, a]), s.jsx(m, {
            ref: u,
            children: !r && l ? s.jsx("div", {
                inert: "",
                children: t
            }) : t
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)