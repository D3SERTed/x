__d("PolarisLoggedOutDesktopLandingDialogGlimmer.react", ["IGCoreModal.react", "IGDSBox.react", "IGDSGlimmer.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            avatarGlimmer: {
                backgroundColor: "x1njphrp",
                borderStartStartRadius: "xvs2etk",
                borderStartEndRadius: "xg3wpu6",
                borderEndEndRadius: "x1jwbhkm",
                borderEndStartRadius: "xgg4q86",
                height: "x5yr21d",
                width: "xh8yej3",
                $$css: !0
            },
            bodyGlimmer: {
                backgroundColor: "x1njphrp",
                height: "x1ta3ar0",
                width: "x1vz4e29",
                $$css: !0
            },
            buttonGlimmer: {
                backgroundColor: "x1njphrp",
                height: "xn3w4p2",
                width: "xh8yej3",
                $$css: !0
            },
            footerGlimmer: {
                backgroundColor: "x1njphrp",
                height: "xx3o462",
                width: "xg0jo4d x1mvd5oc",
                $$css: !0
            },
            titleGlimmer: {
                backgroundColor: "x1njphrp",
                height: "xi0exxh",
                width: "xz84dc7",
                $$css: !0
            }
        };

    function c(e) {
        var t = o("react-compiler-runtime").c(9),
            n = e.onClose,
            a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
            className: "x7r02ix"
        }, t[0] = a) : a = t[0];
        var i;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (i = s.jsx(r("IGDSBox.react"), {
            height: 105,
            justifyContent: "center",
            marginBottom: 4,
            marginTop: 10,
            shape: "circle",
            width: 105,
            children: s.jsx(r("IGDSGlimmer.react"), {
                index: 0,
                xstyle: u.avatarGlimmer
            })
        }), t[1] = i) : i = t[1];
        var l;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (l = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            alignSelf: "stretch",
            marginBottom: 3,
            children: s.jsx(r("IGDSGlimmer.react"), {
                index: 1,
                xstyle: u.titleGlimmer
            })
        }), t[2] = l) : l = t[2];
        var c;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (c = s.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            alignSelf: "stretch",
            direction: "column",
            marginBottom: 3,
            children: [i, l, s.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                alignSelf: "stretch",
                paddingX: 10,
                children: s.jsx(r("IGDSGlimmer.react"), {
                    index: 2,
                    xstyle: u.bodyGlimmer
                })
            })]
        }), t[3] = c) : c = t[3];
        var d, m;
        t[4] === Symbol.for("react.memo_cache_sentinel") ? (d = s.jsx(r("IGDSGlimmer.react"), {
            index: 3,
            xstyle: u.buttonGlimmer
        }), m = s.jsx(r("IGDSGlimmer.react"), {
            index: 4,
            xstyle: u.buttonGlimmer
        }), t[4] = d, t[5] = m) : (d = t[4], m = t[5]);
        var p;
        t[6] === Symbol.for("react.memo_cache_sentinel") ? (p = s.jsx(r("IGDSBox.react"), {
            maxHeight: 800,
            overflow: "auto",
            children: s.jsxs("div", babelHelpers.extends({}, a, {
                children: [c, s.jsxs(r("IGDSBox.react"), {
                    alignSelf: "stretch",
                    direction: "column",
                    padding: 4,
                    rowGap: 2,
                    children: [d, m, s.jsxs(r("IGDSBox.react"), {
                        alignItems: "center",
                        alignSelf: "stretch",
                        marginBottom: 1,
                        marginTop: 3,
                        paddingX: 3,
                        rowGap: 1,
                        children: [s.jsx(r("IGDSGlimmer.react"), {
                            index: 5,
                            xstyle: u.footerGlimmer
                        }), s.jsx(r("IGDSGlimmer.react"), {
                            index: 6,
                            xstyle: u.footerGlimmer
                        })]
                    })]
                })]
            }))
        }), t[6] = p) : p = t[6];
        var _;
        return t[7] !== n ? (_ = s.jsx(r("IGCoreModal.react"), {
            closeButtonPosition: "hidden",
            onClose: n,
            children: p
        }), t[7] = n, t[8] = _) : _ = t[8], _
    }
    l.default = c
}), 98)