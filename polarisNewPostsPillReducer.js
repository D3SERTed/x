__d("polarisNewPostsPillReducer", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        documentHiddenTimestamp: null,
        feedLoadedTimestamp: null,
        showNewPostsPill: !1
    };

    function l(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "SET_NEW_POSTS_PILL_VISIBILITY":
                return babelHelpers.extends({}, t, {
                    showNewPostsPill: n.showNewPostsPill
                });
            case "SET_DOCUMENT_VISIBILITY_HIDDEN_TIMESTAMP":
                return babelHelpers.extends({}, t, {
                    documentHiddenTimestamp: n.timestamp
                });
            case "FEED_NEXT_PAGE_LOADED_V2":
            case "FEED_PAGE_LOADED_V2": {
                var r = Date.now();
                return babelHelpers.extends({}, t, {
                    feedLoadedTimestamp: r,
                    showNewPostsPill: !1
                })
            }
            default:
                return t
        }
    }
    i.INITIAL_STATE = e, i.newPostsPillReducer = l
}), 66)