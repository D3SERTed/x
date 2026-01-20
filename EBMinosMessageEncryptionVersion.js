__d("EBMinosMessageEncryptionVersion", ["$InternalEnum", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({
            V1: 1,
            V2: 2
        }),
        s = e.V1,
        u = r("gkx")("19866") ? e.V2 : e.V1;
    l.MinosMessageEncryptionVersion = e, l.INITIAL_VERSION = s, l.MINOS_MESSAGE_ENCRYPTION_CURRENT_VERSION = u
}), 98)