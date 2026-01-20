__d("IGDChatTabsThreadListHeader.react", ["fbt", "IGDChatTabsHeader.react", "IGDChatTabsStateContext.react", "IGDChatTabsStateTypes", "IGDNavigation", "IGDSText.react", "react", "react-compiler-runtime", "useIGDChatTabsBadgeCount.react", "useIGDChatTabsEntrypointUrl.react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useCallback;

    function d() {
        var e = o("react-compiler-runtime").c(10),
            t = o("IGDNavigation").useIGDNavigation(),
            n = o("IGDChatTabsStateContext.react").useIGDChatTabsDispatch(),
            a = r("useIGDChatTabsBadgeCount.react")(),
            i = r("useIGDChatTabsEntrypointUrl.react")(),
            l;
        e[0] !== n ? (l = function() {
            n == null || n({
                type: "close_view",
                view: o("IGDChatTabsStateTypes").IGDChatTabsView.ChatTabsThreadListView
            })
        }, e[0] = n, e[1] = l) : l = e[1];
        var c = l,
            d;
        e[2] === Symbol.for("react.memo_cache_sentinel") ? (d = u.jsx(r("IGDSText.react"), {
            elementType: "h3",
            size: "label",
            weight: "semibold",
            children: s._( /*BTDS*/ "Messages")
        }), e[2] = d) : d = e[2];
        var m = d,
            p;
        e[3] !== i || e[4] !== t ? (p = function() {
            t.goToNullState(null, {
                entryPoint: "igdChatTabsThreadList",
                entryPointUrl: i
            })
        }, e[3] = i, e[4] = t, e[5] = p) : p = e[5];
        var _ = p,
            f;
        return e[6] !== a || e[7] !== c || e[8] !== _ ? (f = u.jsx(r("IGDChatTabsHeader.react"), {
            badgeCount: a,
            "data-testid": void 0,
            headerContent: m,
            headerType: "thread_list",
            onClose: c,
            onExpand: _
        }), e[6] = a, e[7] = c, e[8] = _, e[9] = f) : f = e[9], f
    }
    l.default = d
}), 226)