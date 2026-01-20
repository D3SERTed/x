__d("usePolarisOutdatedBrowserBanner", ["fbt", "PolarisExternalLink.react", "PolarisWebStorage", "cometOutdatedBrowserUtils", "react", "react-compiler-runtime", "useIGDSToaster"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useEffect,
        d = r("PolarisWebStorage").getSessionStorage();

    function m() {
        var e = o("react-compiler-runtime").c(3),
            t = r("useIGDSToaster")(),
            n, a;
        e[0] !== t ? (n = function() {
            if (d != null) {
                var e = d.getItem("outdated_browser_shown");
                e !== "true" && o("cometOutdatedBrowserUtils").isBrowserSoftUnsupported() && (d.setItem("outdated_browser_shown", "true"), t.add({
                    message: s._( /*BTDS*/ "Your browser is no longer supported"),
                    messageSecondary: s._( /*BTDS*/ "Please update to a newer version for the best experience. {Learn More}", [s._param("Learn More", u.jsx(r("PolarisExternalLink.react"), {
                        href: "https://help.instagram.com/1009785806132609",
                        children: s._( /*BTDS*/ "Learn more")
                    }))]),
                    target: "bottom-left"
                }, {
                    duration: 3e4
                }))
            }
        }, a = [t], e[0] = t, e[1] = n, e[2] = a) : (n = e[1], a = e[2]), c(n, a)
    }
    l.default = m
}), 226)