__d("PolarisPathBlockLists", ["PolarisRoutes"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = [(e = o("PolarisRoutes")).AUTH_PLATFORM_BASE_PATH, e.CHALLENGE_BASE_PATH, e.CUSTOMER_SUPPORT_LIVE_CHAT_PATH, e.UFAC_PATH, e.PERM_DISABLE_SCREEN_PATH, e.DATA_DOWNLOAD_REQUEST_PATH_CONFIRM, e.TERMS_UNBLOCK_PATH, e.THREADS_SSO_PATH, e.ADVANCED_PROTECTION_CHECKPOINT_PATH, e.IG_PRIVACY_RIGHTS_REQUEST_PATH],
        u = [e.AUTH_PLATFORM_BASE_PATH, e.CHALLENGE_BASE_PATH, e.CUSTOMER_SUPPORT_LIVE_CHAT_PATH, e.UFAC_PATH, e.PERM_DISABLE_SCREEN_PATH, e.DATA_DOWNLOAD_REQUEST_PATH_CONFIRM, e.TERMS_UNBLOCK_PATH, e.THREADS_SSO_PATH, e.ADVANCED_PROTECTION_CHECKPOINT_PATH, e.IG_PRIVACY_RIGHTS_REQUEST_PATH, e.COMMUNITY_NOTES_PATH];

    function c(e, t) {
        var n = e.pathname;
        return n = n.replace(/(\/)?$/, function(e, t) {
            return t ? e : "/"
        }), t.some(function(e) {
            return n.startsWith(e)
        })
    }

    function d(e) {
        return e === void 0 && (e = location), c(e, s)
    }

    function m(e) {
        return e === void 0 && (e = location), c(e, u)
    }
    l.isPathWithoutGlobalFetches = d, l.isPathWithoutChatTab = m
}), 98)