__d("polarisPendingCommentReducer", ["PolarisPendingCommentState"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = s(e, "string");
        return typeof t == "symbol" ? t : t + ""
    }

    function s(e, t) {
        if (typeof e != "object" || !e) return e;
        var n = e[typeof Symbol == "function" ? Symbol.toPrimitive : "@@toPrimitive"];
        if (n !== void 0) {
            var r = n.call(e, t || "default");
            if (typeof r != "object") return r;
            throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return (t === "string" ? String : Number)(e)
    }
    var u = {};

    function c(t, n) {
        var r, a, i, l, s, c;
        switch (t === void 0 && (t = u), n.type) {
            case "CHANGE_PENDING_COMMENT":
                return babelHelpers.extends({}, t, (a = {}, a[n.postId] = babelHelpers.extends({}, (r = t[n.postId]) != null ? r : o("PolarisPendingCommentState").EMPTY_PENDING_COMMENT, {
                    repliedToCommentAuthorId: n.repliedToCommentAuthorId,
                    repliedToCommentId: n.repliedToCommentId,
                    repliedToCommentParentId: n.repliedToCommentParentId,
                    repliedToUsername: n.repliedToUsername,
                    text: n.text
                }), a));
            case "COMMIT_PENDING_COMMENT_REQUESTED":
                return babelHelpers.extends({}, t, (l = {}, l[n.postId] = babelHelpers.extends({}, (i = t[n.postId]) != null ? i : o("PolarisPendingCommentState").EMPTY_PENDING_COMMENT, {
                    committing: !0
                }), l));
            case "CLEAR_PENDING_COMMENT":
            case "COMMIT_PENDING_COMMENT_SUCCEEDED": {
                var d = n.ownerId,
                    m = n.postId,
                    p = t,
                    _ = p[m],
                    f = babelHelpers.objectWithoutPropertiesLoose(p, [m].map(e));
                if (m != null && d != null) {
                    var g, h = m + "_" + d;
                    return babelHelpers.extends({}, f, (g = {}, g[h] = babelHelpers.extends({}, f[h], {
                        text: ""
                    }), g))
                }
                return f
            }
            case "COMMIT_PENDING_COMMENT_FAILED":
                return babelHelpers.extends({}, t, (c = {}, c[n.postId] = babelHelpers.extends({}, (s = t[n.postId]) != null ? s : o("PolarisPendingCommentState").EMPTY_PENDING_COMMENT, {
                    committing: !1
                }), c));
            default:
                return t
        }
    }
    l.INITIAL_STATE = u, l.pendingCommentReducer = c
}), 98)