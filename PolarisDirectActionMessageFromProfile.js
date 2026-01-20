__d("PolarisDirectActionMessageFromProfile", ["FBLogger", "I64", "IGDChatTabsStateTypes", "PolarisDirectActionCreateThread", "PolarisLinkBuilder", "Promise", "browserHistory_DO_NOT_USE", "polarisDirectSelectors"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s;

    function u(t, a, i, l) {
        return function(u, c) {
            var d = o("polarisDirectSelectors").getThreadIdForUserId(c(), t);
            if (d != null) {
                if (i === !0) {
                    var m = o("polarisDirectSelectors").getMessagingThreadKeyForThreadId(c(), d);
                    if (m == null) return r("FBLogger")("igd_web").warn("IG thread id cannot convert to thread key."), (s || (s = n("Promise"))).resolve();
                    var p = (e || (e = o("I64"))).to_string(e.of_string(m));
                    a == null || a({
                        source: l != null ? l : o("IGDChatTabsStateTypes").IGDChatTabsMessagingInitiationSource.Unknown,
                        threadKey: p,
                        type: "open_tab"
                    })
                } else o("browserHistory_DO_NOT_USE").browserHistory.push(o("PolarisLinkBuilder").buildDirectThreadLink(d));
                return (s || (s = n("Promise"))).resolve()
            }
            return u(o("PolarisDirectActionCreateThread").createThread({
                chatTabsDispatch: a,
                igdChatTabsMessagingSource: l,
                shouldOpenChatTabs: i,
                userIds: [t]
            }))
        }
    }
    l.messageFromProfile = u
}), 98)