__d("EBMinosMailboxKeysCache", ["WALRUMap", "WATimeUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = 1e3,
        s = new(o("WALRUMap")).LRUMap({
            max: e
        }),
        u = 720 * 60,
        c = 120;

    function d(e) {
        var t = s.get(e),
            n = Math.floor(Date.now() / 1e3);
        if (t != null && (n - t.mailboxKeys.epoch_head_creation_time < u || n - t.last_queried_time < c)) return t
    }

    function m(e, t) {
        s.set(e, {
            last_queried_time: o("WATimeUtils").castToUnixTime(Math.floor(Date.now() / 1e3)),
            mailboxKeys: t
        })
    }

    function p(e) {
        s.delete(e)
    }

    function _() {
        s.clear()
    }
    l.getCachedMailboxKeys = d, l.setCachedMailboxKeys = m, l.invalidateCachedMailboxKeys = p, l.clearMailboxKeysCache = _
}), 98)