__d("PolarisUserLink.react", ["cx", "IGDSBox.react", "IGDSVerifiedBadge.react", "InstagramProfileLinkBuilder", "InstagramStringUtils", "PolarisFastLink.react", "PolarisIGCoreText", "PolarisLinkBuilder", "PolarisSponsoredPostContext.react", "PolarisSponsoredStoryContext.react", "joinClasses", "react", "react-compiler-runtime", "usePolarisTrackingDataProfileURLParams"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useContext;

    function d(e) {
        var t = o("react-compiler-runtime").c(24),
            n = e.children,
            a = e.className,
            i = e.color,
            l = e["data-testid"],
            s = e.disableLinking,
            d = e.displayName,
            m = e.isVerified,
            p = e.linkRef,
            _ = e.onClick,
            f = e.onMouseEnter,
            g = e.shouldTruncateUsername,
            h = e.size,
            y = e.targetSurface,
            C = e.username,
            b = e.weight,
            v = i === void 0 ? "ig-primary-text" : i,
            S = s === void 0 ? !1 : s,
            R = h === void 0 ? "body" : h,
            L = y === void 0 ? "polaris" : y,
            E = c(o("PolarisSponsoredPostContext.react").PolarisSponsoredPostContext),
            k = E.canUserSeePersistentCta,
            I = E.socialContextType,
            T = c(o("PolarisSponsoredStoryContext.react").PolarisSponsoredStoryContext).canUserSeePersistentCta,
            D = o("usePolarisTrackingDataProfileURLParams").usePolarisTrackingDataProfileURLParams(k || !!T, T === !0 ? "story" : "feed", I),
            x = L === "barcelona" || S ? "_blank" : void 0,
            $;
        t[0] !== a ? ($ = r("joinClasses")("notranslate", a), t[0] = a, t[1] = $) : $ = t[1];
        var P;
        t[2] !== L || t[3] !== C ? (P = L === "barcelona" ? o("InstagramProfileLinkBuilder").buildThreadsProfileAbsoluteURL(C) : o("PolarisLinkBuilder").buildUserLink(C), t[2] = L, t[3] = C, t[4] = P) : P = t[4];
        var N;
        t[5] !== n || t[6] !== v || t[7] !== d || t[8] !== m || t[9] !== g || t[10] !== R || t[11] !== C || t[12] !== b ? (N = n != null ? n : u.jsx(r("IGDSBox.react"), {
            display: "inlineBlock",
            children: u.jsxs(r("IGDSBox.react"), {
                alignItems: "center",
                direction: "row",
                position: "relative",
                children: [u.jsx(r("PolarisIGCoreText"), {
                    color: v,
                    display: "inline",
                    size: R,
                    weight: b != null ? b : "semibold",
                    zeroMargin: !0,
                    children: g === !0 ? o("InstagramStringUtils").truncate(d != null ? d : C, {
                        maxLength: 20,
                        omission: "..."
                    }) : d != null ? d : C
                }), m === !0 && u.jsx(r("IGDSBox.react"), {
                    display: "inlineBlock",
                    marginStart: 1,
                    position: "relative",
                    children: u.jsx(r("IGDSVerifiedBadge.react"), {
                        size: "small"
                    })
                })]
            })
        }), t[5] = n, t[6] = v, t[7] = d, t[8] = m, t[9] = g, t[10] = R, t[11] = C, t[12] = b, t[13] = N) : N = t[13];
        var M;
        return t[14] !== l || t[15] !== p || t[16] !== _ || t[17] !== f || t[18] !== $ || t[19] !== P || t[20] !== N || t[21] !== x || t[22] !== D ? (M = u.jsx(r("PolarisFastLink.react"), {
            className: $,
            "data-testid": void 0,
            href: P,
            linkRef: p,
            onClick: _,
            onMouseEnter: f,
            params: D,
            target: x,
            children: N
        }), t[14] = l, t[15] = p, t[16] = _, t[17] = f, t[18] = $, t[19] = P, t[20] = N, t[21] = x, t[22] = D, t[23] = M) : M = t[23], M
    }
    l.default = d
}), 98)