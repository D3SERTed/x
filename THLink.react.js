__d("THLink.react", ["BaseLink.react", "normalizeCometRouterUrl", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.ref,
            n = e["aria-current"],
            o = e["aria-label"],
            a = e.children,
            i = e.disableLinkShimForFollowLinkButton_DO_NOT_USE_OR_SEE_YOU_AT_THE_PRIVACY_SEV,
            l = e.display,
            u = e.focusable,
            c = e.href,
            d = e.onClick,
            m = e.onHoverEnd,
            p = e.onHoverStart,
            _ = e.onPressStart,
            f = e.passthroughProps,
            g = e.prefetchQueriesOnHover,
            h = e.preventLocalNavigation,
            y = e.replace,
            C = e.target,
            b = e.testid,
            v = e.xstyle,
            S = c != null ? r("normalizeCometRouterUrl")(c) : null;
        return s.jsx(r("BaseLink.react"), {
            "aria-current": n,
            "aria-label": o,
            disableLinkShimForFollowLinkButton_DO_NOT_USE_OR_SEE_YOU_AT_THE_PRIVACY_SEV: i,
            display: l,
            focusable: u,
            href: S,
            onClick: d,
            onHoverEnd: m,
            onHoverStart: p,
            onPressStart: _,
            passthroughProps: f,
            prefetchQueriesOnHover: g,
            preventLocalNavigation: h,
            ref: t,
            replace: y,
            target: C,
            testid: void 0,
            xstyle: v,
            children: a
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)