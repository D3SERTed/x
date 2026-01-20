__d("useIGDChatTabsGetUnreadThreads.react", ["I64", "LSIntEnum", "LSThreadBitOffset", "MWPIsThreadUnread", "MWThreadListSupportedThreadTypes", "PolarisBadgeConstants", "ReQL", "ReQLSuspense", "isMWXacGroupThread", "react-compiler-runtime", "useReStore"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;

    function c() {
        var t = o("react-compiler-runtime").c(4),
            n = (u || (u = r("useReStore")))(),
            a = p,
            l;
        t[0] !== n.tables.threads ? (l = function() {
            return o("ReQL").fromTableDescending(n.tables.threads.index("parentThreadKeyLastActivityTimestampMs"), ["takedownState", "threadType", "lastReadWatermarkTimestampMs", "lastActivityTimestampMs", "muteExpireTimeMs", "isHidden", "threadKey", "threadPictureUrl", "threadPictureUrlExpirationTimestampMs", "threadPictureUrlFallback", "threadSubtype", "threadName", "consistentThreadFbid", "memberCount", "nullstateDescriptionText1", "parentThreadKey", "pauseThreadTimestamp"].concat(o("LSThreadBitOffset").threadCapabilityFields)).getKeyRange((e || (e = o("LSIntEnum"))).ofNumber(0)).filter(m).filter(function(e) {
                return o("MWPIsThreadUnread").isThreadUnread(e) && !a(e)
            }).filter(d).take(o("PolarisBadgeConstants").BADGE_COUNT_LIMIT)
        }, t[0] = n.tables.threads, t[1] = l) : l = t[1];
        var s;
        t[2] !== n ? (s = [n], t[2] = n, t[3] = s) : s = t[3];
        var c = o("ReQLSuspense").useArray(l, s, i.id + ":40");
        return c
    }

    function d(e) {
        return !r("isMWXacGroupThread")(e)
    }

    function m(e) {
        return r("MWThreadListSupportedThreadTypes").findIndex(function(t) {
            return (s || (s = o("I64"))).equal(e.threadType, t)
        }) !== -1
    }

    function p(e) {
        return e.isHidden === !0
    }
    l.default = c
}), 98)