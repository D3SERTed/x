__d("CometBackgroundImage.react", ["CometImage.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            block: {
                display: "x1lliihq",
                $$css: !0
            },
            root: {
                borderStartStartRadius: "x1fmog5m",
                borderStartEndRadius: "xu25z0z",
                borderEndEndRadius: "x140muxe",
                borderEndStartRadius: "xo1y3bh",
                height: "x5yr21d",
                objectFit: "xl1xv1r",
                width: "xh8yej3",
                $$css: !0
            }
        };

    function c(e) {
        var t = e.alt,
            n = e.displayBlock,
            o = e.draggable,
            a = e.height,
            i = e.loading,
            l = e.onError,
            c = e.onLoad,
            d = e.src;
        return s.jsx(r("CometImage.react"), {
            alt: t,
            draggable: o,
            height: a,
            loading: i || void 0,
            objectFit: "cover",
            onError: l,
            onLoad: c,
            src: d,
            xstyle: [u.root, n && u.block]
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)