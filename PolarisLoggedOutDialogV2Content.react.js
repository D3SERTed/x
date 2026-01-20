__d("PolarisLoggedOutDialogV2Content.react", ["CometRelay", "PolarisLocationSelectors", "PolarisLoggedOutDialogV2ContentBase.react", "PolarisLoggedOutDialogV2Content_query.graphql", "PolarisProfilePostsActions", "PolarisReactRedux.react", "polarisUserSelectors", "react", "react-compiler-runtime", "usePolarisCentralizedUpsellState", "usePolarisPageID", "usePolarisSharerInformation"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s.useEffect;

    function d(t) {
        var a, i = o("react-compiler-runtime").c(22),
            l = t.customData,
            s = t.dialogType,
            d = t.intentSource,
            p = t.query,
            _ = t.showTermsAndPolicyLink,
            f = t.variantShownV2,
            g = _ === void 0 ? !1 : _,
            h = r("usePolarisPageID")(),
            y = o("CometRelay").useFragment(e !== void 0 ? e : e = n("PolarisLoggedOutDialogV2Content_query.graphql"), p),
            C;
        i[0] !== y ? (C = y != null ? y : {}, i[0] = y, i[1] = C) : C = i[1];
        var b = C,
            v = b.fetch__XDTUserDict,
            S = b.xdt_get_relationship_for_shid_logged_out,
            R = b.xdt_location_get_web_info,
            L = o("PolarisReactRedux.react").useSelector(m),
            E = L.currentPostId,
            k = r("usePolarisSharerInformation")(S == null ? void 0 : S.sender, E),
            I = r("usePolarisCentralizedUpsellState")(),
            T = I[0],
            D = T.isProfileOrPostPage,
            x = T.lastViewedOwnerID,
            $;
        i[2] !== D || i[3] !== x || i[4] !== v ? ($ = function(t) {
            var e;
            return D && x != null ? o("polarisUserSelectors").maybeGetUserById(t, x) : v != null ? {
                id: v.pk,
                profilePictureUrl: v.profile_pic_url,
                profilePictureUrlHd: (e = v.profile_pic_url_hd) != null ? e : "",
                username: v.username
            } : null
        }, i[2] = D, i[3] = x, i[4] = v, i[5] = $) : $ = i[5];
        var P = o("PolarisReactRedux.react").useSelector($),
            N = o("PolarisReactRedux.react").useDispatch(),
            M, w;
        i[6] !== N || i[7] !== x ? (M = function() {
            x != null && N(o("PolarisProfilePostsActions").requestProfilePosts(x))
        }, w = [N, x], i[6] = N, i[7] = x, i[8] = M, i[9] = w) : (M = i[8], w = i[9]), c(M, w);
        var A;
        i[10] !== h ? (A = function(t) {
            return h === "locationPage" ? o("PolarisLocationSelectors").getCurrentLocationName(t) : null
        }, i[10] = h, i[11] = A) : A = i[11];
        var F = o("PolarisReactRedux.react").useSelector(A),
            O = F != null ? F : R == null || (a = R.native_location_data) == null || (a = a.location_info) == null ? void 0 : a.name,
            B;
        return i[12] !== P || i[13] !== E || i[14] !== l || i[15] !== s || i[16] !== d || i[17] !== k || i[18] !== g || i[19] !== O || i[20] !== f ? (B = u.jsx(r("PolarisLoggedOutDialogV2ContentBase.react"), {
            currentPageOwner: P,
            currentPostId: E,
            customData: l,
            dialogType: s,
            intentSource: d,
            locationName: O,
            sharerInformation: k,
            showTermsAndPolicyLink: g,
            variantShownV2: f
        }), i[12] = P, i[13] = E, i[14] = l, i[15] = s, i[16] = d, i[17] = k, i[18] = g, i[19] = O, i[20] = f, i[21] = B) : B = i[21], B
    }

    function m(e) {
        return e.upsell
    }
    l.default = d
}), 98)