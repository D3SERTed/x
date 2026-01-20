__d("useIGDChatTabsBadgeCount.react", ["react", "useIGDChatTabsGetUnreadThreads.react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useMemo;

    function u() {
        var e = r("useIGDChatTabsGetUnreadThreads.react")(),
            t = e.length,
            n = t < 9 ? String(t) : "9+";
        return t > 0 ? n : void 0
    }
    l.default = u
}), 98)