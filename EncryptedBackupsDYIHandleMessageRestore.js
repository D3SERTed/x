__d("EncryptedBackupsDYIHandleMessageRestore", ["EncryptedBackupsDYISingleton", "I64", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d;

    function m(e, t, n, r, o, a, i) {
        return p.apply(this, arguments)
    }

    function p() {
        return p = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, n, r, a, i, l, m) {
            var p = o("EncryptedBackupsDYISingleton").getSingleton(),
                f = p.getLogger(),
                g = p.getThreadKeyForThreadId(n);
            if (g == null) {
                f.WARN(e || (e = babelHelpers.taggedTemplateLiteralLoose(["Cannot find thread key for thread id: ", ""])), n);
                return
            }
            if (f.LOG(s || (s = babelHelpers.taggedTemplateLiteralLoose(["handling message range query for thread with thread key ", ", hasMoreBefore: ", ""])), n, a), r.length > 0 && (yield l(g, n, r)), !a || i == null) {
                a && i == null && f.ERROR(u || (u = babelHelpers.taggedTemplateLiteralLoose(["nextTimestampMs was not supplied for thread with thread key ", "."])), n), _(g);
                return
            }
            var h = (d || (d = o("I64"))).to_string(i);
            f.LOG(c || (c = babelHelpers.taggedTemplateLiteralLoose(["Issuing next range query for thread with thread key ", ", server generated next reference timestamp: ", ""])), n, h), m(t, h, n)
        }), p.apply(this, arguments)
    }

    function _(e) {
        var t = o("EncryptedBackupsDYISingleton").getSingleton();
        t.deleteThreadKeyFromThreadsRestoreInProgress(e)
    }
    l.handleMessageRangeQueryRestore = m
}), 98)