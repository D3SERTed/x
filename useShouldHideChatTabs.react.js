__d("useShouldHideChatTabs.react", ["InstagramUserAgent", "react-compiler-runtime", "useGetPageIDFromCometRouterState.react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set(["DirectInboxPage", "DirectGroupLink", "DirectRequestPage", "StoriesPage", "ShareIntentPage", "DO_NOT_USE"]);

    function s() {
        var t = o("react-compiler-runtime").c(2),
            n = r("useGetPageIDFromCometRouterState.react")();
        if (n == null) return !1;
        if (r("InstagramUserAgent").is_igvr) return !0;
        var a;
        return t[0] !== n ? (a = e.has(n), t[0] = n, t[1] = a) : a = t[1], a
    }
    l.default = s
}), 98)