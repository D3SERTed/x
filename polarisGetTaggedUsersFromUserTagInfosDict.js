__d("polarisGetTaggedUsersFromUserTagInfosDict", ["nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n, o, a;
        return {
            user: {
                fullName: (t = (n = e.user) == null ? void 0 : n.full_name) != null ? t : "",
                id: r("nullthrows")(e.user.pk),
                isVerified: (o = (a = e.user) == null ? void 0 : a.is_verified) != null ? o : !1,
                profilePictureUrl: r("nullthrows")(e.user.profile_pic_url),
                username: r("nullthrows")(e.user.username)
            },
            x: e.position ? e.position[0] : 0,
            y: e.position ? e.position[1] : 0
        }
    }

    function s(t) {
        var n, r;
        return (n = (r = t.in) == null ? void 0 : r.map(function(t) {
            return e(t)
        })) != null ? n : []
    }
    l.default = s
}), 98)