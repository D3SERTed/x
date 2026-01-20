__d("polarisGetCommentFromGraphComment", ["nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t;
        return {
            deleted: !1,
            didReportAsSpam: !!e.did_report_as_spam,
            id: e.id,
            isAuthorVerified: !!r("nullthrows")(e.owner).is_verified,
            isRestrictedPending: !!e.is_restricted_pending,
            likeCount: ((t = e.edge_liked_by) == null ? void 0 : t.count) || 0,
            likedByViewer: r("nullthrows")(e.viewer_has_liked),
            postedAt: r("nullthrows")(e.created_at),
            text: r("nullthrows")(e.text),
            userId: r("nullthrows")(r("nullthrows")(e.owner).id)
        }
    }
    l.default = e
}), 98)