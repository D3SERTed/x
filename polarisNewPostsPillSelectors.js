__d("polarisNewPostsPillSelectors", ["reselect"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = o("reselect").createSelector([function(e) {
            var t;
            return (t = e.newPostsPill) == null ? void 0 : t.showNewPostsPill
        }], function(e) {
            return e === !0
        }),
        s = o("reselect").createSelector([function(e) {
            return e.newPostsPill.documentHiddenTimestamp
        }], function(e) {
            return e
        }),
        u = o("reselect").createSelector([function(e) {
            var t;
            return (t = e.newPostsPill) == null ? void 0 : t.feedLoadedTimestamp
        }], function(e) {
            return e
        });
    l.checkHasNewPosts = e, l.getDocumentVisibilityHiddenTimestamp = s, l.getFeedLoadedTimestamp = u
}), 98)