__d("LSMailboxInitialSyncCursor", ["CurrentEnvironment", "I64", "LSPlatformMessengerSyncParams", "LSPlatformWorkplaceSyncParams", "gkx", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = (r("CurrentEnvironment").facebookdotcom || r("CurrentEnvironment").messengerdotcom) && !r("CurrentEnvironment").workplacedotcom,
        c = r("qex")._("2094") === !0 || r("qex")._("2072") === !0,
        d = r("gkx")("20836") ? r("LSPlatformWorkplaceSyncParams").mailbox : r("LSPlatformMessengerSyncParams").mailbox,
        m = (s || (s = o("I64"))).of_int32(u && r("qex")._("2094") === !0 ? 3 : 1),
        p = s.of_int32(u && c ? 3 : 1),
        _ = u && (e = r("qex")._("4006")) != null ? e : "NONE",
        f = s.of_int32(0);
    l.isWebApp = u, l.syncOverDGW = c, l.syncParams = d, l.taskChannel = m, l.syncChannel = p, l.dgwDisabledSyncGroups = _, l.lastSyncTimestampMs = f
}), 98)