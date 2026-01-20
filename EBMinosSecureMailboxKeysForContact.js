__d("EBMinosSecureMailboxKeysForContact", ["EBMinosLoadMailboxKeys", "EBMinosTypes"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return o("EBMinosLoadMailboxKeys").loadMailboxKeys(o("EBMinosTypes").unsafeCastToUserFbId(e))
    }
    l.getSecureMailboxKeysForContact = e
}), 98)