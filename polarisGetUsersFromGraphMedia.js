__d("polarisGetUsersFromGraphMedia", ["PolarisUserModel"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = [];
        for (var n of e) n.owner && t.push(r("PolarisUserModel").fromGraphResponse(n.owner).toReduxStore());
        return t
    }

    function s(t) {
        var n, o = [];
        return t.owner && o.push(r("PolarisUserModel").fromGraphResponse(t.owner).toReduxStore()), (n = t.edge_threaded_comments) != null && n.edges && o.push.apply(o, e(t.edge_threaded_comments.edges.map(function(e) {
            return e.node
        }))), o
    }

    function u(t) {
        var n = [];
        if (t.edge_media_to_hoisted_comment && t.edge_media_to_hoisted_comment.edges)
            for (var r of t.edge_media_to_hoisted_comment.edges) {
                var o = r.node;
                n.push.apply(n, s(o)), o.edge_comment_to_hoisted_reply && o.edge_comment_to_hoisted_reply.edges && n.push.apply(n, e(o.edge_comment_to_hoisted_reply.edges.map(function(e) {
                    return e.node
                })))
            }
        return n
    }

    function c(t) {
        var n, o, a, i = [];
        t.owner && i.push(r("PolarisUserModel").fromGraphResponse(t.owner).toReduxStore()), t.edge_media_preview_like && t.edge_media_preview_like.edges && i.push.apply(i, t.edge_media_preview_like.edges.map(function(e) {
            return r("PolarisUserModel").fromGraphResponse(e.node).toReduxStore()
        })), t.edge_story_media_viewers && t.edge_story_media_viewers.edges && i.push.apply(i, t.edge_story_media_viewers.edges.map(function(e) {
            return r("PolarisUserModel").fromGraphResponse(e.node).toReduxStore()
        })), (n = t.edge_media_to_comment) != null && n.edges && i.push.apply(i, e(t.edge_media_to_comment.edges.map(function(e) {
            return e.node
        })));
        var l = (o = t.edge_media_to_parent_comment) == null ? void 0 : o.edges;
        if (l)
            for (var c of l) i.push.apply(i, s(c.node));
        return (a = t.edge_media_preview_comment) != null && a.edges && i.push.apply(i, e(t.edge_media_preview_comment.edges.map(function(e) {
            return e.node
        }))), t.edge_media_to_tagged_user && t.edge_media_to_tagged_user.edges && i.push.apply(i, t.edge_media_to_tagged_user.edges.map(function(e) {
            return r("PolarisUserModel").fromGraphResponse(e.node.user).toReduxStore()
        })), i.push.apply(i, u(t)), i
    }
    l.default = c
}), 98)