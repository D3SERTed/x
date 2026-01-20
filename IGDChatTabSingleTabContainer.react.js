__d("IGDChatTabSingleTabContainer.react", ["FocusRegion.react", "IGDChatTabSingleContainerStyles", "IGDChatTabsEnv", "IGDSBox.react", "focusScopeQueries", "react", "react-compiler-runtime", "usePolarisIsSmallScreen"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(8),
            n = e.children,
            a = e["data-testid"],
            i = r("usePolarisIsSmallScreen")(),
            l = i && o("IGDChatTabSingleContainerStyles").IGDChatTabSingleContainerStyles.rootForMobileNav,
            u;
        t[0] !== l ? (u = [o("IGDChatTabSingleContainerStyles").IGDChatTabSingleContainerStyles.root, l], t[0] = l, t[1] = u) : u = t[1];
        var c;
        t[2] !== n ? (c = s.jsx(o("FocusRegion.react").FocusRegion, {
            autoFocusQuery: o("focusScopeQueries").tabbableScopeQuery,
            autoRestoreFocus: !0,
            children: n
        }), t[2] = n, t[3] = c) : c = t[3];
        var d;
        return t[4] !== a || t[5] !== u || t[6] !== c ? (d = s.jsx(r("IGDSBox.react"), {
            "data-testid": void 0,
            height: o("IGDChatTabsEnv").CHAT_TAB_HEIGHT,
            width: o("IGDChatTabsEnv").CHAT_TAB_WIDTH,
            xstyle: u,
            children: c
        }), t[4] = a, t[5] = u, t[6] = c, t[7] = d) : d = t[7], d
    }
    l.default = u
}), 98)