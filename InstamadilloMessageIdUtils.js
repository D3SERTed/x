__d("InstamadilloMessageIdUtils", ["FBLogger", "I64", "MAWUnsafeCoerce", "WAJids"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t, n) {
        var r;
        return (e || (e = o("I64"))).isI64(t) ? r = (e || (e = o("I64"))).to_string(t) : r = t, r + ":" + n
    }

    function u(e) {
        var t = e.split(":");
        if (t.length !== 2) throw r("FBLogger")("igd_web").mustfixThrow("Invalid instamadillo message id format. Format is <threadKey>:<stanzaId>.");
        return {
            stanzaId: t[1],
            threadKey: t[0]
        }
    }

    function c(e) {
        var t = e.split(":");
        return t.length !== 2 ? (r("FBLogger")("igd_web").warn("Invalid instamadillo message id format. Format is <threadKey>:<stanzaId>."), null) : {
            stanzaId: t[1],
            threadKey: t[0]
        }
    }

    function d(e) {
        var t = e.message.decrypted.id;
        return m(t)
    }

    function m(e) {
        var t = e.externalId,
            n = o("WAJids").threadIdForChatJid(e.chat);
        return s(n, t)
    }

    function p(t, n, r) {
        return {
            author: o("WAJids").toMsgrUserJid(r),
            chat: o("WAJids").toMsgrUserJid((e || (e = o("I64"))).to_string(t)),
            externalId: o("MAWUnsafeCoerce").unsafeCoerce(n)
        }
    }
    l.toInstamadilloMessageId = s, l.fromInstamadilloMessageId = u, l.maybeFromInstamadilloMessageId = c, l.getInstamadilloMessageIdFromStanza = d, l.getInstamadilloMessageIdFromProtocolMsgId = m, l.toProtocolMsgId = p
}), 98)