__d("CometCardedDialogLoadingStateGlimmer.react", ["BaseLoadingStateElement.react", "FDSGlimmer.react", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            bodyGlimmer: {
                borderStartStartRadius: "xr9w4p7",
                borderStartEndRadius: "x7f0h72",
                borderEndEndRadius: "x1nug9m2",
                borderEndStartRadius: "x18qtlnh",
                height: "x1v9usgg",
                marginBottom: "x1u7kmwd",
                $$css: !0
            },
            bodyGlimmerContainer: {
                paddingBottom: "x1gwgq1z",
                paddingInlineStart: "x106a9eq",
                paddingInlineEnd: "x1xnnf8n",
                paddingLeft: null,
                paddingRight: null,
                paddingTop: "x1cnzs8",
                $$css: !0
            },
            bodyGlimmerFirst: {
                width: "xktia5q",
                $$css: !0
            },
            bodyGlimmerSecond: {
                width: "xz84dc7",
                $$css: !0
            },
            header: {
                alignItems: "x6s0dn4",
                borderBottomColor: "x1nb4dca",
                borderBottomStyle: "x1q0q8m5",
                borderBottomWidth: "xso031l",
                display: "x78zum5",
                height: "xng8ra",
                justifyContent: "xl56j7k",
                textAlign: "x2b8uid",
                $$css: !0
            },
            headerGlimmer: {
                borderStartStartRadius: "xr9w4p7",
                borderStartEndRadius: "x7f0h72",
                borderEndEndRadius: "x1nug9m2",
                borderEndStartRadius: "x18qtlnh",
                height: "x1v9usgg",
                width: "x1exxlbk",
                $$css: !0
            }
        };

    function c(e) {
        var t = e.bodyGlimmerContainerXStyle,
            n = t === void 0 ? null : t,
            a = e.withHeader,
            i = a === void 0 ? !1 : a;
        return s.jsxs(r("BaseLoadingStateElement.react"), {
            children: [i && s.jsx(o("react-strict-dom").html.div, {
                style: u.header,
                children: s.jsx(r("FDSGlimmer.react"), {
                    index: 0,
                    xstyle: u.headerGlimmer
                })
            }), s.jsxs(o("react-strict-dom").html.div, {
                style: [u.bodyGlimmerContainer, n],
                children: [s.jsx(r("FDSGlimmer.react"), {
                    index: 1,
                    xstyle: [u.bodyGlimmer, u.bodyGlimmerFirst]
                }), s.jsx(r("FDSGlimmer.react"), {
                    index: 2,
                    xstyle: [u.bodyGlimmer, u.bodyGlimmerSecond]
                })]
            })]
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)