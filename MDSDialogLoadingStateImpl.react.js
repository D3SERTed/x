__d("MDSDialogLoadingStateImpl.react", ["MDSColumn.react", "MDSColumnItem.react", "MDSGlimmer.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            bodyGlimmer: {
                borderStartStartRadius: "x1i5p2am",
                borderStartEndRadius: "x1whfx0g",
                borderEndEndRadius: "xr2y4jy",
                borderEndStartRadius: "x1ihp6rs",
                height: "x1kpxq89",
                marginBottom: "x1yztbdb",
                $$css: !0
            },
            bodyGlimmerFirst: {
                width: "xktia5q",
                $$css: !0
            },
            bodyGlimmerSecond: {
                width: "x65xoit",
                $$css: !0
            }
        };

    function c() {
        return s.jsxs(r("MDSColumn.react"), {
            align: "center",
            spacing: 4,
            children: [s.jsx(r("MDSColumnItem.react"), {
                children: s.jsx(r("MDSGlimmer.react"), {
                    index: 0,
                    xstyle: [u.bodyGlimmer, u.bodyGlimmerFirst]
                })
            }), s.jsx(r("MDSColumnItem.react"), {
                children: s.jsx(r("MDSGlimmer.react"), {
                    index: 0,
                    xstyle: [u.bodyGlimmer, u.bodyGlimmerSecond]
                })
            }), s.jsx(r("MDSColumnItem.react"), {
                children: s.jsx(r("MDSGlimmer.react"), {
                    index: 0,
                    xstyle: [u.bodyGlimmer, u.bodyGlimmerFirst]
                })
            })]
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)