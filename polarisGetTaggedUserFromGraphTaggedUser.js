__d("polarisGetTaggedUserFromGraphTaggedUser", ["nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t;
        return {
            user: {
                fullName: (t = r("nullthrows"))(e.user.full_name),
                id: t(e.user.id),
                isVerified: t(e.user.is_verified),
                profilePictureUrl: t(e.user.profile_pic_url),
                username: t(e.user.username)
            },
            x: e.x,
            y: e.y
        }
    }
    l.default = e
}), 98)