__d("PolarisBoostObjectiveUtils", ["$InternalEnum", "IGDSRadioButton.react", "PolarisBoostGatingUtils", "PolarisBoostMessagingAppsSelectionStrings", "PolarisBoostObjectiveScreenStrings", "gkx", "justknobx", "qex", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = r("react")),
        u = ["ctwa_intent_in_biography_caption", "ctwa_intent_in_media_caption", "ctwa_intent_in_photo_ocr", "existing_ctx_maa", "whatsapp_logo_intent_in_photo_ocr"],
        c = ["less_than_1k_followers_pv", "first_time_advertisers_pv"],
        d = ["existing_ctx_maa", "high_vbts", "intent_in_biography", "intent_in_media_caption", "messaging_tools_user"],
        m = "LEARN_MORE",
        p = "SHOP_NOW",
        _ = "GET_OFFER",
        f = "WATCH_MORE",
        g = "CONTACT_US",
        h = "SIGN_UP",
        y = "BOOK_NOW",
        C = "CHECK_AVAILABILITY",
        b = "ORDER_NOW",
        v = "VIEW_PRODUCT",
        S = "INSTAGRAM_MESSAGE",
        R = "VIEW_INSTAGRAM_PROFILE",
        L = "OUTCOME_SALES",
        E = "WEBSITE_CLICK",
        k = "WEBSITE_CLICK_LPV",
        I = "PROFILE_VISITS",
        T = "DIRECT_MESSAGE",
        D = "MULTI_DESTINATION_MESSAGE",
        x = "DIRECT_MESSAGE_PURCHASES",
        $ = "DIRECT_MESSAGE_LEADS",
        P = "WHATSAPP_MESSAGE",
        N = "WHATSAPP_MESSAGE_PURCHASES",
        M = "WHATSAPP_MESSAGE_LEADS",
        w = "AUTOMATIC_PROFILE_VISITS_COMBO",
        A = "AUTOMATIC_DIRECT_MESSAGE_COMBO",
        F = "INSTAGRAM",
        O = "WHATSAPP",
        B = n("$InternalEnum")({
            PURCHASES: "Purchases",
            CONVERSATIONS: "Conversations",
            LEADS: "Leads"
        });

    function W(e, t) {
        return e === I || e === E || e === k || e === L || e === T || e === x || e === $ || t === !0 && e === N || t === !0 && e === P || e === A || e === w
    }

    function q(e, t) {
        switch (e) {
            case E:
                return [m, p, f, g, h].includes(t);
            case I:
                return t === R;
            case T:
            case x:
            case $:
                return U(t);
            case N:
            case P:
            case M:
                return V(t);
            case D:
                return H(t)
        }
        return !1
    }

    function U(e) {
        return [S, g, m, y, C, b, v].includes(e)
    }

    function V(e) {
        return [P, g, m, y, C, b].includes(e)
    }

    function H(e) {
        return [P, g, m, y, C, b].includes(e)
    }

    function G(e) {
        return [T, P, N, M, x, $, D].includes(e)
    }

    function z(e) {
        return e === T || e === x || e === $
    }

    function j(e) {
        return e === P || e === N || e === M
    }

    function K(e) {
        return e === D
    }

    function Q(e, t) {
        return t == null || z(e) && !U(t) || j(e) && !V(t) || K(e) && !H(t) ? j(e) || K(e) ? "WHATSAPP_MESSAGE" : "INSTAGRAM_MESSAGE" : t
    }

    function X(e, t, n, r) {
        var o = ie() ? D : t != null ? t : P;
        return n == null ? r === "" ? e != null ? e : T : r !== "" && !ie() ? t != null ? t : P : o : z(n) && (e === $ || e === x) ? e != null ? e : n : n === D && !ie() ? P : n
    }

    function Y(e, t, n, r) {
        var o = G(e) ? e : t;
        return o === "WHATSAPP_MESSAGE" && (n !== !0 || r === "") && (o = null), o
    }

    function J(e, t) {
        return e != null && t != null && q(e, t) ? t : null
    }

    function Z(e) {
        switch (e) {
            case "DIRECT_MESSAGE":
            case "DIRECT_MESSAGE_PURCHASES":
            case "DIRECT_MESSAGE_LEADS":
                return "INSTAGRAM_MESSAGE";
            case "WHATSAPP_MESSAGE_PURCHASES":
            case "WHATSAPP_MESSAGE":
                return "WHATSAPP_MESSAGE"
        }
    }

    function ee(e, t, n, o, a, i, l) {
        if (n || o) return null;
        if (l === "ig_boost_on_web_ctd_mamba_upsell") return T;
        if (l === "ig_boost_on_web_ctwa_upsell") return P;
        if (r("justknobx")._("2866") && e === "PROFILE_VISITS" && t != null && c.includes(t)) return e;
        var s = null;
        return z(e) ? t != null && d.includes(t) && (s = e) : e === "WHATSAPP_MESSAGE" && a && i !== "" && t != null && u.includes(t) && (s = "WHATSAPP_MESSAGE"), s
    }

    function te(e, t) {
        var n = ["VIEW_PRODUCT"],
            r = ["CONTACT_US", "LEARN_MORE", "BOOK_NOW", "CHECK_AVAILABILITY", "ORDER_NOW"];
        return j(e) ? r.unshift("WHATSAPP_MESSAGE") : z(e) && r.unshift("INSTAGRAM_MESSAGE"), t && z(e) ? n.concat(r) : r
    }

    function ne(e, t) {
        var n = e.is_ig_lead_optimization_eligible,
            a = e.is_ig_purchase_optimization_eligible,
            i = e.is_wa_lead_optimization_eligible,
            l = e.is_wa_purchase_optimization_eligible,
            u = [s.jsx(r("IGDSRadioButton.react"), {
                label: o("PolarisBoostMessagingAppsSelectionStrings").MESSAGING_APP_INSTAGRAM_CONVERSATIONS_PERFORMANCE_OPTION,
                radioAlignment: "end",
                testid: void 0,
                value: B.CONVERSATIONS
            }, B.CONVERSATIONS)];
        return (a && z(t) || l && j(t)) && u.push(s.jsx(r("IGDSRadioButton.react"), {
            label: o("PolarisBoostMessagingAppsSelectionStrings").MESSAGING_APP_INSTAGRAM_PURCHASE_PERFORMANCE_OPTION,
            radioAlignment: "end",
            testid: void 0,
            value: B.PURCHASES
        }, B.PURCHASES)), (n && z(t) || i && j(t)) && u.push(s.jsx(r("IGDSRadioButton.react"), {
            label: o("PolarisBoostMessagingAppsSelectionStrings").MESSAGING_APP_INSTAGRAM_LEADS_PERFORMANCE_OPTION,
            radioAlignment: "end",
            testid: void 0,
            value: B.LEADS
        }, B.LEADS)), u
    }

    function re(e) {
        switch (e) {
            case "DIRECT_MESSAGE_PURCHASES":
                return x;
            case "DIRECT_MESSAGE_LEADS":
                return $;
            case "WHATSAPP_MESSAGE_PURCHASES":
                return N;
            case "WHATSAPP_MESSAGE_LEADS":
                return M;
            case "WHATSAPP_MESSAGE":
                return P;
            case "MULTI_DESTINATION_MESSAGE":
                return D;
            default:
                return T
        }
    }

    function oe(e, t) {
        var n = [s.jsx(r("IGDSRadioButton.react"), {
                label: o("PolarisBoostObjectiveScreenStrings").OBJECTIVE_SCREEN_CTA_VIEW_PRODUCT,
                radioAlignment: "end",
                value: v
            }, v)],
            a = [s.jsx(r("IGDSRadioButton.react"), {
                label: j(e) && o("PolarisBoostGatingUtils").isEligibleForBoostCTWACTAFixes() ? o("PolarisBoostObjectiveScreenStrings").OBJECTIVE_SCREEN_CTA_CHAT_ON_WHATSAPP : o("PolarisBoostObjectiveScreenStrings").OBJECTIVE_SCREEN_CTA_SEND_MESSAGE,
                radioAlignment: "end",
                testid: void 0,
                value: j(e) || K(e) ? P : S
            }, j(e) || K(e) ? P : S), s.jsx(r("IGDSRadioButton.react"), {
                label: o("PolarisBoostObjectiveScreenStrings").OBJECTIVE_SCREEN_CTA_CONTACT_US,
                radioAlignment: "end",
                testid: void 0,
                value: g
            }, g), s.jsx(r("IGDSRadioButton.react"), {
                label: o("PolarisBoostObjectiveScreenStrings").OBJECTIVE_SCREEN_CTA_LEARN_MORE,
                radioAlignment: "end",
                testid: void 0,
                value: m
            }, m), s.jsx(r("IGDSRadioButton.react"), {
                label: o("PolarisBoostObjectiveScreenStrings").OBJECTIVE_SCREEN_CTA_BOOK_NOW,
                radioAlignment: "end",
                testid: void 0,
                value: y
            }, y), s.jsx(r("IGDSRadioButton.react"), {
                label: o("PolarisBoostObjectiveScreenStrings").OBJECTIVE_SCREEN_CTA_CHECK_AVAILABILITY,
                radioAlignment: "end",
                testid: void 0,
                value: C
            }, C), s.jsx(r("IGDSRadioButton.react"), {
                label: o("PolarisBoostObjectiveScreenStrings").OBJECTIVE_SCREEN_CTA_ORDER_NOW,
                radioAlignment: "end",
                testid: void 0,
                value: b
            }, b)];
        return t && z(e) ? n.concat(a) : a
    }

    function ae(e) {
        return e && r("gkx")("5143") && r("gkx")("6858")
    }

    function ie() {
        return r("gkx")("16522") && r("qex")._("4971")
    }

    function le(e) {
        return e === "ENGAGEMENT" ? "engagement" : e === "IG_MESSAGES" ? "ig_messages" : e === "NO_PREFERENCE" ? "no_preference" : e === "PROFILE_VISITS_AND_FOLLOWS" ? "profile_visits_and_follows" : (e == null, null)
    }

    function se(e) {
        return e === "engagement" ? "ENGAGEMENT" : e === "ig_messages" ? "IG_MESSAGES" : e === "no_preference" ? "NO_PREFERENCE" : e === "profile_visits_and_follows" ? "PROFILE_VISITS_AND_FOLLOWS" : e == null ? null : (function() {
            throw Error("Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " + e)
        })()
    }

    function ue(e) {
        switch (e) {
            case "ig_messages":
                return A;
            case "engagement":
            case "profile_visits_and_follows":
            case "no_preference":
            default:
                return w
        }
    }

    function ce(e) {
        return e === A ? S : R
    }
    var de = function(t) {
        return t === A || t === w
    };

    function me(e, t) {
        return e.some(function(e) {
            return t.includes(e)
        })
    }

    function pe(e) {
        return r("justknobx")._("3595") ? e.includes(L) : !0
    }
    l.LEARN_MORE = m, l.SHOP_NOW = p, l.GET_OFFER = _, l.WATCH_MORE = f, l.CONTACT_US = g, l.SIGN_UP = h, l.BOOK_NOW = y, l.CHECK_AVAILABILITY = C, l.ORDER_NOW = b, l.VIEW_PRODUCT = v, l.INSTAGRAM_MESSAGE = S, l.VIEW_INSTAGRAM_PROFILE = R, l.OUTCOME_SALES = L, l.WEBSITE_CLICK = E, l.WEBSITE_CLICK_LPV = k, l.PROFILE_VISITS = I, l.DIRECT_MESSAGE = T, l.MULTI_DESTINATION_MESSAGE = D, l.DIRECT_MESSAGE_PURCHASES = x, l.DIRECT_MESSAGE_LEADS = $, l.WHATSAPP_MESSAGE = P, l.WHATSAPP_MESSAGE_PURCHASES = N, l.WHATSAPP_MESSAGE_LEADS = M, l.AUTOMATIC_PROFILE_VISITS_COMBO = w, l.AUTOMATIC_DIRECT_MESSAGE_COMBO = A, l.INSTAGRAM = F, l.WHATSAPP = O, l.MessagingPerformanceGoal = B, l.getIsWebSupportedObjective = W, l.isCTAValid = q, l.isMessagingObjective = G, l.isInstagramMessagingObjective = z, l.isWhatsAppMessagingObjective = j, l.isMultiDestinationMessagingObjective = K, l.getDefaultMessagingCTA = Q, l.getDefaultMessagingGoal = X, l.getMessagingToolSelected = Y, l.getSelectedMessagingCTA = J, l.getMessagingCTAFromObjective = Z, l.getRecommendedDestination = ee, l.getMessagingCTAs = te, l.getMessagingPerformanceGoalList = ne, l.stringToMessagingGoal = re, l.getMessagingCTAList = oe, l.getMultiDestinationEligibility = ae, l.isMAMBAMultiDestinationDefaulting = ie, l.convertXFBIGBoostGoalPreferenceToIGBoostGoalPreference = le, l.convertIGBoostGoalPreferenceToXFBIGBoostGoalPreference = se, l.getAutomaticObjectiveGoalFromAutomationPreference = ue, l.getAutomaticObjectiveCTAFromAutomaticObjectiveGoal = ce, l.isCombinedObjective = de, l.getIsObjectiveEligible = me, l.getIsSalesObjectiveEligible = pe
}), 98)