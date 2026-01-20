__d("PolarisMetaAINavItem.react", ["ABRAXKadabraHomeControllerRouteBuilder", "ConstUriUtils", "IGDSMetaAILogoIcon.react", "PolarisNavigationItem.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.hasPadding,
            a = e.productAttribution,
            i = e.size,
            l;
        if (t[0] === Symbol.for("react.memo_cache_sentinel")) {
            var u;
            l = (u = r("ABRAXKadabraHomeControllerRouteBuilder").buildUri({
                utm_source: "ig_web_nav"
            }).qualifyDomain(o("ConstUriUtils").getUri("https://www.meta.ai/"))) == null || (u = u.stripTrailingSlash()) == null ? void 0 : u.toString(), t[0] = l
        } else l = t[0];
        var c = l,
            d = n === !0,
            m;
        t[1] !== i ? (m = s.jsx(r("IGDSMetaAILogoIcon.react"), {
            alt: "",
            color: "ig-primary-icon",
            size: i
        }), t[1] = i, t[2] = m) : m = t[2];
        var p;
        return t[3] !== a || t[4] !== d || t[5] !== m ? (p = s.jsx(r("PolarisNavigationItem.react"), {
            actionName: "userMenuMetaAIClick",
            disableLabelTransition: !0,
            hasPadding: d,
            href: c,
            icon: m,
            label: "Meta AI",
            productAttribution: a,
            target: "_blank"
        }), t[3] = a, t[4] = d, t[5] = m, t[6] = p) : p = t[6], p
    }
    l.default = u
}), 98)