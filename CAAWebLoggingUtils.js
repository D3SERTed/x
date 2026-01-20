__d("CAAWebLoggingUtils", ["CAAWebAccessFlowVersionSingleton", "CAAWebEventRequestIdSingleton", "CAAWebWaterfallIdSingleton", "CaaAccountRecoveryClientEventsFbFalcoEvent", "CaaAccountRecoveryClientEventsIgFalcoEvent", "CaaAccountRecoveryClientEventsRlFalcoEvent", "CaaAcquisitionClientEventsRlFalcoEvent", "CaaAcquisitionClientFbEventFalcoEvent", "CaaAcquisitionClientIgEventFalcoEvent", "CaaAymhClientEventsFbFalcoEvent", "CaaAymhClientEventsIgFalcoEvent", "CaaAymhClientEventsRlFalcoEvent", "CaaLoginClientEventsFbMsgrFalcoEvent", "CaaLoginClientEventsIgFalcoEvent", "CaaLoginClientEventsRlFalcoEvent", "PolarisSiteData", "PolarisUA", "gkx", "objectEntries", "qex", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ntp_source_platform", "state"],
        s = ["ntp_source_platform", "state"],
        u = ["exception_category", "state"],
        c, d, m = (c = r("qex")._("501")) != null ? c : !1,
        p = (d = r("qex")._("2004")) != null ? d : !1;

    function _(t, n) {
        var o, a = t.account_recovery_params,
            i = t.acquisition_client_params,
            l = t.aymh_params,
            s = t.login_params,
            u = n.access_flow_version != null ? n.access_flow_version : null,
            c = babelHelpers.extends({}, n, {
                access_flow_version: u,
                event: n.event,
                event_category: n.event_category,
                event_flow: n.event_flow,
                event_step: n.event_step,
                extra_client_data: T((o = n.extra_client_data) != null ? o : {}),
                ig_did_override: r("PolarisSiteData").device_id,
                ig_mid_override: r("PolarisSiteData").machine_id
            });
        if (a != null) r("CaaAccountRecoveryClientEventsIgFalcoEvent").logImmediately(function() {
            return {
                account_recovery_params: a,
                core: c
            }
        });
        else if (s != null) {
            var d = m ? r("CaaLoginClientEventsIgFalcoEvent").log : r("CaaLoginClientEventsIgFalcoEvent").logImmediately;
            d(function() {
                return {
                    core: c,
                    login_params: s
                }
            })
        } else if (i != null) {
            var _ = i.ntp_source_platform,
                f = i.state,
                g = babelHelpers.objectWithoutPropertiesLoose(i, e),
                h = p ? r("CaaAcquisitionClientIgEventFalcoEvent").log : r("CaaAcquisitionClientIgEventFalcoEvent").logImmediately;
            h(function() {
                return {
                    acquisition_client_params: babelHelpers.extends({}, g, {
                        state: f == null ? null : f
                    }),
                    core: c
                }
            })
        } else l != null && r("CaaAymhClientEventsIgFalcoEvent").logImmediately(function() {
            return {
                aymh_params: l,
                core: c
            }
        })
    }

    function f(e, t) {
        var n, o = e.account_recovery_params,
            a = e.acquisition_client_params,
            i = e.aymh_params,
            l = e.login_params,
            u = t.access_flow_version != null ? t.access_flow_version : null,
            c = babelHelpers.extends({}, t, {
                access_flow_version: u,
                event: t.event,
                event_category: t.event_category,
                event_flow: t.event_flow,
                event_step: t.event_step,
                extra_client_data: T((n = t.extra_client_data) != null ? n : {})
            });
        if (o != null) r("CaaAccountRecoveryClientEventsFbFalcoEvent").logImmediately(function() {
            return {
                account_recovery_params: o,
                core: c
            }
        });
        else if (l != null) r("CaaLoginClientEventsFbMsgrFalcoEvent").logImmediately(function() {
            return {
                core: c,
                login_params: l
            }
        });
        else if (a != null) {
            var d = a.ntp_source_platform,
                m = a.state,
                p = babelHelpers.objectWithoutPropertiesLoose(a, s);
            r("CaaAcquisitionClientFbEventFalcoEvent").logImmediately(function() {
                return {
                    acquisition_client_params: babelHelpers.extends({}, p, {
                        state: m == null ? null : m
                    }),
                    core: c
                }
            })
        } else i != null && r("CaaAymhClientEventsFbFalcoEvent").logImmediately(function() {
            return {
                aymh_params: i,
                core: c
            }
        })
    }

    function g(e, t) {
        var n, o = e.account_recovery_params,
            a = e.acquisition_client_params,
            i = e.aymh_params,
            l = e.login_params,
            s = t.access_flow_version != null ? t.access_flow_version : null,
            c = babelHelpers.extends({}, t, {
                access_flow_version: s,
                event: t.event,
                event_category: t.event_category,
                event_flow: t.event_flow,
                event_step: t.event_step,
                extra_client_data: T((n = t.extra_client_data) != null ? n : {})
            });
        if (o != null) r("CaaAccountRecoveryClientEventsRlFalcoEvent").logCritical(function() {
            return {
                account_recovery_params: o,
                core: c
            }
        });
        else if (l != null) r("CaaLoginClientEventsRlFalcoEvent").logCritical(function() {
            return {
                core: c,
                login_params: l
            }
        });
        else if (a != null) {
            var d = a.exception_category,
                m = a.state,
                p = babelHelpers.objectWithoutPropertiesLoose(a, u);
            r("CaaAcquisitionClientEventsRlFalcoEvent").logCritical(function() {
                var e;
                return {
                    acquisition_client_params: babelHelpers.extends({}, p, {
                        state: D(m, (e = t.extra_client_data) == null ? void 0 : e.error_code)
                    }),
                    core: c
                }
            })
        } else i != null && r("CaaAymhClientEventsRlFalcoEvent").logCritical(function() {
            return {
                aymh_params: i,
                core: c
            }
        })
    }

    function h(e, t) {
        var n = y(e.core_logging_data, t);
        t === 0 ? f(e, n) : t === 1 ? _(e, n) : t === 4 && g(e, n)
    }

    function y(e, t) {
        var n = r("CAAWebWaterfallIdSingleton").getWaterfallID();
        return n === void 0 && (n = r("uuidv4")(), r("CAAWebWaterfallIdSingleton").setWaterfallID(n)), e.waterfall_id = n, e.event_request_id = r("CAAWebEventRequestIdSingleton").getEventRequestID(), C(), e.access_flow_version == null && (t === 4 ? e.access_flow_version = "pre_mt_behavior" : e.access_flow_version = r("CAAWebAccessFlowVersionSingleton").getAccessFlowVersion()), e
    }

    function C() {
        if (r("CAAWebAccessFlowVersionSingleton").getAccessFlowVersion() === "LEGACY_FLOW") {
            var e, t, n, o, a, i, l, s = (e = r("qex")._("324")) != null ? e : !1,
                u = (t = r("qex")._("1250")) != null ? t : !1,
                c = (n = r("qex")._("80")) != null ? n : !1,
                d = (o = r("qex")._("1003")) != null ? o : !1,
                m = (a = r("gkx")("235")) != null ? a : !1,
                p = (i = r("gkx")("8772")) != null ? i : !1,
                _ = (l = r("gkx")("16965")) != null ? l : !1;
            s || d || m ? r("CAAWebAccessFlowVersionSingleton").setAccessFlowVersion("F3_FLOW") : u || c ? r("CAAWebAccessFlowVersionSingleton").setAccessFlowVersion("F2_FLOW") : p || _ ? r("CAAWebAccessFlowVersionSingleton").setAccessFlowVersion("LEGACY_FLOW") : r("CAAWebAccessFlowVersionSingleton").setAccessFlowVersion("F2_FLOW")
        }
    }

    function b(e) {
        var t = {
                event: "redirection_to_checkpoint",
                event_category: "checkpoint",
                event_flow: "checkpoint",
                event_step: "checkpoint_redirect",
                extra_client_data: {
                    login_source: e
                }
            },
            n = {
                core_logging_data: t,
                login_params: {}
            };
        h(n, 1)
    }

    function v(e) {
        if (o("PolarisUA").isMobile()) {
            var t = r("gkx")("6708") || r("gkx")("6181");
            if (t) {
                var n = {
                        event: e,
                        event_category: "spi",
                        event_flow: "logged_out_login_spi",
                        event_step: "home_page"
                    },
                    a = {
                        core_logging_data: n,
                        login_params: {}
                    };
                h(a, 1)
            }
        }
    }

    function S(e, t) {
        if (!o("PolarisUA").isMobile()) {
            var n = {
                    event: e,
                    event_category: "spi",
                    event_flow: "logged_out_login_spi",
                    event_step: "home_page"
                },
                r = {
                    core_logging_data: n,
                    login_params: {}
                };
            h(r, t)
        }
    }

    function R(e, t) {
        var n = {
            core_logging_data: e,
            login_params: {}
        };
        h(n, t)
    }

    function L(e, t) {
        t === void 0 && (t = null);
        var n = {
            event: e,
            event_category: "ig_mweb_client_sync_to_server",
            event_flow: "aymh",
            event_step: "ig_mweb_client_sync_to_server",
            extra_client_data: t
        };
        E(n, 1)
    }

    function E(e, t) {
        var n = {
            aymh_params: {},
            core_logging_data: e
        };
        h(n, t)
    }

    function k(e, t, n) {
        var r = {
            account_recovery_params: t,
            core_logging_data: e
        };
        h(r, n)
    }

    function I(e, t, n) {
        var r = {
            acquisition_client_params: t,
            core_logging_data: e
        };
        h(r, n)
    }

    function T(e) {
        return Object.fromEntries(r("objectEntries")(e != null ? e : {}).map(function(e) {
            var t = e[0],
                n = e[1];
            return [t, n]
        }))
    }

    function D(e, t) {
        return e == null ? null : e === "error_code" ? t : e
    }
    l.setAccessFlowVersionSingleton = C, l.logmWebCheckpointedEvent = b, l.logMWebLoginSPIEvent = v, l.logWebLoginSPIEvent = S, l.logLoginEvent = R, l.logIGmWebAymhClientSyncEvent = L, l.logAymhEvent = E, l.logArEvent = k, l.logRegEvent = I
}), 98)