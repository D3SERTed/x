__d("PolarisNewPostsPillActions", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        return function(t) {
            return t({
                showNewPostsPill: e,
                type: "SET_NEW_POSTS_PILL_VISIBILITY"
            })
        }
    }

    function l(e) {
        return function(t) {
            return t({
                timestamp: e,
                type: "SET_DOCUMENT_VISIBILITY_HIDDEN_TIMESTAMP"
            })
        }
    }
    i.setNewPostsPillVisibility = e, i.setDocumentVisibilityHiddenTimestamp = l
}), 66)