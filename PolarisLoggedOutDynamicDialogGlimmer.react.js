__d("PolarisLoggedOutDynamicDialogGlimmer.react", ["IGDSBox.react", "IGDSDialogBackwardsCompatibilityWrapper.react", "IGDSDialogLegacy.react", "IGDSGlimmer.react", "PolarisUA", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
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
                height: "x5kalc8",
                width: "xrig58e",
                $$css: !0
            },
            dialog: {
                borderStartStartRadius: "x51soum",
                borderStartEndRadius: "x1p52sp3",
                borderEndEndRadius: "xkyogvf",
                borderEndStartRadius: "xluoswm",
                $$css: !0
            },
            dialogContainer: {
                marginBottom: "xat24cr",
                marginInlineEnd: "x11t971q",
                marginInlineStart: "xvc5jky",
                marginTop: "xdj266r",
                maxHeight: "xdnzh0y",
                maxWidth: "x1n7qst7 x1x903rt",
                minHeight: "x5mc7k8",
                $$css: !0
            },
            linkGlimmer: {
                backgroundColor: "x1njphrp",
                height: "xmix8c7",
                width: "x17tiq77",
                $$css: !0
            },
            titleGlimmer: {
                backgroundColor: "x1njphrp",
                height: "x1fgtraw",
                width: "xz84dc7",
                $$css: !0
            }
        };

    function c(e) {
        var t = o("react-compiler-runtime").c(11),
            n = e.onClose,
            a = e.textAlign,
            i = o("PolarisUA").isMobile() ? "default" : "large",
            l;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            justifyContent: "center",
            marginTop: 9,
            children: s.jsx(r("IGDSBox.react"), {
                height: 96,
                shape: "circle",
                width: 96,
                children: s.jsx(r("IGDSGlimmer.react"), {
                    index: 0,
                    xstyle: u.avatarGlimmer
                })
            })
        }), t[0] = l) : l = t[0];
        var c = a === "center" ? "center" : "stretch",
            d, m;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (d = s.jsx(r("IGDSGlimmer.react"), {
            index: 1,
            xstyle: u.titleGlimmer
        }), m = s.jsx(r("IGDSGlimmer.react"), {
            index: 2,
            xstyle: u.bodyGlimmer
        }), t[1] = d, t[2] = m) : (d = t[1], m = t[2]);
        var p;
        t[3] !== c ? (p = s.jsxs(r("IGDSBox.react"), {
            alignItems: "stretch",
            flex: "grow",
            justifyContent: "center",
            children: [l, s.jsxs(r("IGDSBox.react"), {
                alignItems: c,
                marginTop: 7,
                paddingX: 2,
                rowGap: 2,
                children: [d, m]
            })]
        }), t[3] = c, t[4] = p) : p = t[4];
        var _;
        t[5] === Symbol.for("react.memo_cache_sentinel") ? (_ = s.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            marginTop: 12,
            rowGap: 3,
            children: [s.jsx(r("IGDSGlimmer.react"), {
                index: 3,
                xstyle: u.buttonGlimmer
            }), s.jsx(r("IGDSGlimmer.react"), {
                index: 4,
                xstyle: u.linkGlimmer
            })]
        }), t[5] = _) : _ = t[5];
        var f;
        t[6] !== p ? (f = s.jsxs(r("IGDSBox.react"), {
            alignItems: "stretch",
            direction: "column",
            flex: "grow",
            minHeight: i !== "default" ? 480 : void 0,
            paddingX: i !== "default" ? 12 : 6,
            paddingY: i !== "default" ? 12 : 7,
            children: [p, _]
        }), t[6] = p, t[7] = f) : f = t[7];
        var g;
        return t[8] !== n || t[9] !== f ? (g = s.jsx(r("IGDSDialogBackwardsCompatibilityWrapper.react"), {
            children: s.jsx(r("IGDSDialogLegacy.react"), {
                anchorXStyle: u.dialogContainer,
                closeButtonPosition: "hidden",
                disableClosingWithMask: !1,
                fixedWidth: !0,
                onClose: n,
                size: i,
                xStyle: u.dialog,
                children: f
            })
        }), t[8] = n, t[9] = f, t[10] = g) : g = t[10], g
    }
    l.default = c
}), 98)