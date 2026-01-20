__d("PolarisSharerInfo.next.react", ["CometRelay", "PolarisReactRedux.react", "PolarisSharerInfoQuery", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useEffect;

    function u(e) {
        var t, n = o("react-compiler-runtime").c(5),
            r = e.mediaId,
            a = e.polarisSharerInfoQuery,
            i = (t = o("CometRelay").usePreloadedQuery(o("PolarisSharerInfoQuery").SHARER_INFO_QUERY, a).xdt_get_relationship_for_shid_logged_out) == null ? void 0 : t.sender,
            l = o("PolarisReactRedux.react").useDispatch(),
            u, c;
        return n[0] !== l || n[1] !== r || n[2] !== i ? (u = function() {
            i != null && l({
                fullName: i.full_name,
                profilePicUrl: i.profile_pic_url,
                profilePicUrlHd: i.profile_pic_url_hd,
                sharedMediaId: r,
                type: "UPDATE_SHARER_INFORMATION",
                username: i.username
            })
        }, c = [i, l, r], n[0] = l, n[1] = r, n[2] = i, n[3] = u, n[4] = c) : (u = n[3], c = n[4]), s(u, c), null
    }
    l.default = u
}), 98)