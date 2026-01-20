__d("IGDChatTabsJewelPlaceholder.react", ["fbt", "CometPressable.react", "IGDChatTabPlaceholder.react", "IGDChatTabsJewelStyles", "IGDChatTabsStateContext.react", "IGDChatTabsStateTypes", "IGDChatTabsThemeProvider.react", "IGDChatTabsThreadListContainerPlaceholder.react", "IGDSBox.react", "IGDSText.react", "cr:19742", "qex", "react", "react-compiler-runtime", "useIGDChatTabsReelsPageResize.react", "usePolarisIsSmallScreen", "useShouldHideChatTabs.react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useCallback,
        d = {
            directIcon: {
                marginTop: "xvijh9v",
                $$css: !0
            },
            jewelForMobileNav: {
                width: "x15yg21f",
                $$css: !0
            }
        },
        m = s._( /*BTDS*/ "Messages");

    function p() {
        var e = o("react-compiler-runtime").c(22),
            t = o("IGDChatTabsStateContext.react").useIGDChatTabsDispatch(),
            a = r("usePolarisIsSmallScreen")(),
            i = r("useShouldHideChatTabs.react")(),
            l = r("useIGDChatTabsReelsPageResize.react")(),
            c = l[0],
            p = a || c,
            _;
        e[0] !== t ? (_ = function() {
            t == null || t({
                type: "open_view",
                view: o("IGDChatTabsStateTypes").IGDChatTabsView.ChatTabsThreadListView
            })
        }, e[0] = t, e[1] = _) : _ = e[1];
        var f = _;
        if (i) return null;
        var g;
        e[2] === Symbol.for("react.memo_cache_sentinel") ? (g = r("qex")._("3938"), e[2] = g) : g = e[2];
        var h = g,
            y;
        if (e[3] === Symbol.for("react.memo_cache_sentinel")) {
            var C = h === !0 ? m : s._( /*BTDS*/ "Direct messages");
            y = u.jsx(n("cr:19742"), {
                alt: C,
                color: "ig-primary-icon"
            }), e[3] = y
        } else y = e[3];
        var b = y,
            v;
        e[4] === Symbol.for("react.memo_cache_sentinel") ? (v = u.jsx(r("IGDSBox.react"), {
            display: "flex",
            position: "relative",
            xstyle: h === !0 && d.directIcon,
            children: b
        }), e[4] = v) : v = e[4];
        var S = v,
            R = a ? "column" : "row",
            L;
        e[5] === Symbol.for("react.memo_cache_sentinel") ? (L = u.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            direction: "row",
            children: [u.jsx(r("IGDSBox.react"), {
                marginEnd: 2,
                xstyle: h === !0 && d.directIcon,
                children: b
            }), u.jsx(r("IGDSText.react"), {
                size: "label",
                weight: "semibold",
                children: m
            })]
        }), e[5] = L) : L = e[5];
        var E;
        e[6] !== R ? (E = u.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            direction: R,
            display: "flex",
            justifyContent: "between",
            position: "relative",
            width: "100%",
            children: L
        }), e[6] = R, e[7] = E) : E = e[7];
        var k = E,
            I = a && o("IGDChatTabsJewelStyles").IGDChatTabsJewelStyles.rootForMobileNav,
            T;
        e[8] !== I ? (T = [o("IGDChatTabsJewelStyles").IGDChatTabsJewelStyles.root, I], e[8] = I, e[9] = T) : T = e[9];
        var D;
        e[10] !== f ? (D = function() {
            return f()
        }, e[10] = f, e[11] = D) : D = e[11];
        var x = p && d.jewelForMobileNav,
            $;
        e[12] !== x ? ($ = [o("IGDChatTabsJewelStyles").IGDChatTabsJewelStyles.button, o("IGDChatTabsJewelStyles").IGDChatTabsJewelStyles.buttonExpanded, x], e[12] = x, e[13] = $) : $ = e[13];
        var P = p ? S : k,
            N;
        e[14] !== $ || e[15] !== P || e[16] !== D ? (N = u.jsx(r("CometPressable.react"), {
            onPress: D,
            role: "button",
            testid: void 0,
            xstyle: $,
            children: P
        }), e[14] = $, e[15] = P, e[16] = D, e[17] = N) : N = e[17];
        var M;
        e[18] === Symbol.for("react.memo_cache_sentinel") ? (M = u.jsxs(r("IGDChatTabsThemeProvider.react"), {
            children: [u.jsx(r("IGDChatTabsThreadListContainerPlaceholder.react"), {}), u.jsx(r("IGDChatTabPlaceholder.react"), {})]
        }), e[18] = M) : M = e[18];
        var w;
        return e[19] !== N || e[20] !== T ? (w = u.jsxs(r("IGDSBox.react"), {
            xstyle: T,
            children: [N, M]
        }), e[19] = N, e[20] = T, e[21] = w) : w = e[21], w
    }
    l.default = p
}), 226)