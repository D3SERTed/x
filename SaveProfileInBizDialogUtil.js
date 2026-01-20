__d("SaveProfileInBizDialogUtil", ["URI", "XMDSProfilePhotoFBIcon.react", "XMDSProfilePhotoIGIcon.react", "err", "isBusinessURI", "isInstagramURI", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = e || (e = r("react"));

    function c(e) {
        if (e == null) throw r("err")("Account type is required");
        switch (e) {
            case "FACEBOOK":
                return u.jsx(r("XMDSProfilePhotoFBIcon.react"), {});
            case "INSTAGRAM":
                return u.jsx(r("XMDSProfilePhotoIGIcon.react"), {});
            default:
                throw r("err")("Unsupported account type: " + e)
        }
    }
    c.displayName = c.name + " [from " + i.id + "]";

    function d(e) {
        var t = new(s || (s = r("URI")))(e),
            n = t.getQueryData().redirect_uri,
            o = (e != null ? e : "").includes("biz_unified_f3_ig_oidc_pc_login_button");
        return r("isInstagramURI")(t) && r("isBusinessURI")(new(s || (s = r("URI")))(n)) && o
    }
    l.getBadge = c, l.checkNextURIBizRelated = d
}), 98)