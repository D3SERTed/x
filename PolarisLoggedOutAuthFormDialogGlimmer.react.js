__d("PolarisLoggedOutAuthFormDialogGlimmer.react", ["IGCoreModal.react", "IGDSBox.react", "IGDSGlimmer.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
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
                height: "x10w6t97",
                marginTop: "x1xmf6yo",
                width: "xrig58e",
                $$css: !0
            },
            inputGlimmer: {
                backgroundColor: "x1njphrp",
                height: "xc9qbxq",
                width: "xrig58e",
                $$css: !0
            },
            linkGlimmer: {
                backgroundColor: "x1njphrp",
                height: "x1qx5ct2",
                width: "xycev2y",
                $$css: !0
            },
            linkSmallGlimmer: {
                backgroundColor: "x1njphrp",
                height: "xmix8c7",
                width: "xxljpkc",
                $$css: !0
            },
            orGlimmer: {
                backgroundColor: "x1njphrp",
                height: "xx3o462",
                width: "x1jx8tsq",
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
        var t = o("react-compiler-runtime").c(11),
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
            marginTop: 6,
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
            marginTop: 5,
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
        var d;
        t[4] === Symbol.for("react.memo_cache_sentinel") ? (d = s.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            alignSelf: "stretch",
            direction: "column",
            marginTop: 5,
            padding: 4,
            rowGap: 2,
            children: [s.jsx(r("IGDSGlimmer.react"), {
                index: 3,
                xstyle: u.inputGlimmer
            }), s.jsx(r("IGDSGlimmer.react"), {
                index: 4,
                xstyle: u.inputGlimmer
            }), s.jsx(r("IGDSGlimmer.react"), {
                index: 5,
                xstyle: u.buttonGlimmer
            })]
        }), t[4] = d) : d = t[4];
        var m;
        t[5] === Symbol.for("react.memo_cache_sentinel") ? (m = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            alignSelf: "stretch",
            marginTop: 1,
            children: s.jsx(r("IGDSGlimmer.react"), {
                index: 6,
                xstyle: u.orGlimmer
            })
        }), t[5] = m) : m = t[5];
        var p;
        t[6] === Symbol.for("react.memo_cache_sentinel") ? (p = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            alignSelf: "stretch",
            marginTop: 7,
            children: s.jsx(r("IGDSGlimmer.react"), {
                index: 6,
                xstyle: u.linkGlimmer
            })
        }), t[6] = p) : p = t[6];
        var _;
        t[7] === Symbol.for("react.memo_cache_sentinel") ? (_ = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            alignSelf: "stretch",
            marginTop: 5,
            children: s.jsx(r("IGDSGlimmer.react"), {
                index: 6,
                xstyle: u.linkSmallGlimmer
            })
        }), t[7] = _) : _ = t[7];
        var f;
        t[8] === Symbol.for("react.memo_cache_sentinel") ? (f = s.jsx(r("IGDSBox.react"), {
            maxHeight: 800,
            overflow: "auto",
            children: s.jsxs("div", babelHelpers.extends({}, a, {
                children: [c, d, m, p, _, s.jsx(r("IGDSBox.react"), {
                    alignItems: "center",
                    alignSelf: "stretch",
                    marginBottom: 5,
                    marginTop: 15,
                    children: s.jsx(r("IGDSGlimmer.react"), {
                        index: 6,
                        xstyle: u.linkGlimmer
                    })
                })]
            }))
        }), t[8] = f) : f = t[8];
        var g;
        return t[9] !== n ? (g = s.jsx(r("IGCoreModal.react"), {
            closeButtonPosition: "hidden",
            onClose: n,
            children: f
        }), t[9] = n, t[10] = g) : g = t[10], g
    }
    l.default = c
}), 98)