__d("useGetMostRecentActiveChatTab.react", ["IGDChatTabsStateContext.react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = o("react-compiler-runtime").c(2),
            t = o("IGDChatTabsStateContext.react").useIGDChatTabsState();
        if ((t == null ? void 0 : t.openedTabs) == null || (t == null ? void 0 : t.openedTabs.size) === 0) return null;
        var n;
        if (e[0] !== t.openedTabs) {
            var r = Array.from(t.openedTabs.values());
            n = r.reduce(s), e[0] = t.openedTabs, e[1] = n
        } else n = e[1];
        var a = n;
        return a
    }

    function s(e, t) {
        return e.lastTabActivityTimestamp < t.lastTabActivityTimestamp ? t : e
    }
    l.default = e
}), 98)