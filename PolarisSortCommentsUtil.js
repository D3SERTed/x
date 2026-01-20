__d("PolarisSortCommentsUtil", ["fbt", "$InternalEnum", "CometRelay", "FBLogger", "igMapTypenameToRelayID"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 5,
        u = s._( /*BTDS*/ "For you"),
        c = s._( /*BTDS*/ "Most recent"),
        d = s._( /*BTDS*/ "Meta Verified"),
        m = s._( /*BTDS*/ "No Meta Verified comments yet."),
        p = n("$InternalEnum")({
            TOP: "popular",
            RECENT: "recent",
            META_VERIFIED: "meta_verified"
        }),
        _ = [p.TOP, p.RECENT, p.META_VERIFIED];

    function f(e) {
        switch (e) {
            case p.TOP:
                return u;
            case p.RECENT:
                return c;
            case p.META_VERIFIED:
                return d
        }
    }
    var g = function(n, r) {
            return r != null ? n === p.TOP ? r > e : !0 : !1
        },
        h = function(t, n, a, i, l, s) {
            var e = o("CometRelay").ConnectionHandler.getConnection(t, "PolarisPostComments__xdt_api__v1__media__media_id__comments__connection", {
                    data: {},
                    media_id: a,
                    sort_order: s
                }),
                u = l != null ? n : e;
            if (u != null) {
                var c = r("igMapTypenameToRelayID")("XDTCommentDict", null, i);
                o("CometRelay").ConnectionHandler.deleteNode(u, c)
            } else r("FBLogger")("ig_web").warn("Cannot find connection record to delete comment")
        };
    l.NO_META_VERIFIED_COMMENTS = m, l.CommentsOptionValues = p, l.commentsOptions = _, l.getCommentsOptionString = f, l.showCommentsSortOptions = g, l.removeCommentFromConnection = h
}), 226)