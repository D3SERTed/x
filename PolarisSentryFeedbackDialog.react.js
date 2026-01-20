__d("PolarisSentryFeedbackDialog.react", ["IGWebBloksApp", "PolarisAFADDialog.entrypoint", "PolarisConfirmDialog.react", "PolarisGAMEWriteTimeBlockDialog.entrypoint", "PolarisGenericStrings", "PolarisNavigationStrings", "PolarisReactRedux.react", "PolarisSentryFeedbackActions", "PolarisSentryFeedbackDispatcher", "SentryBlockGAMEEnforcementDialog.react", "WebBloksCallback", "react", "react-compiler-runtime", "useIGDSEntryPointDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useRef,
        m = u.useState,
        p = ["open_bio_takedown_restriction", "open_account_status_home_screen", "open_account_status_game_experience_detail_page", "teen_restricted_domain_learn_more", "teen_restricted_domain_biography_learn_more"],
        _ = function(t) {
            t.modal && t.modal.url && t.modal.action && (t.modal.action === "report_problem" ? t.onReport(t.modal.url) : t.modal.action === "open_request_form" && t.onOpenForm(t.modal.url))
        };

    function f(e) {
        var t = o("react-compiler-runtime").c(29),
            n = e.modal,
            a = e.onConfirm,
            i;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
            onClose: y,
            routeParams: {},
            routeProps: {}
        }, t[0] = i) : i = t[0];
        var l = r("useIGDSEntryPointDialog")(r("PolarisAFADDialog.entrypoint"), i, void 0),
            u = l[0];
        if (!n) return null;
        if (n.action === "open_login_challenges") {
            var c;
            if (t[1] !== n || t[2] !== u) {
                var d = R(n),
                    m = new Map;
                c = u({
                    webBloksParams: d,
                    webBloksProps: m
                }, h, void 0, !0), t[1] = n, t[2] = u, t[3] = c
            } else c = t[3];
            return c
        }
        if (p.includes(n.action)) {
            var f;
            t[4] !== n.action || t[5] !== n.feedback_appeal_label || t[6] !== n.message || t[7] !== n.restriction_enrollment_data || t[8] !== n.title ? (f = {
                feedback_action: n.action,
                feedback_appeal_label: n.feedback_appeal_label,
                feedback_message: n.message,
                feedback_title: n.title,
                restriction_enrollment_data: n.restriction_enrollment_data
            }, t[4] = n.action, t[5] = n.feedback_appeal_label, t[6] = n.message, t[7] = n.restriction_enrollment_data, t[8] = n.title, t[9] = f) : f = t[9];
            var C = f,
                b;
            t[10] === Symbol.for("react.memo_cache_sentinel") ? (b = new Map([
                ["onClickWebCallback", new(o("WebBloksCallback")).WebBloksCallback(null, null, null, g)]
            ]), t[10] = b) : b = t[10];
            var v = b;
            switch (n.action) {
                case "open_bio_takedown_restriction": {
                    var S;
                    return t[11] !== C ? (S = s.jsx(r("IGWebBloksApp"), {
                        appId: "com.bloks.www.instagram.igwb.exp.enforcement.dialog",
                        externalVariables: v,
                        params: C
                    }), t[11] = C, t[12] = S) : S = t[12], S
                }
                case "open_account_status_home_screen":
                case "open_account_status_game_experience_detail_page": {
                    var L;
                    return t[13] !== n ? (L = s.jsx(r("SentryBlockGAMEEnforcementDialog.react"), {
                        modal: n
                    }), t[13] = n, t[14] = L) : L = t[14], L
                }
                case "teen_restricted_domain_learn_more":
                case "teen_restricted_domain_biography_learn_more": {
                    var E;
                    t[15] !== a ? (E = function() {
                        window.open("https://help.instagram.com/652633567266988", "_blank"), a()
                    }, t[15] = a, t[16] = E) : E = t[16];
                    var k;
                    return t[17] !== n.message || t[18] !== n.title || t[19] !== a || t[20] !== E ? (k = s.jsx(r("PolarisConfirmDialog.react"), {
                        body: n.message,
                        cancelLabel: o("PolarisGenericStrings").OK_TEXT,
                        confirmLabel: o("PolarisGenericStrings").LEARN_MORE,
                        onClose: a,
                        onConfirm: E,
                        title: n.title
                    }), t[17] = n.message, t[18] = n.title, t[19] = a, t[20] = E, t[21] = k) : k = t[21], k
                }
            }
        }
        var I;
        t[22] !== e ? (I = function() {
            return _(e)
        }, t[22] = e, t[23] = I) : I = t[23];
        var T;
        return t[24] !== n.message || t[25] !== n.title || t[26] !== a || t[27] !== I ? (T = s.jsx(r("PolarisConfirmDialog.react"), {
            body: n.message,
            cancelLabel: o("PolarisGenericStrings").OK_TEXT,
            confirmLabel: o("PolarisNavigationStrings").REPORT_PROBLEM_TEXT,
            onClose: a,
            onConfirm: I,
            title: n.title
        }), t[24] = n.message, t[25] = n.title, t[26] = a, t[27] = I, t[28] = T) : T = t[28], T
    }

    function g() {
        return window.location.reload()
    }

    function h() {
        var e = r("PolarisSentryFeedbackDispatcher").getInstance();
        e.allowDispatch(), e.dismissSentryFeedback()
    }

    function y() {}

    function C(e) {
        var t = o("react-compiler-runtime").c(10),
            n = m(!1),
            a = n[0],
            i = n[1],
            l = d(!1),
            u;
        t[0] !== e.enforcement_transparency_instance_identifier ? (u = {
            enforcement_transparency_instance_identifier: e.enforcement_transparency_instance_identifier
        }, t[0] = e.enforcement_transparency_instance_identifier, t[1] = u) : u = t[1];
        var p;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (p = {}, t[2] = p) : p = t[2];
        var _;
        t[3] !== u ? (_ = {
            routeParams: u,
            routeProps: p
        }, t[3] = u, t[4] = _) : _ = t[4];
        var g = r("useIGDSEntryPointDialog")(r("PolarisGAMEWriteTimeBlockDialog.entrypoint"), _, "button", b),
            h = g[0],
            y, C;
        if (t[5] !== h ? (y = function() {
                l.current || (l.current = !0, h({
                    onFallbackNeeded: function() {
                        i(!0)
                    }
                }, function() {
                    l.current = !1
                }))
            }, C = [h], t[5] = h, t[6] = y, t[7] = C) : (y = t[6], C = t[7]), c(y, C), a) {
            var v;
            return t[8] !== e.rootProps ? (v = s.jsx(f, babelHelpers.extends({}, e.rootProps)), t[8] = e.rootProps, t[9] = v) : v = t[9], v
        }
        return null
    }

    function b() {
        return s.jsx("div", {})
    }
    b.displayName = b.name + " [from " + i.id + "]";

    function v(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.modal,
            r = n == null ? void 0 : n.enforcement_transparency_instance_identifier;
        if (r != null) {
            var a;
            return t[0] !== r || t[1] !== e ? (a = s.jsx(C, {
                enforcement_transparency_instance_identifier: r,
                rootProps: e
            }), t[0] = r, t[1] = e, t[2] = a) : a = t[2], a
        }
        var i;
        return t[3] !== e ? (i = s.jsx(f, babelHelpers.extends({}, e)), t[3] = e, t[4] = i) : i = t[4], i
    }

    function S(e) {
        return {
            modal: e.sentryFeedback.modal
        }
    }

    function R(e) {
        return {
            feedback_action: e.action,
            feedback_appeal_label: e.feedback_appeal_label,
            feedback_message: e.message,
            feedback_title: e.title,
            restriction_enrollment_data: e.restriction_enrollment_data
        }
    }

    function L(e) {
        return {
            onConfirm: function() {
                return e(o("PolarisSentryFeedbackActions").dismissSentryFeedback())
            },
            onOpenForm: function(n) {
                return e(o("PolarisSentryFeedbackActions").openForm(n))
            },
            onReport: function(n) {
                return e(o("PolarisSentryFeedbackActions").reportProblem(n))
            }
        }
    }
    var E = o("PolarisReactRedux.react").connect(S, L)(v);
    l.default = E
}), 98)