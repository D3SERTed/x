__d("IGDChatTabsRoot.react", ["CometPlaceholder.react", "IGDChatTabsJewelPlaceholder.react", "IGDEntryPoints", "IGDEntrypointProvider.react", "JSResourceForInteraction", "WebUXLoggingEntryPointContextProvider", "lazyLoadComponent", "react", "react-compiler-runtime", "useIGDMailboxIsSynced", "useShouldHideChatTabs.react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = r("lazyLoadComponent")(r("JSResourceForInteraction")("IGDChatTabsRootContent.react").__setRef("IGDChatTabsRoot.react"));

    function c() {
        var e = o("react-compiler-runtime").c(3),
            t = r("useIGDMailboxIsSynced")(),
            n = r("useShouldHideChatTabs.react")();
        if (n) return null;
        if (t) {
            var a;
            e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = s.jsx(r("IGDChatTabsJewelPlaceholder.react"), {}), e[0] = a) : a = e[0];
            var l;
            return e[1] === Symbol.for("react.memo_cache_sentinel") ? (l = s.jsx(r("CometPlaceholder.react"), {
                fallback: a,
                name: i.id,
                children: s.jsx(o("WebUXLoggingEntryPointContextProvider").WebUXLoggingEntryPointContextProvider, {
                    value: o("IGDEntryPoints").IGDEntryPoints.CHAT_TABS,
                    children: s.jsx(o("IGDEntrypointProvider.react").IGDEntrypointProvider, {
                        entrypoint: o("IGDEntryPoints").IGDEntryPoints.CHAT_TABS,
                        children: s.jsx(u, {})
                    })
                })
            }), e[1] = l) : l = e[1], l
        }
        var c;
        return e[2] === Symbol.for("react.memo_cache_sentinel") ? (c = s.jsx(r("IGDChatTabsJewelPlaceholder.react"), {}), e[2] = c) : c = e[2], c
    }
    l.default = c
}), 98)