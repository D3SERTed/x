__d("PolarisInstajax", ["BDHeaderConfig", "FBLogger", "InstagramSEOCrawlBot", "InstagramWebPushInfo", "PolarisConfig", "PolarisCookies", "PolarisEncryptionKeysStore", "PolarisInstajaxRequestHeader", "PolarisIsLoggedIn", "PolarisLinkBuilder", "PolarisMachineID", "PolarisRoutes", "PolarisSentryFeedbackDispatcher", "PolarisWWWClaim", "Promise", "WebBloksVersioningID", "WebSession", "browserHistory_DO_NOT_USE", "dangerous_DO_NOT_USE_buildIGRequestUrl", "getErrorSafe", "handleFeatureLimitRestrictionError", "handleRateLimitRedirectError", "isIGAPIUrl", "justknobx", "polarisIsInternalURIString", "polarisReferrerFormatter", "polarisShouldSendCSRFTokenForRequest", "qex", "qwest", "usePolarisRleRedirectLogin"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["alwaysPassCsrfTokenToSameOrigin", "alwaysPassCsrfToken", "headers", "omitLanguageParam", "omitHeaders", "preloadable", "urlErrorFormatter", "sendBloksVersioningID"],
        s, u = 6e4,
        c = 1,
        d = !1;
    if ("XMLHttpRequest" in window) {
        var m = XMLHttpRequest.prototype.setRequestHeader;
        XMLHttpRequest.prototype.setRequestHeader = function() {
            d || m.apply(this, arguments)
        }
    }
    var p = function(t, n, r, a) {
        var e, i;
        this.name = "AjaxError";
        var l = o("polarisReferrerFormatter").sanitizeReferrer(a),
            s;
        try {
            s = JSON.parse(r || "")
        } catch (e) {
            s = null
        }
        this.message = ((e = s) == null ? void 0 : e.message) || "", typeof this.message == "string" && (this.message = o("polarisReferrerFormatter").sanitizeErrorStack(this.message)), this.stack = new Error().stack, this.framesToPop = 1, this.networkError = t, this.statusCode = n, this.responseText = r, this.responseObject = s, this.errorType = (i = s) == null ? void 0 : i.error_type, this.url = l
    };
    p.prototype = new Error;
    var _ = [o("PolarisRoutes").DATA_DOWNLOAD_REQUEST_PATH_CONFIRM];

    function f(e) {
        var t = window.location.pathname;
        for (var n of _)
            if (t.includes(n)) return null;
        var r;
        try {
            e && (r = JSON.parse(e.responseText))
        } catch (e) {}
        if (r && typeof r == "object") {
            var o = r,
                a = o.checkpoint_url,
                i = o.redirect_url,
                l;
            if (typeof a == "string" ? l = a : typeof i == "string" && (l = i), l) return l
        }
        return null
    }

    function g(e) {
        try {
            if (e.message === "feedback_required" && r("PolarisSentryFeedbackDispatcher").getInstance().dispatchSentryFeedbackResponse({
                    enforcement_transparency_instance_identifier: e.enforcement_transparency_instance_identifier,
                    feedback_action: e.feedback_action,
                    feedback_appeal_label: e.feedback_appeal_label,
                    feedback_message: e.feedback_message,
                    feedback_title: e.feedback_title,
                    feedback_url: e.feedback_url,
                    message: e.message,
                    restriction_enrollment_data: e.restriction_enrollment_data
                }), e.is_restriction_transparency_enabled) return r("handleFeatureLimitRestrictionError")(e.feedback_title, e.feedback_message, e.restriction_transparency_url), !0
        } catch (e) {
            r("FBLogger")("ig_web").warn("Error handling feature limit restriction.")
        }
        return !1
    }

    function h(e) {
        try {
            if (e.status === 401 && o("browserHistory_DO_NOT_USE").browserHistory.location.pathname !== o("PolarisRoutes").LOGIN_PATH && !o("PolarisConfig").isLoggedOutFRXEligible() && !r("InstagramSEOCrawlBot").is_allowlisted_crawl_bot) {
                var t = JSON.parse(e.responseText);
                if (t != null && typeof t == "object" && t.require_login === !0 && t.igweb_rollout === !0) {
                    var n = o("usePolarisRleRedirectLogin").shouldShowRateLimitRedirectErrorPage();
                    if (n) return r("handleRateLimitRedirectError")(o("browserHistory_DO_NOT_USE").browserHistory), !1;
                    var a = o("browserHistory_DO_NOT_USE").getCometRouterDispatcher();
                    if (a != null) return a.go(o("PolarisLinkBuilder").buildLoginLink(o("browserHistory_DO_NOT_USE").browserHistory.location.pathname, {
                        source: "omni_redirect"
                    }), {
                        replace: !0
                    }), !0
                }
            }
        } catch (e) {}
        return !1
    }

    function y(e) {
        return new(s || (s = n("Promise")))(function(t, n) {
            e.then(function(e, n) {
                t([e, n])
            }).catch(function(e, t, r) {
                n([e, t, r])
            })
        })
    }

    function C() {
        var e = window.location.search,
            t;
        return e && (t = e.match(/[?&](hl|locale)=([-\w]+)(&.+)?$/)) ? t[2] : ""
    }

    function b(e, t) {
        return e
    }

    function v(e, t, n) {
        var a, i = n || {},
            l = i.alwaysPassCsrfTokenToSameOrigin,
            s = l === void 0 ? !1 : l,
            u = i.alwaysPassCsrfToken,
            c = u === void 0 ? !1 : u,
            d = i.headers,
            m = d === void 0 ? {} : d,
            p = i.omitHeaders,
            _ = p === void 0 ? [] : p,
            f = i.sendBloksVersioningID,
            g = r("isIGAPIUrl")(t),
            h = babelHelpers.extends({}, m);
        if (o("PolarisCookies").needsToConfirmCookies()) {
            var y = o("PolarisMachineID").getMID();
            y && (h[r("PolarisInstajaxRequestHeader").MachineId] = y)
        }
        if (c || r("polarisShouldSendCSRFTokenForRequest")(e, t, s)) {
            var C;
            h[r("PolarisInstajaxRequestHeader").CSRFToken] = (C = n == null ? void 0 : n.CSRFToken) != null ? C : o("PolarisConfig").getCSRFToken()
        }
        e !== "GET" && (h[r("PolarisInstajaxRequestHeader").Ajax] = r("InstagramWebPushInfo").rollout_hash), h[r("PolarisInstajaxRequestHeader").AppId] = (a = n == null ? void 0 : n.appId) != null ? a : o("PolarisConfig").getIGAppID(), h[r("PolarisInstajaxRequestHeader").ASBDId] = o("BDHeaderConfig").ASBD_ID, f === !0 && r("justknobx")._("1126") && (h[r("PolarisInstajaxRequestHeader").BloksVersionId] = o("WebBloksVersioningID").versioningID);
        var b = r("polarisIsInternalURIString")(t);
        (b || g) && (h[r("PolarisInstajaxRequestHeader").WWWClaim] = o("PolarisWWWClaim").getWWWClaim() || "0"), (b || g) && o("PolarisConfig").sendDeviceIdHeader() && (h[r("PolarisInstajaxRequestHeader").DeviceId] = o("PolarisConfig").getDeviceId());
        var v = o("WebSession").getId();
        return v && (h[r("PolarisInstajaxRequestHeader").WebSessionId] = v), _.forEach(function(e) {
            delete h[e]
        }), h
    }

    function S(e, t) {
        var n = r("dangerous_DO_NOT_USE_buildIGRequestUrl")(e);
        if (!t) {
            var o = C();
            if (o) {
                var a = n.indexOf("?") !== -1;
                n += (a ? "&" : "?") + "hl=" + o
            }
        }
        if (window.location.href.includes("cm_j=eu_accept")) {
            var i = n.indexOf("?") !== -1;
            n += (i ? "&" : "?") + "cm_j=eu_accept"
        }
        if (window.location.href.includes("ig_3p_controls=on")) {
            var l = n.indexOf("?") !== -1;
            n += (l ? "&" : "?") + "ig_3p_controls=on"
        }
        return n
    }

    function R(t, a, i, l, m) {
        var _ = l || {},
            y = _.alwaysPassCsrfTokenToSameOrigin,
            C = y === void 0 ? !1 : y,
            R = _.alwaysPassCsrfToken,
            k = R === void 0 ? !1 : R,
            I = _.headers,
            T = I === void 0 ? {} : I,
            D = _.omitLanguageParam,
            x = D === void 0 ? !1 : D,
            $ = _.omitHeaders,
            P = $ === void 0 ? [] : $,
            N = _.preloadable,
            M = N === void 0 ? !1 : N,
            w = _.urlErrorFormatter,
            A = w === void 0 ? b : w,
            F = _.sendBloksVersioningID,
            O = babelHelpers.objectWithoutPropertiesLoose(_, e),
            B = S(a, x),
            W = v(t, B, l),
            q = r("isIGAPIUrl")(B),
            U = r("polarisIsInternalURIString")(B),
            V = babelHelpers.extends({
                cache: !0,
                headers: W,
                timeout: u
            }, O);
        q && (V.withCredentials = !0);
        var H = n("qwest"),
            G = t === "GET" || t === "HEAD" ? c : 0,
            z = function() {
                M && t === "GET" && (d = !0);
                var e = H.map(t, B, i, V, m);
                return M && t === "GET" && (d = !1), e
            };
        return E(z, G).then(function(e) {
            var t = e[0],
                n = e[1];
            if (!P.includes(r("PolarisInstajaxRequestHeader").WWWClaim) && U) {
                var a = t.getResponseHeader("x-ig-set-www-claim");
                a && a !== o("PolarisWWWClaim").getWWWClaim() && o("PolarisWWWClaim").setWWWClaim(a), L(t)
            }
            return typeof n == "object" && n != null ? babelHelpers.extends({
                statusCode: t != null ? t.status : null
            }, n) : n
        }).catch(function(e) {
            var a = e[0],
                l = e[1],
                u = e[2];
            if (g(u)) return new(s || (s = n("Promise")))(function() {
                return null
            });
            if (h(l)) return new(s || (s = n("Promise")))(function() {
                return null
            });
            var c = t.toUpperCase() === "GET",
                d = o("PolarisIsLoggedIn").isLoggedIn(),
                m = !1;
            if (d && c && (m = r("qex")._("3472") === !0), t.toUpperCase() !== "GET" || m) {
                var _ = f(l);
                if (_) return window.top.location.href = _, new(s || (s = n("Promise")))(function() {
                    return null
                })
            }
            return U && L(l), (s || (s = n("Promise"))).reject(new p(l && l.statusText, l && l.status, l && l.responseText, A(B, i)))
        })
    }

    function L(e) {
        var t, n = "IG-Set-Password-Encryption-Web-Key-Id",
            r = "IG-Set-Password-Encryption-Web-Key-Version",
            a = "IG-Set-Password-Encryption-Web-Pub-Key",
            i = (t = e.getAllResponseHeaders == null ? void 0 : e.getAllResponseHeaders()) != null ? t : "",
            l = i.includes(n) && i.includes(r) && i.includes(a);
        if (l) {
            var s = e.getResponseHeader(n),
                u = e.getResponseHeader(r),
                c = e.getResponseHeader(a);
            s && c && u && o("PolarisEncryptionKeysStore").setEncryptionKeys(s, c, u)
        }
    }

    function E(e, t) {
        var o;
        try {
            o = e()
        } catch (o) {
            if (t - 1 > 0) return E(e, t - 1);
            var a = r("getErrorSafe")(o);
            return (s || (s = n("Promise"))).reject(["", {
                responseText: "",
                status: 0,
                statusText: a.toString()
            }])
        }
        return y(o).catch(function(r) {
            return t - 1 > 0 ? E(e, t - 1) : (s || (s = n("Promise"))).reject(r)
        })
    }

    function k(e, t, n, r) {
        return R("GET", e, t, n, r)
    }

    function I(e, t, n, r) {
        return R("POST", e, t, n, r)
    }
    var T = k,
        D = I;
    l.GENERIC_TIMEOUT_60 = u, l.AjaxError = p, l.map = R, l.get_UNTYPED = T, l.post_UNTYPED = D
}), 98)