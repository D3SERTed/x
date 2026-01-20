__d("MWLogSend", ["ErrorGuard", "FBLogger", "I64", "LSMessagingThreadTypeUtil", "LSPlatformLsInitLog", "MessageSendsClientFalcoEvent", "MultipleTabsLogger", "Promise", "ReQL", "asyncToGeneratorRuntime", "promiseDone"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = [];

    function d(e) {
        return function() {
            for (; c.length > 0;)(u || (u = r("ErrorGuard"))).applyWithGuard(_, null, [e, c.shift(), !0])
        }
    }
    var m = !1;

    function p(e, t) {
        c.push(t), m || (o("LSPlatformLsInitLog").onCompleteOrFail(d(e)), m = !0)
    }

    function _(t, a, i) {
        var l = a._mentionedJids,
            u = a.actor,
            c = a.additionalTags,
            d = a.attachmentFbids,
            m = a.attachmentType,
            _ = a.backend,
            f = a.ephemeralDurationInSec,
            g = a.hasReply,
            h = a.igdTargetType,
            y = a.initatingSource,
            C = a.isInstamadilloTTLC,
            b = a.messageSendDataclass,
            v = a.messagingThreadId,
            S = a.msgTtl,
            R = a.offlineThreadingId,
            L = a.sendType,
            E = a.source,
            k = a.threadKey,
            I = a.threadType;
        r("promiseDone")(n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
            yield(s || (s = n("Promise"))).all([o("ReQL").toArrayAsync(o("ReQL").fromTableAscending(t.tables.participants).getKeyRange(k).filter(function(t) {
                return !(e || (e = o("I64"))).equal(t.contactId, u)
            })), o("MultipleTabsLogger").hasMultipleTabs()]).then(function(n) {
                var l = n[0],
                    s = n[1];
                if (l == null) {
                    var T = o("LSPlatformLsInitLog").isPending();
                    if (T && i !== !0) {
                        p(t, a);
                        return
                    }
                    i === !0 && r("FBLogger")("meteora").warn("LS_INIT completed but participants table is still empty.")
                }
                var D = l.map(function(t) {
                        return (e || (e = o("I64"))).to_string(t.contactId)
                    }),
                    x = o("LSMessagingThreadTypeUtil").isOneToOne(I) && (l == null ? void 0 : l.length) === 0;
                x && D.push((e || (e = o("I64"))).to_string(u));
                var $ = v != null ? v : (e || (e = o("I64"))).to_string(k),
                    P = S != null ? (e || (e = o("I64"))).to_string((e || (e = o("I64"))).of_float(S)) : void 0,
                    N = [s === !0 ? 19 : null, f != null ? 15 : null, C === !0 ? 37 : null].filter(Boolean);
                ($ == null || $ === "" || (e || (e = o("I64"))).le(k, (e || (e = o("I64"))).zero)) && (a.waGroupJid != null ? r("FBLogger")("mw_log_send").mustfix("Thread FBID is null and recovered by chatJid in send flow - ThreadKey %s, messagingThreadId %s, send type %s", (e || (e = o("I64"))).to_string(k), v, L) : r("FBLogger")("mw_log_send").mustfix("Thread FBID is null in send flow - ThreadKey %s, messagingThreadId %s, send type %s", (e || (e = o("I64"))).to_string(k), v, L)), r("MessageSendsClientFalcoEvent").log(function() {
                    return {
                        additional_tags: c,
                        backend: _,
                        event_type: L,
                        feature_tags: N,
                        group_thread_subtype: void 0,
                        igd_action: void 0,
                        igd_target_type: h,
                        igd_verb: void 0,
                        initiating_app_id: void 0,
                        initiating_source: y,
                        is_reply: g,
                        message_attachment_fbids: d.map(String),
                        message_id: void 0,
                        message_send_dataclass_logged: b,
                        message_type: m,
                        messaging_thread_fbid: $,
                        messaging_thread_type: (e || (e = o("I64"))).to_int32(I),
                        msg_ttl: P,
                        nav_chain: void 0,
                        nonce: void 0,
                        offline_threading_id: R,
                        recipient_fbids: D,
                        send_attribution: e.to_int32(E),
                        send_attribution_raw: void 0,
                        view_mode: void 0,
                        wa_group_jid: a.waGroupJid
                    }
                })
            })
        })())
    }
    l.log = _
}), 98)