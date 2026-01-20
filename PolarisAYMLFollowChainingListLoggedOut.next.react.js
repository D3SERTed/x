__d("PolarisAYMLFollowChainingListLoggedOut.next.react", ["CometRelay", "CometSSRRenderingStateHooks", "InstagramSEOCrawlBot", "PolarisAYMLFollowChainingListLoggedOutQuery.graphql", "PolarisConnectionsLogger", "PolarisFollowChainingList.next.react", "PolarisLinkBuilder", "PolarisPostChainingConstants", "emptyFunction", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react"));

    function c(t) {
        var a = o("react-compiler-runtime").c(10),
            i = t.isSmallScreen,
            l = t.polarisAYMLFollowChainingListLoggedOutQuery,
            s = t.username,
            c = o("CometRelay").usePreloadedQuery(e !== void 0 ? e : e = n("PolarisAYMLFollowChainingListLoggedOutQuery.graphql"), l),
            m = c.xdt_ayml_logged_out,
            p = m.users,
            _ = o("CometSSRRenderingStateHooks").useIsServerRenderingOrHydrating(),
            f;
        _ && (r("InstagramSEOCrawlBot").properly_ssr_related_profiles_on_posts === !0 || r("InstagramSEOCrawlBot").properly_ssr_related_profiles_on_profile === !0) && (f = p == null ? void 0 : p.length);
        var g;
        a[0] !== p ? (g = p.map(d), a[0] = p, a[1] = g) : g = a[1];
        var h = f != null ? f : void 0,
            y;
        a[2] !== s ? (y = s != null ? o("PolarisLinkBuilder").buildUserRelatedProfilesLink(s) : void 0, a[2] = s, a[3] = y) : y = a[3];
        var C;
        return a[4] !== i || a[5] !== g || a[6] !== h || a[7] !== y || a[8] !== p ? (C = u.jsx(r("PolarisFollowChainingList.next.react"), {
            analyticsContext: o("PolarisConnectionsLogger").CONNECTIONS_CONTAINER_MODULES.post,
            chainingSuggestions: g,
            clickPoint: "related_profiles_unit",
            impressionModule: o("PolarisConnectionsLogger").VIEW_MODULES.post_related_profile,
            initialVisibleItemsGuess: h,
            isLoggedOutAYML: !0,
            isSmallScreen: i,
            onSuggestionDismissed: null,
            onUnfollowUser: r("emptyFunction"),
            seeAllHref: y,
            showDescription: !0,
            title: o("PolarisPostChainingConstants").ACCOUNTS_YOU_MAY_LIKE_HEADER,
            users: p
        }), a[4] = i, a[5] = g, a[6] = h, a[7] = y, a[8] = p, a[9] = C) : C = a[9], C
    }

    function d(e) {
        var t;
        return {
            fullName: e.full_name,
            id: e.pk,
            isFollowedByViewer: !1,
            isVerified: e.is_verified,
            profilePictureUrl: e.profile_pic_url,
            username: (t = e.username) != null ? t : ""
        }
    }
    l.default = c
}), 98)