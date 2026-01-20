__d("MWSharedS2SBaseAnnotations", ["$InternalEnum", "I64", "LSMessagingThreadAttributionType", "LSMessagingThreadTypeUtil", "MWHasLinksUtil", "MWMsgActionLogUtils", "MWMsgMediaTypeLogUtils", "MWPreloadableQueries", "MWVersion", "MultipleTabsLogger", "ReQL", "asyncToGeneratorRuntime", "gkx", "isStringNullOrEmpty", "shouldUseMAWSharedWorker"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["hasAttachment", "hasEphemeralSetting", "hasGroupInvite", "hasReaction", "hasReply", "hasSenderKeyDistribution", "hasStoryReply", "hasText", "isBump", "isEdit", "isForward", "isRetry", "isUnsend"],
        s = ["db", "threadKey"],
        u, c = n("$InternalEnum")({
            Text: "text",
            NonText: "non-text"
        });

    function d(e, t, n, r, o) {
        return m.apply(this, arguments)
    }

    function m() {
        return m = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, n, a, i, l) {
            var s = t.hasAttachment,
                d = s === void 0 ? !1 : s,
                m = t.hasEphemeralSetting,
                _ = t.hasGroupInvite,
                f = t.hasReaction,
                g = t.hasReply,
                h = t.hasSenderKeyDistribution,
                y = t.hasStoryReply,
                C = t.hasText,
                b = C === void 0 ? !1 : C,
                v = t.isBump,
                S = t.isEdit,
                R = t.isForward,
                L = t.isRetry,
                E = t.isUnsend,
                k = babelHelpers.objectWithoutPropertiesLoose(t, e);
            l === void 0 && (l = !1);
            var I = o("MWMsgActionLogUtils").getActionType({
                    hasEphemeralSetting: m,
                    hasGroupInvite: _,
                    hasReaction: f,
                    hasReply: g,
                    hasSenderKeyDistribution: h,
                    hasStoryReply: y,
                    isBump: v,
                    isEdit: S,
                    isForward: R,
                    isRetry: L,
                    isUnsend: E
                }),
                T = o("MWMsgMediaTypeLogUtils").getAttachmentType(k),
                D = b && (!T || T === o("MWMsgMediaTypeLogUtils").AttachmentType.None) ? c.Text : c.NonText,
                x = i != null ? parseInt(i, 10) : void 0;
            return isNaN(x) && (x = void 0), {
                bool: {
                    has_attachment: d,
                    has_sticker: k.hasSticker,
                    has_text: b,
                    is_attachments_grouped: k.isAttachmentsGrouped,
                    is_pdb: !!r("gkx")("8483"),
                    is_pwa: l,
                    is_tlc_public_user: r("gkx")("24028"),
                    use_maw_shared_worker: o("shouldUseMAWSharedWorker").shouldUseMAWSharedWorker()
                },
                int: {
                    number_of_attachments: k.numberOfAttachments,
                    number_of_grouped_attachments: k.numberOfGroupedAttachments,
                    offline_threading_id: x
                },
                string: {
                    action_type: I,
                    attachment_type: T,
                    entrypoint: p(n),
                    message_type: D,
                    multipleTabs: yield o("MultipleTabsLogger").getMultipleTabsAnnotation(),
                    mw_version: (u || (u = o("I64"))).to_string(o("MWVersion").v2),
                    offline_threading_id: i,
                    root_component: a
                }
            }
        }), m.apply(this, arguments)
    }

    function p(e) {
        var t;
        return (t = Object.keys(r("LSMessagingThreadAttributionType")).find(function(t) {
            return r("LSMessagingThreadAttributionType")[t] === e
        })) != null ? t : "UNKNOWN"
    }

    function _(e) {
        return f.apply(this, arguments)
    }

    function f() {
        return f = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
            var t = e.db,
                n = e.threadKey,
                r = babelHelpers.objectWithoutPropertiesLoose(e, s),
                a = t != null && n != null ? yield o("ReQL").toArrayAsync(o("MWPreloadableQueries").getMediaStagingQuery(t, n)): [];
            return {
                mediaStagings: a,
                messageTypeParams: g(babelHelpers.extends({}, r, {
                    mediaStagings: a
                }))
            }
        }), f.apply(this, arguments)
    }

    function g(e) {
        var t = e.externalAttachmentUrl,
            n = e.hotEmojiSize,
            a = e.isBump,
            i = e.isEdit,
            l = e.isEphemeralSetting,
            s = e.isForward,
            u = e.isGroupInvite,
            c = e.isReaction,
            d = e.isRetry,
            m = e.isSenderKeyDistribution,
            p = e.isUnsend,
            _ = e.mediaGroupInfo,
            f = e.mediaStagings,
            g = e.messageText,
            h = e.numberOfAttachments,
            y = e.reply,
            C = e.sentFromShareSheet,
            b = e.sticker,
            v = e.threadType,
            S = e.voiceClip,
            R = !r("isStringNullOrEmpty")(g),
            L = o("MWHasLinksUtil").getHasLinks(g),
            E = (h != null ? h : 0) > 0,
            k = S != null;
        (k || t != null) && (E = !0);
        var I = !1,
            T = !1,
            D = !1,
            x = h,
            $ = 0,
            P;
        if (f != null && f.length > 0) {
            E = !0;
            for (var N of f) {
                var M = N.mimeType;
                M.indexOf("image") !== -1 && (I = !0), M.indexOf("video") !== -1 && (T = !0), M.indexOf("application") !== -1 && (D = !0)
            }
            if (I && v != null) {
                var w = o("LSMessagingThreadTypeUtil").isArmadilloSecure(v);
                P = !w
            }
            x = f.length
        }
        _ != null && (P = !0, $ = _.messagesAndAttachments.length);
        var A = n != null,
            F = y != null,
            O = y != null,
            B = b != null && !A,
            W = !B && t != null,
            q = C === !0,
            U = c === !0,
            V = u === !0,
            H = l === !0,
            G = m === !0;
        return {
            hasAttachment: E,
            hasEphemeralSetting: H,
            hasFile: D,
            hasGif: W,
            hasGroupInvite: V,
            hasHotEmoji: A,
            hasImage: I,
            hasLinks: L,
            hasReaction: U,
            hasReply: F,
            hasSenderKeyDistribution: G,
            hasShare: q,
            hasSticker: B,
            hasStoryReply: O,
            hasText: R,
            hasVideo: T,
            hasVoiceClip: k,
            isAttachmentsGrouped: P,
            isBump: a != null ? a : !1,
            isEdit: i != null ? i : !1,
            isForward: s != null ? s : !1,
            isRetry: d != null ? d : !1,
            isUnsend: p != null ? p : !1,
            numberOfAttachments: x,
            numberOfGroupedAttachments: $
        }
    }
    l.MsgType = c, l.getSendToSentBaseAnnotations = d, l.getEntrypointAnnotation = p, l.queryMediaStagingAndGetMessageTypeParams = _, l.getMessageTypeParams = g
}), 98)