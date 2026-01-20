__d("polarisUploadProgressReducer", ["vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        actionNode: null,
        progress: 0,
        status: null,
        text: null,
        thumbnailURL: null
    };

    function s(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "DISMISS_AND_RESET_UPLOAD":
                return r("vulture")("s0dZ1Bmhgm2M9FzXQJVhYOkifLU="), e;
            case "UPDATE_UPLOAD_PROGRESS":
                return babelHelpers.extends({}, t, {
                    progress: n.progress
                });
            case "UPDATE_UPLOAD_STATUS":
                return babelHelpers.extends({}, t, {
                    status: n.status
                });
            case "UPDATE_UPLOAD_TEXT":
                return babelHelpers.extends({}, t, {
                    actionNode: n.actionNode,
                    text: n.text
                });
            case "UPDATE_UPLOAD_THUMBNAIL_URL":
                return babelHelpers.extends({}, t, {
                    thumbnailURL: n.thumbnailURL
                });
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.uploadProgressReducer = s
}), 98)