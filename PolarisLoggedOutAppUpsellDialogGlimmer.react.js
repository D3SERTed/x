__d("PolarisLoggedOutAppUpsellDialogGlimmer.react", ["IGCoreModal.react", "IGDSBox.react", "IGDSDivider.react", "IGDSGlimmer.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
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
                height: "x1v9usgg",
                marginTop: "xdj266r xpgj3th",
                width: "xg0jo4d x1mvd5oc",
                $$css: !0
            },
            buttonGlimmer: {
                backgroundColor: "x1njphrp",
                height: "xrtz9ly",
                width: "xh8yej3",
                $$css: !0
            },
            footerGlimmer: {
                backgroundColor: "x1njphrp",
                height: "xmix8c7",
                width: "xrig58e",
                $$css: !0
            },
            linkGlimmer: {
                backgroundColor: "x1njphrp",
                height: "xxk0z11",
                width: "xh8yej3",
                $$css: !0
            },
            titleGlimmer: {
                backgroundColor: "x1njphrp",
                height: "xhvdbge",
                width: "xz84dc7",
                $$css: !0
            }
        };

    function c(e) {
        var t = o("react-compiler-runtime").c(9),
            n = e.onClose,
            a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            marginBottom: 1,
            paddingY: 3,
            children: s.jsx(r("IGDSBox.react"), {
                height: 64,
                shape: "circle",
                width: 64,
                children: s.jsx(r("IGDSGlimmer.react"), {
                    index: 0,
                    xstyle: u.avatarGlimmer
                })
            })
        }), t[0] = a) : a = t[0];
        var i;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (i = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            marginBottom: 2,
            marginTop: 2,
            children: s.jsx(r("IGDSGlimmer.react"), {
                index: 1,
                xstyle: u.titleGlimmer
            })
        }), t[1] = i) : i = t[1];
        var l;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (l = s.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            marginBottom: 4,
            children: [s.jsx(r("IGDSGlimmer.react"), {
                index: 2,
                xstyle: u.bodyGlimmer
            }), s.jsx(r("IGDSGlimmer.react"), {
                index: 3,
                xstyle: u.bodyGlimmer
            })]
        }), t[2] = l) : l = t[2];
        var c, d;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (c = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            marginBottom: 3,
            children: s.jsx(r("IGDSGlimmer.react"), {
                index: 4,
                xstyle: u.buttonGlimmer
            })
        }), d = s.jsx(r("IGDSGlimmer.react"), {
            index: 5,
            xstyle: u.linkGlimmer
        }), t[3] = c, t[4] = d) : (c = t[3], d = t[4]);
        var m;
        t[5] === Symbol.for("react.memo_cache_sentinel") ? (m = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            marginTop: 3,
            position: "relative",
            children: s.jsx(r("IGDSDivider.react"), {
                style: "elevated"
            })
        }), t[5] = m) : m = t[5];
        var p;
        t[6] === Symbol.for("react.memo_cache_sentinel") ? (p = s.jsxs(r("IGDSBox.react"), {
            alignItems: "stretch",
            padding: 4,
            children: [a, i, l, c, d, m, s.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                direction: "row",
                justifyContent: "center",
                marginTop: 2,
                children: s.jsx(r("IGDSGlimmer.react"), {
                    index: 6,
                    xstyle: u.footerGlimmer
                })
            })]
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