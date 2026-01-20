__d("useIGDChatTabsReelsPageResize.react", ["IGDChatTabsEnv", "IGDChatTabsJewelStyles", "IGDChatTabsStateContext.react", "PolarisClipsTabHelpers", "PolarisNavigationHelpers", "react", "react-compiler-runtime", "usePolarisIsOnReelsPage"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useEffect,
        d = s.useState;

    function m() {
        var e = o("react-compiler-runtime").c(9),
            t = d(0),
            n = t[0],
            a = t[1],
            i = o("IGDChatTabsStateContext.react").useIGDChatTabsState(),
            l = r("usePolarisIsOnReelsPage")(),
            s = o("PolarisNavigationHelpers").getNavBarDesktopWidth(),
            u;
        e[0] !== l ? (u = function() {
            if (l) {
                var e, t, n = (e = (t = document.documentElement) == null ? void 0 : t.clientWidth) != null ? e : 0,
                    r = o("PolarisClipsTabHelpers").getReelMediaContainerHeight(!1),
                    i = r * .5625;
                a((n - s - i) / 2 - o("PolarisClipsTabHelpers").UFI_WIDTH)
            }
        }, e[0] = l, e[1] = u) : u = e[1];
        var m = u,
            p, _;
        e[2] !== m ? (p = function() {
            return m(), window.addEventListener("resize", m), (function() {
                window.removeEventListener("resize", m)
            })
        }, _ = [m], e[2] = m, e[3] = p, e[4] = _) : (p = e[3], _ = e[4]), c(p, _);
        var f = l && n < o("IGDChatTabsJewelStyles").JEWEL_SIZE_EXPANDED,
            g = l && (i == null ? void 0 : i.activeView) != null && n < o("IGDChatTabsEnv").CHAT_TAB_WIDTH && n > o("IGDChatTabsEnv").CHAT_TAB_WIDTH / 2,
            h = g ? o("IGDChatTabsEnv").CHAT_TAB_WIDTH - n : 0,
            y;
        return e[5] !== h || e[6] !== g || e[7] !== f ? (y = [f, g, h], e[5] = h, e[6] = g, e[7] = f, e[8] = y) : y = e[8], y
    }
    l.default = m
}), 98)