__d("PolarisActivityStorySelectors", ["polarisActivityUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e.activityStories
    }

    function s(t) {
        return e(t).error
    }

    function u(t) {
        return e(t).loading
    }

    function c(t) {
        return e(t).newStories
    }

    function d(t) {
        return e(t).oldStories
    }

    function m(t) {
        return e(t).followRequests
    }

    function p(t) {
        return e(t).relationships
    }

    function _(t) {
        return Object.keys(e(t).followRequests).length > 0
    }

    function f(t) {
        return e(t).suggestedUsers
    }

    function g(t) {
        return e(t).partition
    }

    function h(t) {
        return e(t).countsRequested
    }

    function y(t) {
        return e(t).counts
    }

    function C(t) {
        return o("polarisActivityUtils").hasUnreadCountsV2(e(t).counts)
    }

    function b(t) {
        return e(t).showBanner
    }
    l.feedError = s, l.feedIsLoading = u, l.newStories = c, l.oldStories = d, l.followRequests = m, l.relationships = p, l.showFollowRequests = _, l.suggestedUsers = f, l.partition = g, l.countsIsLoading = h, l.unreadCounts = y, l.hasUnread = C, l.showBanner = b
}), 98)