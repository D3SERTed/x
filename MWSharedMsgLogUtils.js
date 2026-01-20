__d("MWSharedMsgLogUtils", ["$InternalEnum", "I64", "IGDInteractionTraceAnnotations", "LSIntEnum", "LSMessagingThreadTypeUtil", "MAWEBSwitch", "MWGetOriginalEntrypoint", "MWMsgActionLogUtils", "MWMsgMediaTypeLogUtils", "MWSharedS2SBaseAnnotations", "MultipleTabsLogger", "asyncToGeneratorRuntime", "cr:6985", "gkx", "isArmadillo", "promiseDone", "shouldUseMAWSharedWorker"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = n("$InternalEnum")({
        Text: "text",
        NonText: "non-text"
    });

    function c(e) {
        return d.apply(this, arguments)
    }

    function d() {
        return d = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t) {
            var a = t.attachmentTypeParams,
                i = t.composerEntrypoint,
                l = t.isPwa,
                s = t.messageOfflineThreadingId,
                u = t.source,
                c = t.thread,
                d = n("cr:6985") != null ? yield n("cr:6985").isCutoverThreadKey(c.threadKey): !1, m = yield o("MWSharedS2SBaseAnnotations").getSendToSentBaseAnnotations(a, u, i, s, l);
            return {
                bool: babelHelpers.extends({}, m.bool, o("IGDInteractionTraceAnnotations").getInstamadilloBooleanAnnotations(c), {
                    is_community_event: c.eventStartTimestampMs != null,
                    is_cutover: r("isArmadillo")() && d,
                    is_message_request: o("LSMessagingThreadTypeUtil").isMessageRequest(c),
                    is_secure: o("LSMessagingThreadTypeUtil").isArmadilloSecure(c.threadType)
                }),
                int: babelHelpers.extends({}, m.int),
                string: babelHelpers.extends({}, m.string, {
                    consistent_thread_fbid: c.consistentThreadFbid != null ? (e || (e = o("I64"))).to_string(c.consistentThreadFbid) : null,
                    original_entrypoint: r("MWGetOriginalEntrypoint")(c.threadKey),
                    thread_id: (e || (e = o("I64"))).to_string(c.threadKey),
                    thread_subtype: c.threadSubtype != null ? (e || (e = o("I64"))).to_string(c.threadSubtype) : null,
                    thread_type: e.to_string(c.threadType)
                })
            }
        }), d.apply(this, arguments)
    }

    function m(e, t, n, a) {
        p(e, t, r("MWGetOriginalEntrypoint")(n.threadKey), n.threadKey, n.consistentThreadFbid, n.threadType, n.threadSubtype, a), o("IGDInteractionTraceAnnotations").addInstamadilloAnnotationsToInteractionTrace(n, e)
    }

    function p(t, a, i, l, s, c, d, m) {
        var p = a.hasEphemeralSetting,
            _ = p === void 0 ? !1 : p,
            f = a.hasFile,
            g = f === void 0 ? !1 : f,
            h = a.hasGif,
            y = h === void 0 ? !1 : h,
            C = a.hasGroupInvite,
            b = C === void 0 ? !1 : C,
            v = a.hasHotEmoji,
            S = v === void 0 ? !1 : v,
            R = a.hasImage,
            L = R === void 0 ? !1 : R,
            E = a.hasLinks,
            k = E === void 0 ? !1 : E,
            I = a.hasReaction,
            T = I === void 0 ? !1 : I,
            D = a.hasReply,
            x = D === void 0 ? !1 : D,
            $ = a.hasSenderKeyDistribution,
            P = $ === void 0 ? !1 : $,
            N = a.hasShare,
            M = N === void 0 ? !1 : N,
            w = a.hasSticker,
            A = w === void 0 ? !1 : w,
            F = a.hasStoryReply,
            O = F === void 0 ? !1 : F,
            B = a.hasText,
            W = B === void 0 ? !1 : B,
            q = a.hasVideo,
            U = q === void 0 ? !1 : q,
            V = a.hasVoiceClip,
            H = V === void 0 ? !1 : V,
            G = a.isAttachmentsGrouped,
            z = a.isBump,
            j = z === void 0 ? !1 : z,
            K = a.isEdit,
            Q = K === void 0 ? !1 : K,
            X = a.isForward,
            Y = X === void 0 ? !1 : X,
            J = a.isRetry,
            Z = J === void 0 ? !1 : J,
            ee = a.isUnsend,
            te = ee === void 0 ? !1 : ee,
            ne = a.numberOfAttachments,
            re = ne === void 0 ? 0 : ne,
            oe = a.numberOfGroupedAttachments,
            ae = oe === void 0 ? 0 : oe,
            ie = o("MWMsgActionLogUtils").getActionType({
                hasEphemeralSetting: _,
                hasGroupInvite: b,
                hasReaction: T,
                hasReply: x,
                hasSenderKeyDistribution: P,
                hasStoryReply: O,
                isBump: j,
                isEdit: Q,
                isForward: Y,
                isRetry: Z,
                isUnsend: te
            }),
            le = o("MWMsgMediaTypeLogUtils").getAttachmentType({
                hasFile: g,
                hasGif: y,
                hasHotEmoji: S,
                hasImage: L,
                hasLinks: k,
                hasShare: M,
                hasSticker: A,
                hasVideo: U,
                hasVoiceClip: H,
                numberOfAttachments: re,
                numberOfGroupedAttachments: ae
            }),
            se = W && (!le || le === o("MWMsgMediaTypeLogUtils").AttachmentType.None) ? u.Text : u.NonText;
        o("MultipleTabsLogger").addAnnotationWithInteractionUuid(t.getTraceId()), t.addAnnotation("attachment_type", le), t.addAnnotation("action_type", ie), t.addAnnotation("message_type", se), t.addAnnotation("original_entrypoint", i), m != null && t.addAnnotation("root_component", m), t.addAnnotationInt("number_of_attachments", re), G != null && t.addAnnotationBoolean("is_attachments_grouped", G), t.addAnnotation("thread_id", (e || (e = o("I64"))).to_string(l)), s != null && t.addAnnotation("consistent_thread_fbid", (e || (e = o("I64"))).to_string(s)), t.addAnnotation("thread_type", e.to_string(c)), d != null && t.addAnnotation("thread_subtype", (e || (e = o("I64"))).to_string(d)), n("cr:6985") != null && r("promiseDone")(n("cr:6985").isCutoverThreadKey(l), function(e) {
            t.addAnnotationBoolean("is_cutover", e)
        }), t.addAnnotationBoolean("is_secure", o("LSMessagingThreadTypeUtil").isArmadilloSecure(c)), t.addAnnotationBoolean("is_eb_enabled", r("MAWEBSwitch").isEnabled()), t.addAnnotationBoolean("use_maw_shared_worker", o("shouldUseMAWSharedWorker").shouldUseMAWSharedWorker()), t.addAnnotationBoolean("is_pdb", !!r("gkx")("8483"))
    }

    function _(t) {
        return (e || (e = o("I64"))).equal(t, (s || (s = o("LSIntEnum"))).ofNumber(2)) ? "media" : (e || (e = o("I64"))).equal(t, (s || (s = o("LSIntEnum"))).ofNumber(4)) ? "audio" : (e || (e = o("I64"))).equal(t, (s || (s = o("LSIntEnum"))).ofNumber(4096)) || (e || (e = o("I64"))).equal(t, (s || (s = o("LSIntEnum"))).ofNumber(134217728)) ? "sticker" : (e || (e = o("I64"))).equal(t, (s || (s = o("LSIntEnum"))).ofNumber(16384)) ? "gif" : (e || (e = o("I64"))).equal(t, (s || (s = o("LSIntEnum"))).ofNumber(64)) ? "file" : (e || (e = o("I64"))).equal(t, (s || (s = o("LSIntEnum"))).ofNumber(1)) ? "text" : (e || (e = o("I64"))).equal(t, (s || (s = o("LSIntEnum"))).ofNumber(1024)) || (e || (e = o("I64"))).equal(t, (s || (s = o("LSIntEnum"))).ofNumber(536870912)) ? "XMA" : "unknown"
    }
    l.MsgType = u, l.getSendToSentAnnotations = c, l.addSendMessageMetadataForInteractionTrace = m, l.addSendMessageMetadataForInteractionTraceWithThreadMetadata = p, l.getMessageTypeFromDisplayedContentType = _
}), 98)