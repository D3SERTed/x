__d("PolarisDeletedContentIcon.react", ["fbt", "IGDSCommentPanoOutlineIcon.react", "IGDSPhotoPanoOutlineIcon.react", "IGDSStoryPanoOutlineIcon.react", "IGDSVideoChatPanoOutlineIcon.react", "PolarisContentChallengeConstants", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.contentType;
        switch (n) {
            case o("PolarisContentChallengeConstants").DELETED_CONTENT_TYPE.COMMENT: {
                var a;
                return t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = u.jsx(r("IGDSCommentPanoOutlineIcon.react"), {
                    alt: s._( /*BTDS*/ "Comment icon")
                }), t[0] = a) : a = t[0], a
            }
            case o("PolarisContentChallengeConstants").DELETED_CONTENT_TYPE.STORY: {
                var i;
                return t[1] === Symbol.for("react.memo_cache_sentinel") ? (i = u.jsx(r("IGDSStoryPanoOutlineIcon.react"), {
                    alt: s._( /*BTDS*/ "Story icon")
                }), t[1] = i) : i = t[1], i
            }
            case o("PolarisContentChallengeConstants").DELETED_CONTENT_TYPE.LIVE: {
                var l;
                return t[2] === Symbol.for("react.memo_cache_sentinel") ? (l = u.jsx(r("IGDSVideoChatPanoOutlineIcon.react"), {
                    alt: s._( /*BTDS*/ "Video icon")
                }), t[2] = l) : l = t[2], l
            }
            default: {
                var c;
                return t[3] === Symbol.for("react.memo_cache_sentinel") ? (c = u.jsx(r("IGDSPhotoPanoOutlineIcon.react"), {
                    alt: s._( /*BTDS*/ "Post icon")
                }), t[3] = c) : c = t[3], c
            }
        }
    }
    l.default = c
}), 226)