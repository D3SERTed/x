__d("MAWDbMedia", ["I64", "MAWMsgType", "WAMediaUtils", "WAResultOrError"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = {
        DOCUMENT_FILE: (s = o("MAWMsgType")).MSG_TYPE.DOCUMENT_FILE,
        GIF: s.MSG_TYPE.GIF,
        IMAGE: s.MSG_TYPE.IMAGE,
        PTT: s.MSG_TYPE.PTT,
        STICKER: s.MSG_TYPE.STICKER,
        VIDEO: s.MSG_TYPE.VIDEO
    };

    function c(e) {
        return e
    }

    function d(e) {
        return e
    }

    function m(t) {
        return (e || (e = o("I64"))).of_float(t)
    }

    function p(t) {
        return (e || (e = o("I64"))).to_float(t)
    }

    function _(e, t) {
        var n = e.mediaEntries.get(t);
        if (n == null) return o("WAResultOrError").makeError("missing-media-entry");
        var r = o("WAMediaUtils").decodeMediaEntryData(n),
            a = r.serverMediaType;
        return a == null ? o("WAResultOrError").makeError("missing-server-media-type") : o("WAResultOrError").makeResult(a)
    }
    l.MEDIA_TYPE = u, l.convertNumberToMediaId = c, l.convertToMediaId64 = d, l.convertMediaIdToMediaId64 = m, l.convertMediaId64ToMediaId = p, l.getServerMediaType = _
}), 98)