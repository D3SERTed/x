__d("IGDThreadTTLCUtils", ["IGDInstamadilloUtils", "InstagramMediaProductTypeName", "LSThreadBitOffset", "ZenonRTWebBrowserFeatureSupport", "gkx", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = [225, 235, 226, 227, 228, 229, 230, 231, 232, 233, 234, 236];

    function s(e, t) {
        return e == null || o("IGDInstamadilloUtils").isIGDDisappearingModeEnabled(e) || !r("qex")._("954") ? !1 : o("LSThreadBitOffset").has(t, e)
    }

    function u(e) {
        return s(e, 225)
    }

    function c(e) {
        return !r("gkx")("2400") || !o("ZenonRTWebBrowserFeatureSupport").isInsertableStreamsSupported() ? !1 : s(e, 235)
    }

    function d(e) {
        return s(e, 226)
    }

    function m(e) {
        return s(e, 227)
    }

    function p(e) {
        return s(e, 228)
    }

    function _(e) {
        return s(e, 229)
    }

    function f(e) {
        return s(e, 230)
    }

    function g(e) {
        return s(e, 231)
    }

    function h(e) {
        return s(e, 232)
    }

    function y(e) {
        return s(e, 233)
    }

    function C(e) {
        return s(e, 234)
    }

    function b(e) {
        return s(e, 236)
    }

    function v(e) {
        return e == null || o("IGDInstamadilloUtils").isIGDDisappearingModeEnabled(e) || !r("qex")._("954") ? !1 : S(e)
    }

    function S(t) {
        return t == null ? !1 : e.some(function(e) {
            return o("LSThreadBitOffset").has(e, t)
        })
    }

    function R(e, t) {
        var n = e.isDisappearingModeSettingOn,
            o = e.isTTLCClipEnabled,
            a = e.isTTLCGenericXMAShareEnabled,
            i = e.isTTLCMediaShareEnabled,
            l = e.isTTLCStoryShareEnabled,
            s = r("InstagramMediaProductTypeName").cast(t);
        if (s == null || n || !r("qex")._("954")) return !1;
        switch (s) {
            case "feed":
            case "carousel_container":
            case "ad":
                return i;
            case "clips":
                return o;
            case "story":
                return l;
            case "live":
                return a;
            default:
                return !1
        }
    }

    function L(e) {
        return new Map([
            ["Text", u(e)],
            ["Clip", d(e)],
            ["Reel Share", m(e)],
            ["Media Share", p(e)],
            ["Story Share", _(e)],
            ["Link", f(e)],
            ["Generic XMA", g(e)],
            ["Profile", b(e)],
            ["Image", h(e)],
            ["Video", y(e)],
            ["Audio", C(e)],
            ["Gif/Sticker/Avatar", void 0],
            ["Raven", void 0],
            ["Media Collection", void 0],
            ["Calling", c(e)],
            ["Rest of Message Types", void 0]
        ])
    }

    function E(e) {
        return {
            is_instamadillo_ttlc: String(v(e)),
            is_instamadillo_ttlc_audio: String(C(e)),
            is_instamadillo_ttlc_clip: String(d(e)),
            is_instamadillo_ttlc_generic_xma: String(g(e)),
            is_instamadillo_ttlc_image: String(h(e)),
            is_instamadillo_ttlc_link: String(f(e)),
            is_instamadillo_ttlc_media_share: String(p(e)),
            is_instamadillo_ttlc_profile: String(b(e)),
            is_instamadillo_ttlc_reel_share: String(m(e)),
            is_instamadillo_ttlc_story_share: String(_(e)),
            is_instamadillo_ttlc_text: String(u(e)),
            is_instamadillo_ttlc_video: String(y(e))
        }
    }

    function k(e) {
        return {
            is_instamadillo_ttlc: v(e),
            is_instamadillo_ttlc_audio: C(e),
            is_instamadillo_ttlc_clip: d(e),
            is_instamadillo_ttlc_generic_xma: g(e),
            is_instamadillo_ttlc_image: h(e),
            is_instamadillo_ttlc_link: f(e),
            is_instamadillo_ttlc_media_share: p(e),
            is_instamadillo_ttlc_profile: b(e),
            is_instamadillo_ttlc_reel_share: m(e),
            is_instamadillo_ttlc_story_share: _(e),
            is_instamadillo_ttlc_text: u(e),
            is_instamadillo_ttlc_video: y(e)
        }
    }

    function I(e, t) {
        if (e == null) return !1;
        switch (e.__typename) {
            case "XMSGIgReceiverFetchXmaFeedFetchParams":
                return p(t);
            case "XMSGIgReceiverFetchXmaProfileFetchParams":
                return g(t);
            case "XMSGIgReceiverFetchXmaClipFetchParams":
                return d(t);
            default:
                return !1
        }
    }

    function T(e) {
        return e == null ? !1 : o("LSThreadBitOffset").has(261, e)
    }
    l.isInstamadilloTTLCTextEnabled = u, l.isInstamadilloTTLCCallingEnabled = c, l.isInstamadilloTTLCClipEnabled = d, l.isInstamadilloTTLCReelShareEnabled = m, l.isInstamadilloTTLCMediaShareEnabled = p, l.isInstamadilloTTLCStoryShareEnabled = _, l.isInstamadilloTTLCLinkEnabled = f, l.isInstamadilloTTLCGenericXmaEnabled = g, l.isInstamadilloTTLCImageEnabled = h, l.isInstamadilloTTLCVideoEnabled = y, l.isInstamadilloTTLCAudioEnabled = C, l.isInstamadilloTTLCProfileEnabled = b, l.isIGDTTLCEnabledForThread = v, l.threadHasInstamadilloTTLCCapability = S, l.isIGDTTLCEnabledForIGDCandidate = R, l.getTtlcMessageTypeMap = L, l.getTTLCLoggingExtraData = E, l.getTTLCBooleanAnnotations = k, l.isXmaReceiverFetchTTLCEnabled = I, l.isInstamadilloOptionalE2EE = T
}), 98)