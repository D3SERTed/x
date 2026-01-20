__d("PolarisSearchResultUserItem.react", ["IGDSBox.react", "IGDSIconButton.react", "IGDSListItem.react", "IGDSTextVariants.react", "IGDSVerifiedIcon.react", "IGDSXPanoFilledIcon.react", "PolarisGenericStrings", "PolarisLinkBuilder", "PolarisUA", "PolarisUserAvatarWithStories.react", "polarisAvatarConstants", "react", "react-compiler-runtime", "usePolarisCannesGuardianIcon"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(31),
            n = e.onClick,
            a = e.onDismiss,
            i = e.onStoryClick,
            l = e.paddingX,
            u = e.result,
            c = u.subtitle,
            d = r("usePolarisCannesGuardianIcon")(u.searchSocialContextSnippetType, "ig-secondary-text"),
            m = u.isVerified,
            p = u.liveBroadcastId,
            _ = u.profilePictureUrl,
            f = u.username,
            g;
        t[0] !== p ? (g = p != null && o("PolarisUA").isDesktop(), t[0] = p, t[1] = g) : g = t[1];
        var h = g,
            y;
        t[2] !== d || t[3] !== c ? (y = d != null ? s.jsxs("div", {
            style: {
                alignItems: "center",
                display: "flex"
            },
            children: [s.jsx("span", {
                style: {
                    marginRight: 4
                },
                children: c
            }), d]
        }) : c, t[2] = d, t[3] = c, t[4] = y) : y = t[4];
        var C = y,
            b;
        t[5] !== a ? (b = a && s.jsx(r("IGDSIconButton.react"), {
            onClick: a,
            children: s.jsx(r("IGDSXPanoFilledIcon.react"), {
                alt: o("PolarisGenericStrings").CLOSE_TEXT,
                color: "ig-secondary-text",
                size: 16
            })
        }), t[5] = a, t[6] = b) : b = t[6];
        var v;
        t[7] !== i || t[8] !== _ || t[9] !== h || t[10] !== f ? (v = s.jsx(r("PolarisUserAvatarWithStories.react"), {
            isLink: !1,
            onOpenReel: i,
            profilePictureUrl: _,
            showLiveBadge: h,
            showLiveRing: h,
            size: o("polarisAvatarConstants").SEARCH_AVATAR_SIZE,
            storyEntrypoint: "reel_search_item_header",
            username: f
        }), t[7] = i, t[8] = _, t[9] = h, t[10] = f, t[11] = v) : v = t[11];
        var S;
        t[12] !== f ? (S = o("PolarisLinkBuilder").buildUserLink(f), t[12] = f, t[13] = S) : S = t[13];
        var R;
        t[14] !== S ? (R = {
            url: S
        }, t[14] = S, t[15] = R) : R = t[15];
        var L;
        t[16] !== f ? (L = s.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
            zeroMargin: !0,
            children: f
        }), t[16] = f, t[17] = L) : L = t[17];
        var E;
        t[18] !== m ? (E = m && s.jsx(r("IGDSBox.react"), {
            display: "inlineBlock",
            marginStart: 1,
            children: s.jsx(r("IGDSVerifiedIcon.react"), {
                alt: o("PolarisGenericStrings").VERIFIED_TEXT,
                color: "ig-primary-button",
                size: 12
            })
        }), t[18] = m, t[19] = E) : E = t[19];
        var k;
        t[20] !== L || t[21] !== E ? (k = s.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            direction: "row",
            children: [L, E]
        }), t[20] = L, t[21] = E, t[22] = k) : k = t[22];
        var I;
        return t[23] !== n || t[24] !== l || t[25] !== C || t[26] !== b || t[27] !== v || t[28] !== R || t[29] !== k ? (I = s.jsx(r("IGDSListItem.react"), {
            addOnEnd: b,
            addOnStart: v,
            linkProps: R,
            onPress: n,
            paddingX: l,
            subtitle: C,
            title: k
        }), t[23] = n, t[24] = l, t[25] = C, t[26] = b, t[27] = v, t[28] = R, t[29] = k, t[30] = I) : I = t[30], I
    }
    l.default = u
}), 98)