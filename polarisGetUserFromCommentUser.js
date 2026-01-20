__d("polarisGetUserFromCommentUser", ["nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return {
            fullName: e.full_name,
            id: r("nullthrows")(e.pk).toString(),
            isPrivate: e.is_private,
            isVerified: e.is_verified,
            profilePictureUrl: e.profile_pic_url,
            username: e.username
        }
    }
    l.default = e
}), 98)