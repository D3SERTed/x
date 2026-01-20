__d("polarisInitServiceWorker", ["fbt", "BrowserPushPubKey", "ExecutionEnvironment", "InstagramODS", "InstagramWebPushInfo", "PolarisMachineID", "PolarisNotificationClientLogger", "PolarisNotificationPermission", "PolarisPushAPI", "PolarisServiceWorkerLoggingParams", "PolarisServiceWorkerTranslations", "PolarisUA", "PolarisVisibility", "Promise", "UserAgent", "gkx", "nullthrows", "polarisLogAction", "qs"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u;

    function c() {
        return o("PolarisUA").isVapidEligible() ? r("gkx")("25359") : !1
    }

    function d() {
        return "navigator" in window
    }

    function m() {
        var e, t = r("UserAgent").isBrowser("Chrome >= 50") && (o("PolarisUA").isDesktop() || r("UserAgent").isPlatform("Android")),
            n = o("PolarisUA").isEdgeChromiumBased() && (o("PolarisUA").isDesktop() || r("UserAgent").isPlatform("Android")),
            a = d() && navigator.serviceWorker != null && "ready" in navigator.serviceWorker && ServiceWorkerRegistration && (o("PolarisUA").isUCBrowser() || o("PolarisUA").isFirefox() || "navigationPreload" in ((e = ServiceWorkerRegistration) == null ? void 0 : e.prototype)),
            i = a && window.PushManager !== void 0 && window.Notification !== void 0 && window.fetch !== void 0 && "showNotification" in ServiceWorkerRegistration.prototype && "getKey" in PushSubscription.prototype;
        return {
            chromeEncryptedPush: t,
            edgeVapidPush: n,
            notifications: i,
            serviceWorker: a
        }
    }

    function p() {
        return (u || (u = r("ExecutionEnvironment"))).canUseDOM && window.Notification && window.Notification.permission === o("PolarisNotificationPermission").NOTIFICATION_PERMISSION.granted
    }

    function _() {
        return Notification && Notification.permission === o("PolarisNotificationPermission").NOTIFICATION_PERMISSION.granted ? (e || (e = n("Promise"))).resolve() : new(e || (e = n("Promise")))(function(e, t) {
            var n = function(a) {
                    return a === o("PolarisNotificationPermission").NOTIFICATION_PERMISSION.granted ? (r("polarisLogAction")("notificationsPromptAllow"), r("InstagramODS").incr("web.notifications.notifications_prompt_allow"), e()) : a === o("PolarisNotificationPermission").NOTIFICATION_PERMISSION.denied ? (r("polarisLogAction")("notificationsPromptDeny"), r("InstagramODS").incr("web.notifications.notifications_prompt_deny"), t()) : (r("polarisLogAction")("notificationsPromptDefer"), r("InstagramODS").incr("web.notifications.notifications_prompt_defer"), t())
                },
                a = Notification.requestPermission(function(e) {
                    a || n(e)
                });
            a && a.then(n)
        })
    }

    function f(t, a) {
        a === void 0 && (a = function() {}), r("InstagramODS").incr("web.notifications.init_push_attempt"), o("PolarisNotificationClientLogger").logNotificationEvent("init_push_attempt", {
            source: t
        });
        var i = m();
        if (!i.notifications) {
            r("InstagramODS").incr("web.notifications.init_push_failed.notif_not_supported"), o("PolarisNotificationClientLogger").logNotificationEvent("init_push_failed", {
                reason: "notif_not_supported",
                source: t
            }), a();
            return
        }
        Notification.permission === o("PolarisNotificationPermission").NOTIFICATION_PERMISSION.default && (r("polarisLogAction")("notificationsPromptShown", {
            source: t
        }), r("InstagramODS").incr("web.notifications.notifications_prompt_shown")), (e || (e = n("Promise"))).all([_(), r("nullthrows")(navigator.serviceWorker).ready]).then(function(e) {
            var n = e[1];
            if (!n) {
                r("InstagramODS").incr("web.notifications.init_push_failed.no_sw_after_permission_acquired"), o("PolarisNotificationClientLogger").logNotificationEvent("init_push_failed", {
                    reason: "no_sw_after_permission_acquired",
                    source: t
                }), a();
                return
            }
            var i = r("BrowserPushPubKey").appServerKey,
                l = i != null && i !== "" && c(),
                s = l && i != null && i !== "" ? {
                    applicationServerKey: i,
                    userVisibleOnly: !0
                } : {
                    userVisibleOnly: !0
                };
            if (l) r("InstagramODS").incr("web.service_worker.encrypted.allowed");
            else {
                r("InstagramODS").incr("web.service_worker.vapid_encryption_unsupported.blocked"), a();
                return
            }
            var u = o("PolarisPushAPI").PUSH_DEVICE.WEB_VAPID;
            o("PolarisNotificationClientLogger").logPushTokenRegistrationEvent(o("PolarisNotificationClientLogger").PushTokenRegistrationEvent.TOKEN_REQUESTED, o("PolarisNotificationClientLogger").PushTokenRegistrationStatus.SUCCESS, u), n.pushManager.subscribe(s).then(function(e) {
                var n;
                (n = o("PolarisNotificationClientLogger")).logNotificationEvent("init_push_subscribed_to_push_manager", {
                    source: t
                }), n.logPushTokenRegistrationEvent(n.PushTokenRegistrationEvent.TOKEN_RESULT_RECEIVED, n.PushTokenRegistrationStatus.SUCCESS, u);
                var r = e.endpoint,
                    i;
                e.toJSON && (i = e.toJSON().keys);
                var l = {
                    mid: o("PolarisMachineID").getMID()
                };
                typeof i == "object" && (l.subscription_keys = JSON.stringify(i));
                var s = r;
                o("PolarisPushAPI").registerPushClient(s, u, l), a()
            }).catch(function(e) {
                var n;
                (n = o("PolarisNotificationClientLogger")).logNotificationErrorEvent("init_push_push_manager_sub_failed", e, {
                    source: t
                }), n.logPushTokenRegistrationEvent(n.PushTokenRegistrationEvent.TOKEN_RESULT_RECEIVED, n.PushTokenRegistrationStatus.FAILURE, u, e.message), a()
            })
        }).catch(function(e) {
            o("PolarisNotificationClientLogger").logNotificationErrorEvent("request_permission_failed", e, {
                source: t
            }), a()
        }), r("PolarisVisibility").addListener(r("PolarisVisibility").VISIBLE, function() {
            d() && navigator.clearAppBadge && navigator.clearAppBadge()
        })
    }

    function g() {
        (u || (u = r("ExecutionEnvironment"))).canUseDOM && window.addEventListener("beforeinstallprompt", function(e) {
            return e.preventDefault(), window.defferedA2HSPrompt = e, !1
        })
    }

    function h(t) {
        var a = m();
        if (a.serviceWorker) {
            var i = C(),
                l = navigator.serviceWorker;
            (e || (e = n("Promise"))).all([o("PolarisServiceWorkerTranslations").storeTranslations({
                pushBody: s._( /*BTDS*/ "You have unseen notifications.")
            }), o("PolarisServiceWorkerLoggingParams").storeLoggingParams()]).then(function() {
                var e;
                r("InstagramODS").incr("web.notifications.sw_reg_cache_store_succeeded"), o("PolarisNotificationClientLogger").logNotificationEvent("sw_reg_cache_store_succeeded");
                var n = t.serviceWorkerUri != null ? t.serviceWorkerUri + "&" + r("qs").stringify(t.uriParams) : "/service-worker-" + i + ".js?" + r("qs").stringify(t);
                return l.register(n, {
                    scope: (e = t.scope) != null ? e : "/",
                    updateViaCache: "all"
                })
            }).then(function(e) {
                r("InstagramODS").incr("web.notifications.sw_reg_success"), o("PolarisNotificationClientLogger").logNotificationEvent("sw_reg_success"), e.addEventListener("updatefound", function() {
                    var t = e.installing;
                    t ? (r("InstagramODS").incr("web.notifications.sw_update_found"), o("PolarisNotificationClientLogger").logNotificationEvent("sw_update_found", {
                        state: t.state
                    }), t.addEventListener("statechange", function(e) {
                        r("InstagramODS").incr("web.notifications.sw_state_changed"), o("PolarisNotificationClientLogger").logNotificationEvent("sw_state_changed", {
                            state: e.target.state
                        })
                    })) : (r("InstagramODS").incr("web.notifications.sw_update_found_no_new_worker"), o("PolarisNotificationClientLogger").logNotificationEvent("sw_update_found_no_new_worker"))
                }), p() ? f("sw_reg") : (r("InstagramODS").incr("web.notifications.sw_reg_no_push_not_granted"), o("PolarisNotificationClientLogger").logNotificationEvent("sw_reg_no_push_not_granted"))
            }).catch(function(e) {
                r("InstagramODS").incr("web.notifications.sw_reg_cache_store_failed"), o("PolarisNotificationClientLogger").logNotificationErrorEvent("sw_reg_cache_store_failed", e)
            })
        } else r("InstagramODS").incr("web.notifications.sw_reg_unsupported"), o("PolarisNotificationClientLogger").logNotificationEvent("sw_reg_unsupported")
    }

    function y() {
        if ((u || (u = r("ExecutionEnvironment"))).canUseDOM && d() && "serviceWorker" in navigator) {
            var e = navigator.serviceWorker;
            e.ready.then(function(e) {
                e.unregister()
            }), window.caches && window.caches.keys && window.caches.delete && window.caches.keys().then(function(e) {
                e.forEach(function(e) {
                    window.caches.delete(e)
                })
            })
        }
    }

    function C() {
        var e = null;
        e = r("InstagramWebPushInfo").frontend_env;
        var t = r("InstagramWebPushInfo").bundle_variant;
        return t && (e += "-" + t), e
    }
    l.hasVapid = c, l.getSupportedFeatures = m, l.initalizePush = f, l.captureInstallPrompt = g, l.register = h, l.unregister = y
}), 226)