__d("useIGDOpenChatTab.react", ["IGDChatTabsStateContext.react", "loadIGDChatTabEntryPoint", "react", "react-compiler-runtime", "useCometRelayEntrypointContextualEnvironmentProvider"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u() {
        var e = o("react-compiler-runtime").c(3),
            t = r("useCometRelayEntrypointContextualEnvironmentProvider")(),
            n = o("IGDChatTabsStateContext.react").useIGDChatTabsDispatch(),
            a;
        return e[0] !== n || e[1] !== t ? (a = function(o, a) {
            var e = r("loadIGDChatTabEntryPoint")(t, o);
            n == null || n({
                chatTabEntrypointRef: e,
                source: a,
                threadKey: o,
                type: "open_tab"
            })
        }, e[0] = n, e[1] = t, e[2] = a) : a = e[2], a
    }
    l.default = u
}), 98)