__d("ConsentInteractionsLogger", ["ConsentInteractionsFlowAcceptFalcoEvent", "ConsentInteractionsFlowDenyFalcoEvent", "ConsentInteractionsFlowDismissFalcoEvent", "ConsentInteractionsFlowStartFalcoEvent", "ConsentInteractionsLinkOpenFalcoEvent", "ConsentInteractionsPromptAcceptFalcoEvent", "ConsentInteractionsPromptBackFalcoEvent", "ConsentInteractionsPromptContinueFalcoEvent", "ConsentInteractionsPromptDenyFalcoEvent", "ConsentInteractionsPromptDismissFalcoEvent", "ConsentInteractionsPromptImpressionFalcoEvent", "ExecutionEnvironment", "WebStorage", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s;

    function u() {
        var t = "consent_interactions_experience_id",
            n = (e || (e = r("WebStorage"))).getSessionStorage(),
            o = n == null ? void 0 : n.getItem(t);
        return o == null && (o = r("uuidv4")(), n == null || n.setItem(t, o)), o
    }

    function c() {
        if ((s || (s = r("ExecutionEnvironment"))).canUseDOM && typeof window != "undefined") {
            var e = window.location.hostname;
            if (e === "instagram.com" || e.endsWith(".instagram.com")) return "instagram_web";
            if (e === "messenger.com" || e.endsWith(".messenger.com")) return "messenger_dot_com";
            if (e === "web.whatsapp.com" || e.endsWith(".web.whatsapp.com")) return "whatsapp_web";
            if (e === "threads.net" || e.endsWith(".threads.net")) return "barcelona_web";
            if (e === "meta.com" || e.endsWith(".meta.com")) return "meta_dot_com";
            if (e === "meta.ai" || e.endsWith(".meta.ai")) return "meta_ai_web";
            if (e === "facebook.com" || e.endsWith(".facebook.com")) return "facebook_comet"
        }
        return "facebook_comet"
    }

    function d() {
        if ((s || (s = r("ExecutionEnvironment"))).canUseDOM && typeof window != "undefined") {
            var e = window.location.hostname;
            if (e.includes("instagram.com")) return "Instagram"
        }
        return "Facebook"
    }

    function m(e) {
        var t = e.config_enum,
            n = e.flow_category,
            r = e.flow_name,
            o = e.owner,
            a = e.product_data,
            i = e.surface,
            l = e.user_id,
            s = {
                prompt_type: 1
            },
            m = l != null ? l : "0";
        return {
            config_enum: t,
            event_data: s,
            experience_id: u(),
            flow_category: n,
            flow_name: r,
            owner: o,
            product_data: a != null ? a : null,
            source: "consent_experiences_kit",
            surface: i != null ? i : c(),
            universe: d(),
            user_fbid: m,
            user_id: m
        }
    }

    function p(e) {
        r("ConsentInteractionsPromptImpressionFalcoEvent").log(function() {
            return m(e)
        })
    }

    function _(e) {
        r("ConsentInteractionsPromptAcceptFalcoEvent").log(function() {
            return m(e)
        })
    }

    function f(e) {
        var t = m(e);
        r("ConsentInteractionsFlowStartFalcoEvent").log(function() {
            return {
                config_enum: t.config_enum,
                event_data: {},
                experience_id: t.experience_id,
                flow_category: t.flow_category,
                flow_name: t.flow_name,
                owner: t.owner,
                product_data: t.product_data,
                source: t.source,
                surface: t.surface,
                universe: t.universe,
                user_fbid: t.user_fbid,
                user_id: t.user_id
            }
        })
    }

    function g(e) {
        r("ConsentInteractionsPromptDenyFalcoEvent").log(function() {
            return m(e)
        })
    }

    function h(e) {
        r("ConsentInteractionsPromptDismissFalcoEvent").log(function() {
            return m(e)
        })
    }

    function y(e) {
        var t = m(e);
        r("ConsentInteractionsFlowDenyFalcoEvent").log(function() {
            return {
                config_enum: t.config_enum,
                event_data: {},
                experience_id: t.experience_id,
                flow_category: t.flow_category,
                flow_name: t.flow_name,
                owner: t.owner,
                product_data: t.product_data,
                source: t.source,
                surface: t.surface,
                universe: t.universe,
                user_fbid: t.user_fbid,
                user_id: t.user_id
            }
        })
    }

    function C(e) {
        var t = m(e);
        r("ConsentInteractionsFlowAcceptFalcoEvent").log(function() {
            return {
                config_enum: t.config_enum,
                event_data: {},
                experience_id: t.experience_id,
                flow_category: t.flow_category,
                flow_name: t.flow_name,
                owner: t.owner,
                product_data: t.product_data,
                source: t.source,
                surface: t.surface,
                universe: t.universe,
                user_fbid: t.user_fbid,
                user_id: t.user_id
            }
        })
    }

    function b(e) {
        var t = m(e);
        r("ConsentInteractionsFlowDismissFalcoEvent").log(function() {
            return {
                config_enum: t.config_enum,
                event_data: {},
                experience_id: t.experience_id,
                flow_category: t.flow_category,
                flow_name: t.flow_name,
                owner: t.owner,
                product_data: t.product_data,
                source: t.source,
                surface: t.surface,
                universe: t.universe,
                user_fbid: t.user_fbid,
                user_id: t.user_id
            }
        })
    }

    function v(e) {
        r("ConsentInteractionsPromptBackFalcoEvent").log(function() {
            return m(e)
        })
    }

    function S(e) {
        r("ConsentInteractionsPromptContinueFalcoEvent").log(function() {
            return m(e)
        })
    }

    function R(e, t) {
        var n = m(e);
        r("ConsentInteractionsLinkOpenFalcoEvent").log(function() {
            return {
                config_enum: n.config_enum,
                event_data: {
                    url: t
                },
                experience_id: n.experience_id,
                flow_category: n.flow_category,
                flow_name: n.flow_name,
                owner: n.owner,
                product_data: n.product_data,
                source: n.source,
                surface: n.surface,
                universe: n.universe,
                user_fbid: n.user_fbid,
                user_id: n.user_id
            }
        })
    }
    l.logImpression = p, l.logAccept = _, l.logFlowStart = f, l.logDeny = g, l.logDismiss = h, l.logDenyFlow = y, l.logAcceptFlow = C, l.logDismissFlow = b, l.logBack = v, l.logContinue = S, l.logLinkOpen = R
}), 98)