__d("polarisGetCommentFromCommentDict", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        var t, n, r, o, a, i, l, s, u, c, d, m = e.user_id != null ? e.user_id.toString() : String(e.user);
        return {
            childCommentCount: (t = e.child_comment_count) != null ? t : 0,
            deleted: !1,
            didReportAsSpam: (n = e.did_report_as_spam) != null ? n : !1,
            giphyMediaInfo: e.giphy_media_info,
            hasTranslation: e.has_translation === !0,
            id: (r = (o = e.pk) == null ? void 0 : o.toString()) != null ? r : "",
            isAuthorVerified: (a = (i = e.user) == null ? void 0 : i.is_verified) != null ? a : !1,
            isCovered: (l = e.is_covered) != null ? l : !1,
            isRestrictedPending: e.restricted_status === 1,
            likeCount: (s = e.comment_like_count) != null ? s : 0,
            likedByViewer: (u = e.has_liked_comment) != null ? u : !1,
            mediaCommentInfo: e.media_comment_info,
            postedAt: (c = e.created_at) != null ? c : 0,
            text: (d = e.text) != null ? d : "",
            userId: m
        }
    }
    i.getCommentFromCommentDict = e
}), 66)