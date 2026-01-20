__d("polarisRelationshipSelectors.react", ["PolarisReactRedux.react", "PolarisRelationshipState", "PolarisRelationshipTypes", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t;
        return ((t = e.closeFriendOfViewer) == null ? void 0 : t.state) === o("PolarisRelationshipTypes").CLOSE_FRIEND_STATUS_BESTIE
    }

    function s(e) {
        var t;
        return ((t = e.favoritedByViewer) == null ? void 0 : t.state) === o("PolarisRelationshipTypes").FAVORITE_STATUS_FAVORITED
    }

    function u(e) {
        return e.followsViewer.state === o("PolarisRelationshipTypes").FOLLOW_STATUS_FOLLOWING
    }

    function c(e) {
        return e.followedByViewer.state === o("PolarisRelationshipTypes").FOLLOW_STATUS_FOLLOWING
    }

    function d(e) {
        return e.blockedByViewer.state === o("PolarisRelationshipTypes").BLOCK_STATUS_BLOCKED
    }

    function m(e) {
        var t;
        return ((t = e.mutedPostsByViewer) == null ? void 0 : t.state) === o("PolarisRelationshipTypes").MUTE_POSTS_STATUS_MUTED
    }

    function p(e) {
        var t;
        return ((t = e.mutedStoryByViewer) == null ? void 0 : t.state) === o("PolarisRelationshipTypes").MUTE_STORY_STATUS_MUTED
    }

    function _(e) {
        return e.restrictedByViewer.state === o("PolarisRelationshipTypes").RESTRICT_STATUS_RESTRICTED
    }

    function f(e) {
        var t;
        return ((t = e.guardianOfViewer) == null ? void 0 : t.state) === o("PolarisRelationshipTypes").SUPERVISION_STATUS_SUPERVISED
    }

    function g(e) {
        var t;
        return ((t = e.supervisedByViewer) == null ? void 0 : t.state) === o("PolarisRelationshipTypes").SUPERVISION_STATUS_SUPERVISED
    }

    function h(e, t) {
        var n;
        return (n = e[t]) != null ? n : o("PolarisRelationshipState").EMPTY_RELATIONSHIP
    }

    function y(e) {
        var t = e.favoritedByViewer;
        return t != null ? t : {
            stable: !0,
            state: o("PolarisRelationshipTypes").FAVORITE_STATUS_NOT_FAVORITED
        }
    }

    function C(e) {
        var t = e.followedByViewer;
        return t.state == null ? {
            stable: !0,
            state: o("PolarisRelationshipTypes").FOLLOW_STATUS_NOT_FOLLOWING
        } : t
    }

    function b(e, t, n) {
        var r = h(e, n.id);
        return t != null && (r.followedByViewer.state === o("PolarisRelationshipTypes").FOLLOW_STATUS_FOLLOWING || t.id === n.id || !n.isPrivate)
    }

    function v(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = function(n) {
            return n.relationships[e]
        }, t[0] = e, t[1] = n) : n = t[1], o("PolarisReactRedux.react").useSelector(n)
    }
    l.closeFriendOfViewer = e, l.favoritedByViewer = s, l.followsViewer = u, l.followedByViewer = c, l.isBlockedByViewer = d, l.isMutedPostsByViewer = m, l.isMutedStoryByViewer = p, l.isRestrictedByViewer = _, l.guardianOfViewer = f, l.supervisedByViewer = g, l.getRelationship = h, l.getFavoritedByViewer = y, l.getFollowedByViewer = C, l.canViewerSeeFollowList = b, l.useRelationship = v
}), 98)