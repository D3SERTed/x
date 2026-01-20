__d("PolarisVirtualHSnapScrollComponents.react", ["cx", "Locale", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(2),
            n = e.children,
            r;
        return t[0] !== n ? (r = u.jsx("ul", {
            className: "_acay",
            children: n
        }), t[0] = n, t[1] = r) : r = t[1], r
    }

    function d(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.children,
            r = e.listItemStyle,
            a = e.onFocus,
            i = e.x,
            l = "translateX(" + (o("Locale").isRTL() ? -1 : 1) * i + "px)",
            s;
        t[0] !== r || t[1] !== l ? (s = babelHelpers.extends({}, r, {
            transform: l
        }), t[0] = r, t[1] = l, t[2] = s) : s = t[2];
        var c = s,
            d;
        return t[3] !== n || t[4] !== a || t[5] !== c ? (d = u.jsx("li", {
            className: "_acaz",
            onFocus: a,
            style: c,
            tabIndex: -1,
            children: n
        }), t[3] = n, t[4] = a, t[5] = c, t[6] = d) : d = t[6], d
    }

    function m(e) {
        var t = o("react-compiler-runtime").c(8),
            n = e.gutterStyle,
            r = e.width;
        if (r === 0) {
            var a = "translateX(" + (o("Locale").isRTL() ? -1 : 1) * (e.end - 1) + "px)",
                i;
            if (t[0] !== n || t[1] !== a) {
                var l = babelHelpers.extends({}, n, {
                    transform: a,
                    width: 1
                });
                i = u.jsx("li", {
                    style: l
                }), t[0] = n, t[1] = a, t[2] = i
            } else i = t[2];
            return i
        }
        var s;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (s = ["start", "end"], t[3] = s) : s = t[3];
        var c;
        return t[4] !== n || t[5] !== e || t[6] !== r ? (c = s.map(function(t) {
            var a = e[t],
                i = babelHelpers.extends({}, n, {
                    transform: "translateX(" + (o("Locale").isRTL() ? -1 : 1) * a + "px)",
                    width: r
                });
            return u.jsx("li", {
                style: i
            }, "gutter_" + t)
        }), t[4] = n, t[5] = e, t[6] = r, t[7] = c) : c = t[7], c
    }
    l.VirtualHSnapScrollList = c, l.VirtualHSnapScrollListItem = d, l.VirtualHSnapScrollGutter = m
}), 98)