__d("PolarisIGAdvancedProtectionPage.react", ["CometRelay", "PolarisIGAdvancedProtectionPageIGDS.react", "PolarisIGAdvancedProtectionPageUnifiedDataQuery.graphql", "PolarisIGAdvancedProtectionPageXMDS.react", "getFXClientInterfaceName.entrypoint", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = e !== void 0 ? e : e = n("PolarisIGAdvancedProtectionPageUnifiedDataQuery.graphql");

    function d() {
        var e, t = o("react-compiler-runtime").c(2),
            n = o("CometRelay").useLazyLoadQuery(c, {
                interface: r("getFXClientInterfaceName.entrypoint")()
            }),
            a = ((e = n.fxcal_settings.node.should_show_xmds_flow) != null ? e : !1) === !0;
        if (a) {
            var i;
            return t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = u.jsx(r("PolarisIGAdvancedProtectionPageXMDS.react"), {}), t[0] = i) : i = t[0], i
        }
        var l;
        return t[1] === Symbol.for("react.memo_cache_sentinel") ? (l = u.jsx(r("PolarisIGAdvancedProtectionPageIGDS.react"), {}), t[1] = l) : l = t[1], l
    }
    l.default = d
}), 98)