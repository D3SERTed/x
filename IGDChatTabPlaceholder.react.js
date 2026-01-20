__d("IGDChatTabPlaceholder.react", ["IGDChatTabSingleTabContainer.react", "IGDChatTabsHeader.react", "IGDChatTabsStateContext.react", "IGDChatTabsStateTypes", "IGDSBox.react", "IGDSConstants", "IGDSGlimmer.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useCallback,
        c = {
            composerGlimmer: {
                borderStartStartRadius: "x1ua1ujl",
                borderStartEndRadius: "xksyday",
                borderEndEndRadius: "xshg46c",
                borderEndStartRadius: "xlej2ay",
                $$css: !0
            },
            glimmer: {
                height: "x5yr21d",
                width: "xh8yej3",
                $$css: !0
            },
            messageGlimmer: {
                borderStartStartRadius: "xaymx6s",
                borderStartEndRadius: "x1lu5o8o",
                borderEndEndRadius: "x1ou5ly4",
                borderEndStartRadius: "xofb2d2",
                $$css: !0
            },
            threadContainer: {
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                $$css: !0
            }
        };

    function d(e) {
        var t = o("react-compiler-runtime").c(9),
            n = e.halfWidth,
            a = e.incoming,
            i = a === !0 ? "row" : "rowReverse",
            l;
        t[0] !== a ? (l = a === !0 && s.jsx(r("IGDSBox.react"), {
            height: r("IGDSConstants").AVATAR_SIZES.small,
            marginEnd: a === !0 ? 2 : 0,
            overflow: "hidden",
            shape: "circle",
            width: r("IGDSConstants").AVATAR_SIZES.small,
            children: s.jsx(r("IGDSGlimmer.react"), {
                index: 0,
                xstyle: c.glimmer
            })
        }), t[0] = a, t[1] = l) : l = t[1];
        var u = n === !0 ? 94 : 188,
            d;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (d = s.jsx(r("IGDSGlimmer.react"), {
            index: 1,
            xstyle: [c.glimmer, c.messageGlimmer]
        }), t[2] = d) : d = t[2];
        var m;
        t[3] !== u ? (m = s.jsx(r("IGDSBox.react"), {
            height: 45,
            overflow: "hidden",
            width: u,
            children: d
        }), t[3] = u, t[4] = m) : m = t[4];
        var p;
        return t[5] !== i || t[6] !== l || t[7] !== m ? (p = s.jsxs(r("IGDSBox.react"), {
            alignItems: "end",
            direction: i,
            marginTop: 2,
            children: [l, m]
        }), t[5] = i, t[6] = l, t[7] = m, t[8] = p) : p = t[8], p
    }

    function m(e) {
        var t, n = o("react-compiler-runtime").c(16),
            a = e.threadKey,
            i = (t = o("IGDChatTabsStateContext.react").useIGDChatTabsState()) == null ? void 0 : t.activeView,
            l = o("IGDChatTabsStateContext.react").useIGDChatTabsDispatch(),
            u;
        n[0] !== l || n[1] !== a ? (u = function() {
            a == null ? l == null || l({
                type: "reset_state"
            }) : l == null || l({
                threadKey: a,
                type: "close_tab"
            })
        }, n[0] = l, n[1] = a, n[2] = u) : u = n[2];
        var m = u;
        if (i !== o("IGDChatTabsStateTypes").IGDChatTabsView.ChatTabsThreadView) return null;
        var p;
        n[3] === Symbol.for("react.memo_cache_sentinel") ? (p = s.jsx(r("IGDSBox.react"), {
            height: r("IGDSConstants").AVATAR_SIZES.small,
            marginEnd: 3,
            overflow: "hidden",
            shape: "circle",
            width: r("IGDSConstants").AVATAR_SIZES.small,
            children: s.jsx(r("IGDSGlimmer.react"), {
                index: 0,
                xstyle: c.glimmer
            })
        }), n[3] = p) : p = n[3];
        var _;
        n[4] === Symbol.for("react.memo_cache_sentinel") ? (_ = s.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            direction: "row",
            children: [p, s.jsx(r("IGDSBox.react"), {
                height: 12,
                overflow: "hidden",
                width: 188,
                children: s.jsx(r("IGDSGlimmer.react"), {
                    index: 1,
                    xstyle: c.glimmer
                })
            })]
        }), n[4] = _) : _ = n[4];
        var f;
        n[5] !== m ? (f = s.jsx(r("IGDChatTabsHeader.react"), {
            headerContent: _,
            headerType: "thread_view",
            onClose: m
        }), n[5] = m, n[6] = f) : f = n[6];
        var g, h, y, C, b, v;
        n[7] === Symbol.for("react.memo_cache_sentinel") ? (h = s.jsx(d, {
            incoming: !0
        }), y = s.jsx(d, {
            halfWidth: !0,
            incoming: !1
        }), C = s.jsx(d, {
            halfWidth: !0,
            incoming: !0
        }), b = s.jsx(d, {
            incoming: !0
        }), v = s.jsx(d, {
            incoming: !1
        }), g = s.jsx(d, {
            incoming: !0
        }), n[7] = g, n[8] = h, n[9] = y, n[10] = C, n[11] = b, n[12] = v) : (g = n[7], h = n[8], y = n[9], C = n[10], b = n[11], v = n[12]);
        var S;
        n[13] === Symbol.for("react.memo_cache_sentinel") ? (S = s.jsxs(r("IGDSBox.react"), {
            direction: "column",
            flex: "grow",
            justifyContent: "end",
            padding: 4,
            xstyle: c.threadContainer,
            children: [h, y, C, b, v, g, s.jsx(r("IGDSBox.react"), {
                height: 44,
                marginTop: 4,
                width: "100%",
                children: s.jsx(r("IGDSGlimmer.react"), {
                    index: 2,
                    xstyle: [c.glimmer, c.composerGlimmer]
                })
            })]
        }), n[13] = S) : S = n[13];
        var R;
        return n[14] !== f ? (R = s.jsxs(r("IGDChatTabSingleTabContainer.react"), {
            children: [f, S]
        }), n[14] = f, n[15] = R) : R = n[15], R
    }
    l.default = m
}), 98)