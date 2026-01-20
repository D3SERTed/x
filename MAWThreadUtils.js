__d("MAWThreadUtils", ["LSIntEnum", "WAJids"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(e, t, n) {
        return e.threads.where("jid").equals(t).modify(n)
    }

    function u(t) {
        var n = o("WAJids").switchOnMsgrChatJidType(t, {
            group: function() {
                return (e || (e = o("LSIntEnum"))).ofNumber(16)
            },
            user: function() {
                return (e || (e = o("LSIntEnum"))).ofNumber(15)
            }
        });
        return n
    }
    l.updateThreadWithJid = s, l.getLSThreadTypeFromJid = u
}), 98)