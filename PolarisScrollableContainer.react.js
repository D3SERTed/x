__d("PolarisScrollableContainer.react", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useRef,
        c = s.createContext({
            scrollableContainer: null
        });

    function d(e) {
        var t = e.children,
            n = e.className,
            r = e.style,
            o = u(null);
        return s.jsx(c.Provider, {
            value: {
                scrollableContainer: o.current
            },
            children: s.jsx("div", {
                className: n,
                ref: o,
                style: r,
                children: t
            })
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.ScrollableContainerContext = c, l.ScrollableContainer = d
}), 98)