__d("polarisUpsellReducer", ["PolarisExternalShareSession"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        appUpsellSheetSource: null,
        currentPostId: null,
        sharerInformation: {
            fullName: null,
            profilePicUrl: null,
            profilePicUrlHd: null,
            sharedMediaId: null,
            username: null
        },
        shouldShowLoggedOutHalfSheet: !1
    };

    function s(e, t) {
        e === void 0 && (e = null);
        var n = e;
        switch (n == null && (n = {
                appUpsellSheetSource: null,
                shouldShowLoggedOutHalfSheet: !1
            }), t.type) {
            case "DISPLAY_LOGGED_OUT_CTA_HALF_SHEET":
                return babelHelpers.extends({}, n, {
                    shouldShowLoggedOutHalfSheet: !0
                });
            case "DISMISS_LOGGED_OUT_CTA_HALF_SHEET":
                return babelHelpers.extends({}, n, {
                    shouldShowLoggedOutHalfSheet: !1
                });
            case "UPDATE_SHARER_INFORMATION":
                return t.username != null && o("PolarisExternalShareSession").setExternalSharerInformation({
                    username: t.username
                }), babelHelpers.extends({}, n, {
                    sharerInformation: {
                        fullName: t.fullName,
                        profilePicUrl: t.profilePicUrl,
                        profilePicUrlHd: t.profilePicUrlHd,
                        sharedMediaId: t.sharedMediaId,
                        username: t.username
                    }
                });
            case "POST_PAGE_LOADING":
                return babelHelpers.extends({}, n, {
                    currentPostId: t.currentPostId
                });
            case "POST_PAGE_LOADED":
                return babelHelpers.extends({}, n, {
                    currentPostId: t.postData.id
                });
            case "LOX_VIDEO_POST_PAGE_LOADED":
                return babelHelpers.extends({}, n, {
                    currentPostId: t.postId
                });
            default:
                return n
        }
    }
    l.INITIAL_STATE = e, l.upsellReducer = s
}), 98)