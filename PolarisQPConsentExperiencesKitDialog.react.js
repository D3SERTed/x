__d("PolarisQPConsentExperiencesKitDialog.react", ["BaseModal.react", "ConsentTemplateActionCallbacksContext", "ConsentTemplateConsentExperienceIDContext", "ConsentTemplateFlow.type", "ConsentTemplateFlowContext", "ConsentTemplateGeneralizedConsentLoggingContext", "ConsentTemplatePromptScreen.react", "ConsentTemplateSurfaceContext", "react", "react-compiler-runtime", "useConsentTemplatePromptHistory"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useState;

    function m(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.currentConsentPrompt,
            a = e.surface,
            i;
        return t[0] !== n || t[1] !== a ? (i = s.jsx(r("ConsentTemplatePromptScreen.react"), {
            currentConsentPrompt: n,
            surface: a
        }), t[0] = n, t[1] = a, t[2] = i) : i = t[2], i
    }

    function p(e) {
        var t = o("react-compiler-runtime").c(21),
            n = e.onDismissButtonClick,
            a = e.parameters,
            i = e.promotionId,
            l = d(!1),
            u = l[0],
            c = l[1],
            p;
        if (t[0] !== a || t[1] !== i) {
            var f, g, h;
            p = (f = (g = a == null || (h = a.find(_)) == null ? void 0 : h.value) != null ? g : i) != null ? f : "consent_experience_kit_ig", t[0] = a, t[1] = i, t[2] = p
        } else p = t[2];
        var y = p,
            C = r("useConsentTemplatePromptHistory")(o("ConsentTemplateFlow.type").ConsentTemplateFlow.UOOM),
            b = C.currentConsentPrompt,
            v = C.popConsentPrompt,
            S = C.pushConsentPrompt,
            R;
        t[3] !== n ? (R = function() {
            c(!0), n && n()
        }, t[3] = n, t[4] = R) : R = t[4];
        var L = R,
            E;
        t[5] !== L ? (E = function() {
            L()
        }, t[5] = L, t[6] = E) : E = t[6];
        var k = E;
        if (u || !b) return null;
        var I;
        t[7] !== b ? (I = s.jsx(m, {
            currentConsentPrompt: b,
            surface: "instagram_web"
        }), t[7] = b, t[8] = I) : I = t[8];
        var T;
        t[9] !== b || t[10] !== k || t[11] !== v || t[12] !== S || t[13] !== I ? (T = s.jsx(o("ConsentTemplateSurfaceContext").ConsentTemplateSurfaceContextProvider, {
            surface: "instagram_web",
            children: s.jsx(o("ConsentTemplateFlowContext").ConsentTemplateFlowContextProvider, {
                flow: o("ConsentTemplateFlow.type").ConsentTemplateFlow.UOOM,
                children: s.jsx(o("ConsentTemplateActionCallbacksContext").ConsentTemplateActionCallbacksProvider, {
                    currentConsentPrompt: b,
                    onCloseDialog: k,
                    popConsentPrompt: v,
                    pushConsentPrompt: S,
                    children: I
                })
            })
        }), t[9] = b, t[10] = k, t[11] = v, t[12] = S, t[13] = I, t[14] = T) : T = t[14];
        var D;
        t[15] !== y || t[16] !== T ? (D = s.jsx(o("ConsentTemplateGeneralizedConsentLoggingContext").ConsentTemplateGeneralizedConsentLoggingContextProvider, {
            gclExperienceID: y,
            gclSource: "quick_promotion",
            gclTarget: "templates_cek",
            children: T
        }), t[15] = y, t[16] = T, t[17] = D) : D = t[17];
        var x;
        return t[18] !== y || t[19] !== D ? (x = s.jsx(r("BaseModal.react"), {
            stackingBehavior: "above-nav",
            children: s.jsx(o("ConsentTemplateConsentExperienceIDContext").ConsentTemplateConsentExperienceIDContextProvider, {
                consentExperienceID: y,
                children: D
            })
        }), t[18] = y, t[19] = D, t[20] = x) : x = t[20], x
    }

    function _(e) {
        return e.key === "consent_experience_id"
    }
    l.default = p
}), 98)