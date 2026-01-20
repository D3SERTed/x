__d("IGDChatTabsThreadListContainerPlaceholder.react", ["IGDChatTabSingleTabContainer.react", "IGDChatTabsStateContext.react", "IGDChatTabsStateTypes", "IGDChatTabsThreadListHeader.react", "IGDSBox.react", "IGDSListItemPlaceholder.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            threadListContainer: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                flexGrow: "x1iyjqo2",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                position: "x1n2onr6",
                $$css: !0
            }
        };

    function c() {
        var e = o("react-compiler-runtime").c(2),
            t = o("IGDChatTabsStateContext.react").useCurrentChatTabsView(),
            n;
        return e[0] !== t ? (n = t === o("IGDChatTabsStateTypes").IGDChatTabsView.ChatTabsThreadListView ? s.jsxs(r("IGDChatTabSingleTabContainer.react"), {
            "data-testid": void 0,
            children: [s.jsx(r("IGDChatTabsThreadListHeader.react"), {}), s.jsxs(r("IGDSBox.react"), {
                xstyle: u.threadListContainer,
                children: [s.jsx(r("IGDSListItemPlaceholder.react"), {
                    fullWidth: !0,
                    index: 0,
                    size: "large"
                }), s.jsx(r("IGDSListItemPlaceholder.react"), {
                    fullWidth: !0,
                    index: 0,
                    size: "large"
                }), s.jsx(r("IGDSListItemPlaceholder.react"), {
                    fullWidth: !0,
                    index: 0,
                    size: "large"
                }), s.jsx(r("IGDSListItemPlaceholder.react"), {
                    fullWidth: !0,
                    index: 0,
                    size: "large"
                }), s.jsx(r("IGDSListItemPlaceholder.react"), {
                    fullWidth: !0,
                    index: 0,
                    size: "large"
                }), s.jsx(r("IGDSListItemPlaceholder.react"), {
                    fullWidth: !0,
                    index: 0,
                    size: "large"
                })]
            })]
        }) : null, e[0] = t, e[1] = n) : n = e[1], n
    }
    l.default = c
}), 98)