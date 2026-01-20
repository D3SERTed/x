__d("PolarisRelationshipState", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        return {
            stable: !0,
            state: e
        }
    }

    function l(e) {
        return {
            stable: !1,
            state: e
        }
    }
    var s = {
        blockedByViewer: e(null),
        closeFriendOfViewer: e(null),
        favoritedByViewer: e(null),
        followedByViewer: e(null),
        followsViewer: e(null),
        guardianOfViewer: e(null),
        hasBlockedViewer: e(null),
        mutedPostsByViewer: e(null),
        mutedStoryByViewer: e(null),
        restrictedByViewer: e(null),
        supervisedByViewer: e(null)
    };
    i.stable = e, i.unstable = l, i.EMPTY_RELATIONSHIP = s
}), 66)