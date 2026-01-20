__d("PolarisDirectActionCreateThread", ["I64", "IGDChatTabsStateTypes", "PolarisDirectAPI", "PolarisDirectActionThreadLoaded", "PolarisDirectActionsLogger", "PolarisDirectStrings", "PolarisDirectUtils", "PolarisLinkBuilder", "PolarisToastActions", "browserHistory_DO_NOT_USE"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t) {
        var n = t.chatTabsDispatch,
            r = t.igdChatTabsMessagingSource,
            a = t.shouldOpenChatTabs,
            i = a === void 0 ? !1 : a,
            l = t.userIds;
        return function(t) {
            return o("PolarisDirectAPI").createGroupThread(l).then(function(a) {
                var l = a.messaging_thread_key,
                    s = a.thread_id,
                    u = a.viewer_id,
                    c = o("PolarisDirectUtils").getCurrentTimestampForDirect();
                a.last_activity_at = c, a.last_seen_at[u] = babelHelpers.extends({}, a.last_seen_at[u], {
                    timestamp: c
                }), t(o("PolarisDirectActionThreadLoaded").threadLoaded(a)), i === !0 ? n == null || n({
                    source: r != null ? r : o("IGDChatTabsStateTypes").IGDChatTabsMessagingInitiationSource.Unknown,
                    threadKey: (e || (e = o("I64"))).to_string((e || (e = o("I64"))).of_string(l)),
                    type: "open_tab"
                }) : o("browserHistory_DO_NOT_USE").browserHistory.push(o("PolarisLinkBuilder").buildDirectThreadLink(s))
            }, function(e) {
                o("PolarisDirectActionsLogger").directActionsLogger.logError("direct_create_thread_failed", e), t(o("PolarisToastActions").showToast({
                    text: o("PolarisDirectStrings").GENERIC_ERROR_MESSAGE
                }))
            })
        }
    }
    l.createThread = s
}), 98)