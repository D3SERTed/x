__d("MAWRestoreProtobufsFromEncryptedBackupsDeferred", ["I64", "MWSimpleWorkQueue", "WAJobOrchestratorTypes", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = r("requireDeferred")("MAWRestoreProtobufsFromEncryptedBackupsNOP").__setRef("MAWRestoreProtobufsFromEncryptedBackupsDeferred");

    function u(t, n, r, a, i, l, u, c, d, m, p, _, f, g, h) {
        return g === void 0 && (g = o("WAJobOrchestratorTypes").JOB_PRIORITY.UI_ACTION), s.load().then(function(s) {
            var y = function(C) {
                return s.call(C, t, n, r, a, i != null ? (e || (e = o("I64"))).to_float(i) : 0, l, u != null ? (e || (e = o("I64"))).to_float(u) : (e || (e = o("I64"))).to_float((e || (e = o("I64"))).max_int), c, d, m, p, _, f, g, h)
            };
            return o("MWSimpleWorkQueue").queueWork(function() {
                return y(null)
            })
        })
    }
    l.call = u
}), 98)