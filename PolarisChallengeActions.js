__d("PolarisChallengeActions", ["fbt", "CAAWebLoginLoggingUtils", "PolarisAPILogout", "PolarisChallengeAPI", "PolarisChallengeTypes", "PolarisEncryptionHelper", "PolarisLogger", "PolarisNavigationUtils", "PolarisQueryParams", "PolarisSentryFeedbackActions", "Promise", "asyncToGeneratorRuntime", "polarisGetAppPlatform", "polarisLogAction", "uuidv4"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = ["enc_new_password1", "enc_new_password2", "new_password1", "new_password2"],
        u, c = "instagram://checkpoint/dismiss";

    function d() {
        return {
            requestUUID: r("uuidv4")()
        }
    }

    function m(e, t) {
        return p.apply(this, arguments)
    }

    function p() {
        return p = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, r) {
            if (t == null) return t;
            var a = t.enc_new_password1,
                i = t.enc_new_password2,
                l = t.new_password1,
                s = t.new_password2,
                c = babelHelpers.objectWithoutPropertiesLoose(t, e);
            if (a != null || i != null) return t;
            var d = yield(u || (u = n("Promise"))).all([o("PolarisEncryptionHelper").getEncryptedParam("new_password1", l != null ? l : "", r), o("PolarisEncryptionHelper").getEncryptedParam("new_password2", s != null ? s : "", r)]), m = d[0], p = d[1];
            return Object.freeze(babelHelpers.extends({}, c, m, p))
        }), p.apply(this, arguments)
    }

    function _(e, t) {
        return f.apply(this, arguments)
    }

    function f() {
        return f = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            var n = o("PolarisQueryParams").parseQueryParams(),
                r = n.challenge_node_id,
                a = r ? {
                    challenge_node_id: r
                } : {},
                i = n.next ? {
                    next: n.next
                } : {},
                l = yield m(e, t);
            return babelHelpers.extends({}, l, a, i)
        }), f.apply(this, arguments)
    }

    function g(e, t, a, i) {
        var l = {
            platform: o("polarisGetAppPlatform").getAppPlatform(),
            step: t
        };
        r("polarisLogAction")("proceedChallengeAttempt", l);
        var s = d();
        return (function() {
            var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t) {
                t({
                    type: "PROCEED_CHALLENGE_ATTEMPTED"
                });
                var n = yield _(a != null ? a : {}, s);
                return y(o("PolarisChallengeAPI").proceedChallenge(e, n, s)).then(function(e) {
                    r("polarisLogAction")("proceedChallengeSuccess", l), t({
                        challenge: e,
                        toast: i,
                        type: "PROCEED_CHALLENGE_SUCCEEDED"
                    }), o("PolarisLogger").flushLogs()
                }, function(e) {
                    if (r("polarisLogAction")("proceedChallengeFailure", l), e.response) {
                        var n, a, i, s, u, c, d, m = (n = e.response) == null ? void 0 : n.feedback_title,
                            p = (a = e.response) == null ? void 0 : a.feedback_message,
                            _ = (i = e.response) == null ? void 0 : i.feedback_url,
                            f = (s = e.responseObject) == null ? void 0 : s.feedback_action,
                            g = (u = e.responseObject) == null ? void 0 : u.feedback_appeal_label,
                            h = (c = e.responseObject) == null ? void 0 : c.restriction_enrollment_data,
                            y = (d = e.responseObject) == null ? void 0 : d.enforcement_transparency_instance_identifier;
                        t(o("PolarisSentryFeedbackActions").showSentryFeedback({
                            action: f,
                            enforcement_transparency_instance_identifier: y,
                            feedback_appeal_label: g,
                            message: p,
                            restriction_enrollment_data: h,
                            sourceOfAction: "proceed_challenge",
                            title: m,
                            url: _
                        }))
                    }
                    t({
                        challenge: e.challenge,
                        type: "PROCEED_CHALLENGE_FAILED"
                    }), o("PolarisLogger").flushLogs()
                })
            });
            return function(e) {
                return t.apply(this, arguments)
            }
        })()
    }

    function h(e) {
        if (e === c) {
            var t = o("PolarisQueryParams").parseQueryParams();
            if (t.next !== void 0) {
                o("PolarisNavigationUtils").openURLWithFullPageReload(t.next);
                return
            }
        }
        o("PolarisNavigationUtils").openURLWithFullPageReload(e)
    }

    function y(e) {
        return new(u || (u = n("Promise")))(function(t, n) {
            e.then(function(e) {
                switch (e.type) {
                    case o("PolarisChallengeAPI").CHALLENGE_REDIRECTION:
                        e.cryptedUid && o("CAAWebLoginLoggingUtils").logLoginResult("checkpoint_redirect", "checkpoint", 1, !0, null, null, !1, e.cryptedUid), h(e.location);
                        return
                }
                t(e)
            }, function(e) {
                var t = e.responseObject,
                    r = e.statusCode;
                if (r === 404) {
                    window.location.reload();
                    return
                }
                if (t) {
                    var a = t.challenge || {
                        type: null
                    };
                    if (a.type) switch (a.type) {
                        case o("PolarisChallengeTypes").CHALLENGE: {
                            t.status === "fail" && o("CAAWebLoginLoggingUtils").logLoginResult("checkpoint_redirect", "checkpoint", 1, !1, null, null, !1, null), n({
                                challenge: a
                            });
                            return
                        }
                    }
                    o("CAAWebLoginLoggingUtils").logLoginResult("checkpoint_redirect", "checkpoint", 1, !1, null, null, !1, null);
                    var i = (t == null ? void 0 : t.spam) || !1;
                    if (i) {
                        n({
                            challenge: {
                                type: o("PolarisChallengeTypes").UNKNOWN_CHALLENGE_ERROR
                            },
                            response: t
                        });
                        return
                    }
                }
                if (r === 403) {
                    n({
                        challenge: {
                            message: t.message,
                            type: o("PolarisChallengeTypes").UNKNOWN_CHALLENGE_ERROR
                        }
                    });
                    return
                }
                n({
                    challenge: {
                        message: s._( /*BTDS*/ "Sorry, there was a problem. Please try again."),
                        type: o("PolarisChallengeTypes").UNKNOWN_CHALLENGE_ERROR
                    }
                })
            })
        })
    }

    function C(e) {
        return e.bloksData != null && typeof e.bloksData == "string" && (e.bloksData = JSON.parse(e.bloksData)), {
            challenge: e,
            type: "CHALLENGE_PAGE_LOADED"
        }
    }

    function b() {
        return function() {
            return y(o("PolarisAPILogout").logout("", !1)).then(function() {
                o("PolarisNavigationUtils").openURLWithFullPageReload("/")
            })
        }
    }

    function v(e, t, a, i) {
        var l = {
            platform: o("polarisGetAppPlatform").getAppPlatform()
        };
        r("polarisLogAction")("replayChallengeAttempt", l);
        var u = Date.now();
        if (a != null && u - t < a) {
            var c = s._( /*BTDS*/ "We can only send you a new code every {time between requests in seconds} seconds.", [s._param("time between requests in seconds", t / 1e3)]);
            return r("polarisLogAction")("replayChallengeFailure", l), {
                message: c,
                type: "REPLAY_CHALLENGE_RATE_LIMITED"
            }
        }
        return (function() {
            var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t) {
                return t({
                    type: "REPLAY_CHALLENGE_ATTEMPTED"
                }), y(o("PolarisChallengeAPI").replayChallenge(e, yield _(i != null ? i : {}, d()))).then(function(e) {
                    r("polarisLogAction")("replayChallengeSuccess", l), t({
                        challenge: e,
                        lastReplayTime: Date.now(),
                        type: "REPLAY_CHALLENGE_SUCCEEDED"
                    })
                }, function(e) {
                    if (r("polarisLogAction")("replayChallengeFailure", l), e.response) {
                        var n, a, i, s, u, c, d, m = (n = e.response) == null ? void 0 : n.feedback_title,
                            p = (a = e.response) == null ? void 0 : a.feedback_message,
                            _ = (i = e.response) == null ? void 0 : i.feedback_url,
                            f = (s = e.responseObject) == null ? void 0 : s.feedback_action,
                            g = (u = e.responseObject) == null ? void 0 : u.feedback_appeal_label,
                            h = (c = e.responseObject) == null ? void 0 : c.restriction_enrollment_data,
                            y = (d = e.responseObject) == null ? void 0 : d.enforcement_transparency_instance_identifier;
                        t(o("PolarisSentryFeedbackActions").showSentryFeedback({
                            action: f,
                            enforcement_transparency_instance_identifier: y,
                            feedback_appeal_label: g,
                            message: p,
                            restriction_enrollment_data: h,
                            sourceOfAction: "replay_challenge",
                            title: m,
                            url: _
                        }))
                    }
                    t({
                        challenge: e.challenge,
                        type: "REPLAY_CHALLENGE_FAILED"
                    })
                })
            });
            return function(e) {
                return t.apply(this, arguments)
            }
        })()
    }

    function S(e, t) {
        var a = {
            platform: o("polarisGetAppPlatform").getAppPlatform()
        };
        return r("polarisLogAction")("resetChallengeAttempt", a), (function() {
            var i = n("asyncToGeneratorRuntime").asyncToGenerator(function*(n) {
                return n({
                    type: "RESET_CHALLENGE_ATTEMPTED"
                }), y(o("PolarisChallengeAPI").resetChallenge(e, yield _(t != null ? t : {}, d()))).then(function(e) {
                    r("polarisLogAction")("resetChallengeSuccess", a), n({
                        challenge: e,
                        type: "RESET_CHALLENGE_SUCCEEDED"
                    })
                }, function(e) {
                    if (r("polarisLogAction")("resetChallengeFailure", a), e.response) {
                        var t, i, l, s, u, c, d, m = (t = e.response) == null ? void 0 : t.feedback_title,
                            p = (i = e.response) == null ? void 0 : i.feedback_message,
                            _ = (l = e.response) == null ? void 0 : l.feedback_url,
                            f = (s = e.responseObject) == null ? void 0 : s.feedback_action,
                            g = (u = e.responseObject) == null ? void 0 : u.feedback_appeal_label,
                            h = (c = e.responseObject) == null ? void 0 : c.restriction_enrollment_data,
                            y = (d = e.responseObject) == null ? void 0 : d.enforcement_transparency_instance_identifier;
                        n(o("PolarisSentryFeedbackActions").showSentryFeedback({
                            action: f,
                            enforcement_transparency_instance_identifier: y,
                            feedback_appeal_label: g,
                            message: p,
                            restriction_enrollment_data: h,
                            sourceOfAction: "reset_challenge",
                            title: m,
                            url: _
                        }))
                    }
                    n({
                        challenge: e.challenge,
                        type: "RESET_CHALLENGE_FAILED"
                    })
                })
            });
            return function(e) {
                return i.apply(this, arguments)
            }
        })()
    }

    function R(e, t) {
        var a = {
            platform: o("polarisGetAppPlatform").getAppPlatform()
        };
        return r("polarisLogAction")("rewindChallengeAttempt", a), (function() {
            var i = n("asyncToGeneratorRuntime").asyncToGenerator(function*(n) {
                return n({
                    type: "REWIND_CHALLENGE_ATTEMPTED"
                }), y(o("PolarisChallengeAPI").rewindChallenge(e, yield _(t != null ? t : {}, d()))).then(function(e) {
                    r("polarisLogAction")("rewindChallengeSuccess", a), n({
                        challenge: e,
                        type: "REWIND_CHALLENGE_SUCCEEDED"
                    })
                }, function(e) {
                    if (r("polarisLogAction")("rewindChallengeFailure", a), e.response) {
                        var t, i, l, s, u, c, d, m = (t = e.response) == null ? void 0 : t.feedback_title,
                            p = (i = e.response) == null ? void 0 : i.feedback_message,
                            _ = (l = e.response) == null ? void 0 : l.feedback_url,
                            f = (s = e.responseObject) == null ? void 0 : s.feedback_action,
                            g = (u = e.responseObject) == null ? void 0 : u.feedback_appeal_label,
                            h = (c = e.responseObject) == null ? void 0 : c.restriction_enrollment_data,
                            y = (d = e.responseObject) == null ? void 0 : d.enforcement_transparency_instance_identifier;
                        n(o("PolarisSentryFeedbackActions").showSentryFeedback({
                            action: f,
                            enforcement_transparency_instance_identifier: y,
                            feedback_appeal_label: g,
                            message: p,
                            restriction_enrollment_data: h,
                            sourceOfAction: "rewind_challenge",
                            title: m,
                            url: _
                        }))
                    }
                    n({
                        challenge: e.challenge,
                        type: "REWIND_CHALLENGE_FAILED"
                    })
                })
            });
            return function(e) {
                return i.apply(this, arguments)
            }
        })()
    }
    l.proceedChallenge = g, l.dismissChallenge = h, l.challengePageLoaded = C, l.logout = b, l.replayChallenge = v, l.resetChallenge = S, l.rewindChallenge = R
}), 226)