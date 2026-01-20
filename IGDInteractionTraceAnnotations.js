__d("IGDInteractionTraceAnnotations", ["I64", "IGDInstamadilloUtils", "IGDRouteProvider.react", "IGDThreadTTLCUtils", "Int64Hooks", "InteractionTracing", "LSIntEnum", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = (e || (e = o("react"))).useEffect;

    function d(e) {
        return babelHelpers.extends({}, o("IGDThreadTTLCUtils").getTTLCBooleanAnnotations(e), {
            is_dm: o("IGDInstamadilloUtils").isIGDDisappearingModeEnabled(e),
            is_instamadillo: o("IGDInstamadilloUtils").isInstamadilloTransportEnabled(e),
            is_instamadillo_tlc: o("IGDInstamadilloUtils").isInstamadilloCutover(e)
        })
    }

    function m(e, t) {
        var n, r = o("IGDInstamadilloUtils").isInstamadilloCutover(e),
            a = o("IGDInstamadilloUtils").isInstamadilloTransportEnabled(e),
            i = o("IGDInstamadilloUtils").isIGDDisappearingModeEnabled(e);
        t.addAnnotationBoolean("is_instamadillo", a), t.addAnnotationBoolean("is_instamadillo_tlc", r), t.addAnnotationBoolean("is_dm", i), t.addAnnotationBoolean("is_instamadillo_ttlc", (n = o("IGDThreadTTLCUtils")).isIGDTTLCEnabledForThread(e)), t.addAnnotationBoolean("is_instamadillo_ttlc_audio", n.isInstamadilloTTLCAudioEnabled(e)), t.addAnnotationBoolean("is_instamadillo_ttlc_clip", n.isInstamadilloTTLCClipEnabled(e)), t.addAnnotationBoolean("is_instamadillo_ttlc_generic_xma", n.isInstamadilloTTLCGenericXmaEnabled(e)), t.addAnnotationBoolean("is_instamadillo_ttlc_image", n.isInstamadilloTTLCImageEnabled(e)), t.addAnnotationBoolean("is_instamadillo_ttlc_link", n.isInstamadilloTTLCLinkEnabled(e)), t.addAnnotationBoolean("is_instamadillo_ttlc_media_share", n.isInstamadilloTTLCMediaShareEnabled(e)), t.addAnnotationBoolean("is_instamadillo_ttlc_profile", n.isInstamadilloTTLCProfileEnabled(e)), t.addAnnotationBoolean("is_instamadillo_ttlc_reel_share", n.isInstamadilloTTLCReelShareEnabled(e)), t.addAnnotationBoolean("is_instamadillo_ttlc_story_share", n.isInstamadilloTTLCStoryShareEnabled(e)), t.addAnnotationBoolean("is_instamadillo_ttlc_text", n.isInstamadilloTTLCTextEnabled(e)), t.addAnnotationBoolean("is_instamadillo_ttlc_video", n.isInstamadilloTTLCVideoEnabled(e))
    }

    function p(e) {
        var t = o("react-compiler-runtime").c(3),
            n, a;
        t[0] !== e ? (n = function() {
            r("InteractionTracing").getPendingInteractions().forEach(function(t) {
                m(e, t)
            })
        }, a = [e], t[0] = e, t[1] = n, t[2] = a) : (n = t[1], a = t[2]), o("Int64Hooks").useEffectInt64(n, a)
    }
    var _ = new Set;

    function f(e) {
        var t = o("react-compiler-runtime").c(7),
            n;
        t[0] !== e.consistentThreadFbid || t[1] !== e.threadKey || t[2] !== e.threadSubtype || t[3] !== e.threadType ? (n = function() {
            var t = (s || (s = o("I64"))).to_string(e.threadKey);
            return r("InteractionTracing").getPendingInteractions().forEach(function(n) {
                var r = _.has(t);
                n.addAnnotationBoolean("is_thread_visited", r), n.addAnnotation("thread_key", (s || (s = o("I64"))).to_string(e.threadKey)), e.consistentThreadFbid != null && n.addAnnotation("consistent_thread_fbid", (s || (s = o("I64"))).to_string(e.consistentThreadFbid)), n.addAnnotationInt("thread_type", (u || (u = o("LSIntEnum"))).toNumber(e.threadType)), e.threadSubtype != null && n.addAnnotation("thread_subtype", (s || (s = o("I64"))).to_string(e.threadSubtype))
            }), (function() {
                _.add(t)
            })
        }, t[0] = e.consistentThreadFbid, t[1] = e.threadKey, t[2] = e.threadSubtype, t[3] = e.threadType, t[4] = n) : n = t[4];
        var a;
        t[5] !== e ? (a = [e], t[5] = e, t[6] = a) : a = t[6], o("Int64Hooks").useEffectInt64(n, a)
    }

    function g() {
        var e = o("react-compiler-runtime").c(3),
            t = o("IGDRouteProvider.react").useThreadKeyFromCurrentRoute(),
            n, a;
        e[0] !== t ? (n = function() {
            r("InteractionTracing").getPendingInteractions().forEach(function(e) {
                if (t == null) {
                    e.addAnnotationInt("rendered_direct_null_state", 1), e.addAnnotationInt("has_thread_key", 0);
                    return
                }
                e.addAnnotationInt("has_thread_key", 1), e.addAnnotationInt("rendered_direct_null_state", 0)
            })
        }, a = [t], e[0] = t, e[1] = n, e[2] = a) : (n = e[1], a = e[2]), c(n, a)
    }
    l.getInstamadilloBooleanAnnotations = d, l.addInstamadilloAnnotationsToInteractionTrace = m, l.useAddInstamadilloAnnotationsToInteractionTraces = p, l.useAddThreadAnnotationToInteractionTraces = f, l.useAddThreadRouteAnnotations = g
}), 98)