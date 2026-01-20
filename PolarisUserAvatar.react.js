__d("PolarisUserAvatar.react", ["fbt", "InstagramSEOCrawlBot", "PolarisFastLink.react", "PolarisLinkBuilder", "PolarisLookasideUtils", "PolarisSponsoredPostContext.react", "PolarisSponsoredStoryContext.react", "isStringNullOrEmpty", "nullthrows", "polarisGetCrossOriginAttribute", "react", "react-compiler-runtime", "stylex", "usePolarisIsSmallScreen", "usePolarisTrackingDataProfileURLParams"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = u || (u = o("react")),
        d = u,
        m = d.useContext,
        p = d.useState,
        _ = {
            base: {
                backgroundColor: "xnz67gz",
                borderStartStartRadius: "x1c9tyrk",
                borderStartEndRadius: "xeusxvb",
                borderEndEndRadius: "x1pahc9y",
                borderEndStartRadius: "x1ertn4p",
                boxSizing: "x9f619",
                display: "x1lliihq",
                flexShrink: "x2lah0s",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                position: "x1n2onr6",
                "::after_borderTopColor": "xzfakq",
                "::after_borderInlineEndColor": "xhihtb0",
                "::after_borderBottomColor": "x1j8hi7x",
                "::after_borderInlineStartColor": "x172hklt",
                "::after_borderStartStartRadius": "xrw4ojt",
                "::after_borderStartEndRadius": "xg6frx5",
                "::after_borderEndEndRadius": "xw872ko",
                "::after_borderEndStartRadius": "xhgbb2x",
                "::after_borderTopStyle": "xynf4tj",
                "::after_borderInlineEndStyle": "xdjs2zz",
                "::after_borderBottomStyle": "x1r9ni5o",
                "::after_borderInlineStartStyle": "xvsnedh",
                "::after_borderTopWidth": "xoiy6we",
                "::after_borderInlineEndWidth": "x16ouz9t",
                "::after_borderBottomWidth": "x1qj619r",
                "::after_borderInlineStartWidth": "xsrjr5h",
                "::after_bottom": "x1xrz1ek",
                "::after_content": "x1s928wv",
                "::after_insetInlineEnd": "x1unh1gc",
                "::after_insetInlineStart": "x1iygr5g",
                "::after_pointerEvents": "x2q1x1w",
                "::after_position": "x1j6awrg",
                "::after_top": "x1m1drc7",
                $$css: !0
            },
            clickable: {
                cursor: "x1ypdohk",
                $$css: !0
            },
            nonTextLink: {
                ":active_opacity": "x4gyw5p",
                $$css: !0
            }
        };

    function f(t) {
        var n = o("react-compiler-runtime").c(36),
            a = t.ref,
            i = t.canTabFocus,
            l = t.className,
            u = t.customHrefForLink,
            d = t.fetchPriority,
            f = t.isLink,
            g = t.linkRef,
            h = t.onClick,
            y = t.preventLocalNavigationForLink,
            C = t.profilePictureUrl,
            b = t.profileUrl,
            v = t.size,
            S = t.target,
            R = t.username,
            L = t.xstyle,
            E = i === void 0 ? !0 : i,
            k = f === void 0 ? !0 : f,
            I = v === void 0 ? 30 : v,
            T = k || !!h,
            D = (e || (e = r("stylex")))(_.base, T && _.clickable, k && _.nonTextLink, L) + (l != null ? " " + l : ""),
            x;
        n[0] !== I ? (x = {
            height: I,
            width: I
        }, n[0] = I, n[1] = x) : x = n[1];
        var $ = x,
            P;
        n[2] !== R ? (P = R != null ? s._( /*BTDS*/ "{username}'s profile picture", [s._param("username", R)]) : "", n[2] = R, n[3] = P) : P = n[3];
        var N = P,
            M = p(""),
            w = M[0],
            A = M[1],
            F = R != null && R === r("InstagramSEOCrawlBot").username_to_set_lookaside_url_for_profile_picture,
            O;
        n[4] !== C || n[5] !== F || n[6] !== R ? (O = R != null && F ? o("PolarisLookasideUtils").getProfilePictureURL(R) : C, n[4] = C, n[5] = F, n[6] = R, n[7] = O) : O = n[7];
        var B = O,
            W = r("usePolarisIsSmallScreen")(),
            q;
        n[8] !== d || n[9] !== N || n[10] !== w || n[11] !== W || n[12] !== B ? (q = B != null && B !== w ? c.jsx("img", {
            alt: N,
            className: "xpdipgo x972fbf x10w94by x1qhh985 x14e42zd xk390pu x5yr21d xdj266r x14z9mp xat24cr x1lziwak xl1xv1r xexx8yu xyri2b x18d9i69 x1c1uobl x11njtxf xh8yej3",
            crossOrigin: r("polarisGetCrossOriginAttribute")(),
            "data-testid": void 0,
            draggable: "false",
            fetchPriority: d,
            onContextMenu: function(t) {
                return W ? t.preventDefault() : null
            },
            onError: function() {
                return A(B)
            },
            src: B
        }) : null, n[8] = d, n[9] = N, n[10] = w, n[11] = W, n[12] = B, n[13] = q) : q = n[13];
        var U = q,
            V = m(o("PolarisSponsoredStoryContext.react").PolarisSponsoredStoryContext).canUserSeePersistentCta,
            H = m(o("PolarisSponsoredPostContext.react").PolarisSponsoredPostContext),
            G = H.canUserSeePersistentCta,
            z = H.socialContextType,
            j = o("usePolarisTrackingDataProfileURLParams").usePolarisTrackingDataProfileURLParams(G || !!V, V === !0 ? "story" : "feed", z);
        if (k) {
            var K;
            n[14] !== u || n[15] !== b || n[16] !== R ? (K = u != null ? u : r("isStringNullOrEmpty")(b) ? o("PolarisLinkBuilder").buildUserLink(r("nullthrows")(R)) : b, n[14] = u, n[15] = b, n[16] = R, n[17] = K) : K = n[17];
            var Q = a != null ? a : g,
                X = y === !0,
                Y;
            return n[18] !== E || n[19] !== D || n[20] !== U || n[21] !== h || n[22] !== $ || n[23] !== X || n[24] !== K || n[25] !== Q || n[26] !== S || n[27] !== j ? (Y = c.jsx(r("PolarisFastLink.react"), {
                canTabFocus: E,
                className: D,
                "data-testid": void 0,
                display: "block",
                href: K,
                linkRef: Q,
                onClick: h,
                params: j,
                preventLocalNavigation: X,
                style_DEPRECATED: $,
                target: S,
                children: U
            }), n[18] = E, n[19] = D, n[20] = U, n[21] = h, n[22] = $, n[23] = X, n[24] = K, n[25] = Q, n[26] = S, n[27] = j, n[28] = Y) : Y = n[28], Y
        }
        var J = h ? 0 : -1,
            Z;
        return n[29] !== D || n[30] !== U || n[31] !== h || n[32] !== a || n[33] !== $ || n[34] !== J ? (Z = c.jsx("span", {
            className: D,
            "data-testid": void 0,
            onClick: h,
            ref: a,
            role: "link",
            style: $,
            tabIndex: J,
            children: U
        }), n[29] = D, n[30] = U, n[31] = h, n[32] = a, n[33] = $, n[34] = J, n[35] = Z) : Z = n[35], Z
    }
    l.default = f
}), 226)