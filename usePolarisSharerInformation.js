__d("usePolarisSharerInformation", ["CometRelay", "PolarisReactRedux.react", "react-compiler-runtime", "usePolarisSharerInformation_sender.graphql"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t, r) {
        var a, i = o("react-compiler-runtime").c(7),
            l = o("CometRelay").useFragment(e !== void 0 ? e : e = n("usePolarisSharerInformation_sender.graphql"), t),
            s = o("PolarisReactRedux.react").useSelector(u),
            c = s.sharerInformation,
            d;
        i[0] !== (l == null ? void 0 : l.full_name) || i[1] !== (l == null ? void 0 : l.profile_pic_url) || i[2] !== (l == null ? void 0 : l.profile_pic_url_hd) || i[3] !== (l == null ? void 0 : l.username) || i[4] !== t || i[5] !== r ? (d = t !== null ? {
            fullName: l == null ? void 0 : l.full_name,
            profilePicUrl: l == null ? void 0 : l.profile_pic_url,
            profilePicUrlHd: l == null ? void 0 : l.profile_pic_url_hd,
            sharedMediaId: r,
            username: l == null ? void 0 : l.username
        } : null, i[0] = l == null ? void 0 : l.full_name, i[1] = l == null ? void 0 : l.profile_pic_url, i[2] = l == null ? void 0 : l.profile_pic_url_hd, i[3] = l == null ? void 0 : l.username, i[4] = t, i[5] = r, i[6] = d) : d = i[6];
        var m = d;
        return (a = c != null ? c : m) != null ? a : void 0
    }

    function u(e) {
        return e.upsell
    }
    l.default = s
}), 98)