__d("PolarisNavigationSubpanelHeroInteraction.react", ["CometHeroInteractionWithDiv.react", "PolarisNavigationConstants", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.activeSubpanel,
            a = e.children,
            i = e.interactionID;
        if (i == null) return a;
        switch (n) {
            case o("PolarisNavigationConstants").NavigationSubpanel.Activity: {
                var l;
                return t[0] !== a || t[1] !== i ? (l = s.jsx(r("CometHeroInteractionWithDiv.react"), {
                    interactionDesc: "Notifications subpanel",
                    interactionUUID: i,
                    children: a
                }), t[0] = a, t[1] = i, t[2] = l) : l = t[2], l
            }
            case o("PolarisNavigationConstants").NavigationSubpanel.Search:
                return a
        }
    }
    l.default = u
}), 98)