__d("sdk.UIServer", ["Log", "QueryString", "UrlMap", "createObjectFrom", "flattenObject", "guid", "insertIframe", "resolveURI", "sdk.Auth", "sdk.Auth.LoginStatus", "sdk.Content", "sdk.DOM", "sdk.Dialog", "sdk.Event", "sdk.Extensions", "sdk.Frictionless", "sdk.LoggingUtils", "sdk.Native", "sdk.Popup", "sdk.RPC", "sdk.Runtime", "sdk.UA", "sdk.XD", "sdk.api", "sdk.fbt", "sdk.feature", "sdk.getContextType", "sdk.modFeatureCheck", "sdk.openMessenger"], function(e, t, n, r, o, a, i) {
    var l = {
        transform: function(t) {
            return t.params.display === "touch" && h.canIframe(t.params) && window.postMessage ? (t.params.channel = h._xdChannelHandler(t.id, "parent"), n("sdk.UA").nativeApp() || (t.params.in_iframe = 1), t) : h.genericTransform(t)
        },
        getXdRelation: function(t) {
            var e = t.display;
            return e === "touch" && window.postMessage && t.in_iframe ? "parent" : h.getXdRelation(t)
        }
    };

    function s(e) {
        return h.isOAuth(e) && r("sdk.Extensions").supportsDialog("oauth")
    }

    function u(e) {
        return h.isOAuth(e) && (e.is_account_link === !0 || e.is_account_link === "true") && r("sdk.Extensions").supportsDialog("accountLink")
    }

    function m(e) {
        if (!n("sdk.Runtime").getClientID()) {
            r("Log").error("FB.login() called before FB.init().");
            return
        }
        if (n("sdk.Auth").getAuthResponse() && !e.params.scope && !e.params.asset_scope && !e.params.auth_type) {
            e.params.plugin_prepare || (r("Log").error("FB.login() called when user is already connected."), e.cb && (e == null || e.cb({
                status: n("sdk.Runtime").getLoginStatus(),
                authResponse: n("sdk.Auth").getAuthResponse()
            })));
            return
        }
        var t = e.cb,
            o = e.id;
        delete e.cb, e && e.params && !e.params.logger_id && (e.params.logger_id = n("guid")()), e && e.params && !e.params.cbt && (e.params.cbt = Date.now()), (e.params.fx_app === "instagram" || e.params.fx_app === "ig_single") && !e.params.scope && (e.params.scope = "public_profile");
        var a = e.params.auth_type;
        a = a && c(a, "includes", !0, "reauthenticate");
        var i = {
            token: !0,
            signed_request: !0,
            graph_domain: !0
        };
        return i = Object.keys(c("Object", "assign", !1, e.params.response_type ? n("createObjectFrom")(e.params.response_type.split(",")) : {}, i)).join(","), e.params.display === "async" ? (c("Object", "assign", !1, e.params, {
            client_id: n("sdk.Runtime").getClientID(),
            origin: n("sdk.getContextType")(),
            response_type: i,
            domain: location.hostname
        }), e.cb = n("sdk.Auth").xdResponseWrapper(t, n("sdk.Auth").getAuthResponse(), "permissions.oauth", e.params)) : (a && h._xdNextHandler(function(e) {
            t({
                authResponse: null,
                status: "not_authorized"
            })
        }, o, e.params.plugin_prepare ? "opener.parent" : "opener", !0), c("Object", "assign", !1, e.params, {
            client_id: n("sdk.Runtime").getClientID(),
            redirect_uri: n("resolveURI")(h.xdHandler(t, o, e.params.plugin_prepare ? "opener.parent" : "opener", n("sdk.Auth").getAuthResponse(), "permissions.oauth", !a, e.params)),
            origin: n("sdk.getContextType")(),
            response_type: i,
            domain: location.hostname
        })), o = e.params && e.params.tp && e.params.tp !== "unspecified", !e.params.plugin_prepare && !o && r("sdk.LoggingUtils").logEvent(e.params.logger_id, r("sdk.LoggingUtils").logEventName.loginStart, {
            cbt_delta: 0
        }), e
    }
    e = {
        "stream.share": {
            size: {
                width: 670,
                height: 340
            },
            url: "sharer.php",
            transform: function(t) {
                return t.params.u || (t.params.u = window.location.toString()), t.params.display = "popup", t
            }
        },
        gaming_friendfinder: {
            url: "gaming/me/friendfinder/",
            transform: function(t) {
                if (!n("sdk.Runtime").getClientID()) {
                    r("Log").error("FriendFinder called before FB.init().");
                    return
                }
                return t.url += n("sdk.Runtime").getClientID(), t.size = {
                    width: 400,
                    height: 800
                }, t
            }
        },
        gaming_media_library: {
            url: "gaming/me/media_asset/",
            transform: function(t) {
                return t.url += t.params.media_id, t.size = {
                    width: 400,
                    height: 800
                }, t
            }
        },
        apprequests: {
            transform: function(t) {
                return t = l.transform(t), t.size = {
                    width: 445,
                    height: 635
                }, t.params.display = "popup", t.params.in_iframe = !1, t.params.frictionless = n("sdk.Frictionless") && n("sdk.Frictionless")._useFrictionless, t.params.frictionless && (n("sdk.Frictionless").isAllowed(t.params.to) && (t.hideLoader = !0), t.cb = n("sdk.Frictionless")._processRequestResponse(t.cb, t.hideLoader)), t.closeIcon = !1, t
            },
            getXdRelation: l.getXdRelation
        },
        "permissions.oauth": {
            url: "dialog/oauth",
            size: {
                width: n("sdk.UA").mobile() ? null : 600,
                height: n("sdk.UA").mobile() ? null : 679
            },
            transform: function(t) {
                return m(t)
            }
        },
        "permissions.ig_oauth": {
            url: "oauth/authorize",
            size: {
                width: n("sdk.UA").mobile() ? null : 600,
                height: n("sdk.UA").mobile() ? null : 679
            },
            transform: function(t) {
                return m(t)
            }
        },
        photo_picker: {
            url: "dialog/photo_picker",
            size: {
                width: n("sdk.UA").mobile() ? null : 600,
                height: n("sdk.UA").mobile() ? null : 679
            },
            transform: function(t) {
                if (!n("sdk.Runtime").getClientID()) {
                    r("Log").error("Photo Picker was called before FB.init().");
                    return
                }
                var e = t.cb,
                    o = t.id;
                return delete t.cb, c("Object", "assign", !1, t.params, {
                    client_id: n("sdk.Runtime").getClientID(),
                    redirect_uri: n("resolveURI")(h.xdHandlerPhotoPicker(e, o, t.params.plugin_prepare ? "opener.parent" : "opener", "photo_picker", t.params)),
                    origin: n("sdk.getContextType")(),
                    domain: location.hostname
                }), t
            }
        },
        "auth.logout": {
            transform: function(t) {
                n("sdk.Runtime").getClientID() ? n("sdk.Auth").getAuthResponse() ? n("sdk.Auth").logout(t.cb) : r("Log").error("FB.logout() called without an access token.") : r("Log").error("FB.logout() called before calling FB.init().")
            }
        },
        "login.status": {
            transform: function(t) {
                n("sdk.Auth.LoginStatus").getLoginStatus(t.cb)
            }
        },
        pay: {
            size: {
                width: 555,
                height: 120
            },
            connectDisplay: "popup"
        },
        live_broadcast: {
            transform: function(t) {
                return t.params.phase === "create" && (t.size = {
                    width: 480,
                    height: 280
                }), t.params.phase === "publish" && (t.size = {
                    width: 772,
                    height: 540
                }), t
            },
            require_access_token: !0
        },
        boost: {
            transform: function(t) {
                return t.size = {
                    width: 960,
                    height: 760
                }, t.params.display = "popup", t
            }
        },
        share_referral: {
            size: {
                width: 482,
                height: 725
            }
        }
    };
    var p = {},
        _ = 0;

    function f(e, t) {
        return p[t] = !0,
            function(n) {
                delete p[t], e(n)
            }
    }

    function g(e) {
        var t = e.method.toLowerCase();
        return t === "pay" && e.display === "async"
    }
    var h = {
        Methods: e,
        _oauthMethodNameSet: new Set(["permissions.oauth", "permissions.request", "permissions.ig_oauth"]),
        _loadedNodes: {},
        _defaultCb: {},
        _resultToken: '"xxRESULTTOKENxx"',
        _popupInterval: null,
        genericTransform: function(t) {
            return (t.params.display == "dialog" || t.params.display == "iframe") && c("Object", "assign", !1, t.params, {
                display: "iframe",
                channel: h._xdChannelHandler(t.id, "parent.parent")
            }, !0), t
        },
        isOAuth: function(t) {
            return h._oauthMethodNameSet.has(t.method) || t.method == "oauth"
        },
        checkOauthDisplay: function(t) {
            var e = t.scope || t.perms || n("sdk.Runtime").getScope();
            return e ? "popup" : t.display
        },
        prepareCall: function(t, o) {
            var e = t.method.toLowerCase(),
                a = Object.prototype.hasOwnProperty.call(h.Methods, e) ? d.extends({}, h.Methods[e]) : {},
                i = t.id || n("guid")(),
                l = !0;
            if (c("Object", "assign", !1, t, {
                    app_id: n("sdk.Runtime").getClientID(),
                    locale: n("sdk.Runtime").getLocale(),
                    sdk: "joey",
                    access_token: l && n("sdk.Runtime").getAccessToken() || void 0
                }), t.display = h.getDisplayMode(a, t), a.url || (a.url = "dialog/" + e), (a.url == "dialog/oauth" || a.url == "dialog/permissions.request") && (t.display == "iframe" || t.display == "touch" && t.in_iframe) && (t.display = h.checkOauthDisplay(t)), a.url == "dialog/oauth") {
                if (_ >= ((l = n("sdk.feature")("max_oauth_dialog_retries", 100)) != null ? l : 100)) {
                    r("Log").error("Your request to oauth has exceeded the rate limit, please try again later");
                    return
                }
                _++
            }
            if (t.display == "popup" && !a.require_access_token && delete t.access_token, n("sdk.Runtime").getIsVersioned() && a.url.substring(0, 7) === "dialog/" && (l = t.version || n("sdk.Runtime").getVersion(), l != null && l !== "" && l !== "null" && (a.url = l + "/" + a.url)), g(t)) {
                if (p[e]) {
                    l = 'Dialog "' + e + '" is trying to run more than once.', r("Log").warn(l), o({
                        error_code: -100,
                        error_message: l
                    });
                    return
                }
                o = f(o, e)
            }
            if (l = {
                    cb: o,
                    id: i,
                    size: a.size || h.getDefaultSize(),
                    url: r("UrlMap").resolve(t.fx_app === "instagram" || t.fx_app === "ig_single" ? "www_instagram" : t.display == "touch" ? "m" : "www") + "/" + a.url,
                    params: t,
                    name: e,
                    dialog: n("sdk.Dialog").newInstance(i, t.display)
                }, o = a.transform ? a.transform : h.genericTransform, !(o && (l = o(l), !l))) return t.display === "touch" && t.in_iframe && (l.params.parent_height = window.innerHeight), e = a.getXdRelation || h.getXdRelation, o = e(l.params), !(l.id in h._defaultCb) && !("next" in l.params) && !("redirect_uri" in l.params) && (l.params.next = h._xdResult(l.cb, l.id, o, !0)), (o === "parent" || o === "opener") && c("Object", "assign", !1, l.params, {
                channel_url: h._xdChannelHandler(i, o === "parent" ? "parent.parent" : "opener")
            }, !0), l = h.prepareParams(l), l
        },
        prepareParams: function(t) {
            t.params.display !== "async" && delete t.params.method, t.params.kid_directed_site = n("sdk.Runtime").getKidDirectedSite() || t.params.kid_directed_site, t.params = n("flattenObject")(t.params);
            var e = n("QueryString").encode(t.params);
            return !n("sdk.UA").nativeApp() && h.urlTooLongForIE(t.url + "?" + e) ? t.post = !0 : e && (t.url += "?" + e), t
        },
        urlTooLongForIE: function(t) {
            return n("sdk.UA").ie() != null && n("sdk.UA").ie() <= 8 && t.length > 2048
        },
        getDisplayMode: function(t, o) {
            if (o.display === "hidden" || o.display === "none" || o.display === "native") return o.display;
            var e = n("sdk.Runtime").isEnvironment(n("sdk.Runtime").ENVIRONMENTS.CANVAS) || n("sdk.Runtime").isEnvironment(n("sdk.Runtime").ENVIRONMENTS.PAGETAB);
            return e && (r("sdk.modFeatureCheck").forIDs("force_popup_to_canvas_apps_with_id", [n("sdk.Runtime").getClientID()]) || n("sdk.feature")("force_popup_to_all_canvas_app", !1)) ? "popup" : e && !o.display || s(o) || u(o) ? "async" : n("sdk.UA").mobile() || o.display === "touch" ? "touch" : (o.display == "iframe" || o.display == "dialog") && !h.canIframe(o) ? (r("Log").error('"dialog" mode can only be used when the user is connected.'), "popup") : t.connectDisplay && !e ? t.connectDisplay : o.display || (h.canIframe(o) ? "dialog" : "popup")
        },
        canIframe: function(t) {
            return n("sdk.Runtime").getAccessToken()
        },
        getXdRelation: function(t) {
            return t = t.display, t === "popup" || t === "touch" ? "opener" : t === "dialog" || t === "iframe" || t === "hidden" || t === "none" ? "parent" : t === "async" ? "parent.frames[" + window.name + "]" : ""
        },
        popup: function(t) {
            var e = r("sdk.Popup").popup(t, h.isOAuth({
                method: t.name
            }));
            e && (h.setLoadedNode(t, e, "popup"), t.id in h._defaultCb && h._popupMonitor())
        },
        setLoadedNode: function(t, n, r) {
            r === "iframe" && (n.fbCallID = t.id), n = {
                node: n,
                type: r,
                fbCallID: t.id,
                method: t.name,
                params: t.params
            }, h._loadedNodes[t.id] = n
        },
        getLoadedNode: function(t) {
            return t = typeof t == "object" ? t.id : t, t = h._loadedNodes[t], t ? t.node : null
        },
        hidden: function(t) {
            t.className = "FB_UI_Hidden", t.root = r("sdk.Content").appendHidden(document.createElement("div")), h._insertIframe(t)
        },
        iframe: function(t) {
            t.className = "FB_UI_Dialog";
            var e = function() {
                    var e = c("JSON", "stringify", !1, {
                        error_code: 4201,
                        error_message: n("sdk.fbt")._("User canceled the Dialog flow")
                    });
                    h._triggerDefault(t.id, e)
                },
                o = {
                    onClose: e,
                    closeIcon: t.closeIcon === void 0 ? !0 : t.closeIcon,
                    classes: n("sdk.Dialog").isTabletStyle() ? "centered" : ""
                };
            t.root = n("sdk.Dialog").create(o), t.hideLoader || n("sdk.Dialog").showLoader(e, t.size.width), r("sdk.DOM").addCss(t.root, "fb_dialog_iframe"), h._insertIframe(t)
        },
        touch: function(t) {
            t.params && t.params.in_iframe ? t.ui_created ? n("sdk.Dialog").showLoader(function() {
                h._triggerDefault(t.id, null)
            }, 0) : h.iframe(t) : n("sdk.UA").nativeApp() && !t.ui_created ? (t.frame = t.id, n("sdk.Native").onready(function() {
                h.setLoadedNode(t, n("sdk.Native").open(t.url + "#cb=" + t.frameName), "native")
            }), h._popupMonitor()) : t.ui_created || h.popup(t)
        },
        async: function(t) {
            t.params.redirect_uri = location.protocol + "//" + location.host + location.pathname, delete t.params.access_token, t.params.is_canvas = n("sdk.Runtime").isCanvasEnvironment();
            var e = function(r) {
                if (r = r.result, r && r.e2e) {
                    var e = n("sdk.Dialog").get(t.id);
                    e.trackEvents(r.e2e), e.trackEvent("close"), delete r.e2e
                }
                t.cb(r)
            };
            s(t.params) || u(t.params) ? (t.params.method = "oauth", t.params.redirect_uri = t.params.next, r("sdk.Extensions").remote.showDialog(t.params, e)) : n("sdk.RPC").remote.showDialog(t.params, e)
        },
        native: function(t) {
            n("sdk.openMessenger")(t.params)
        },
        getDefaultSize: function() {
            return n("sdk.Dialog").getDefaultSize()
        },
        _insertIframe: function(t) {
            h._loadedNodes[t.id] = !1;
            var e = function(n) {
                t.id in h._loadedNodes && h.setLoadedNode(t, n, "iframe")
            };
            t.post ? n("insertIframe")({
                url: "about:blank",
                root: t.root,
                className: t.className,
                width: t.size.width,
                height: t.size.height,
                id: t.id,
                onInsert: e,
                onload: function(n) {
                    r("sdk.Content").submitToTarget({
                        url: t.url,
                        target: n.name,
                        params: t.params
                    })
                }
            }) : n("insertIframe")({
                url: t.url,
                root: t.root,
                className: t.className,
                width: t.size.width,
                height: t.size.height,
                id: t.id,
                name: t.frameName,
                onInsert: e
            })
        },
        _handleResizeMessage: function(t, r) {
            t = h.getLoadedNode(t), t && (r.height && (t.style.height = r.height + "px"), r.width && r.width != 0 && (t.style.width = r.width + "px"), n("sdk.XD").inform("resize.ack", r || {}, "parent.frames[" + t.name + "]"), n("sdk.Dialog").isActive(t) ? n("sdk.Dialog")._centerActive() : n("sdk.Dialog").show(t))
        },
        _triggerDefault: function(t, n) {
            var e = {
                frame: t,
                result: ""
            };
            n && (e.result = n), h._xdRecv(e, h._defaultCb[t] || function() {})
        },
        _popupMonitor: function() {
            var e;
            for (var t in h._loadedNodes)
                if (Object.prototype.hasOwnProperty.call(h._loadedNodes, t) && t in h._defaultCb) {
                    var r = (function() {
                        var r = h._loadedNodes[t];
                        if (r.type != "popup" && r.type != "native") return "continue";
                        var o = r.node;
                        try {
                            o.closed ? h.isOAuth(r) ? n("sdk.Auth.LoginStatus").getLoginStatus(function(e) {
                                (e == null ? void 0 : e.status) === "connected" && r.params != null && r.params.return_scopes ? n("sdk.api")("/me/permissions", function(n) {
                                    (!n || n.error) && h._triggerDefault(t, e);
                                    var r = "";
                                    n = n && n.data ? n.data : [];
                                    for (var o = 0; o < n.length; o++) n[o].status === "granted" && (r !== "" && (r += ","), r += n[o].permission);
                                    e.authResponse && e.authResponse.grantedScopes && (e.authResponse.grantedScopes = r), h._triggerDefault(t, e)
                                }) : ((e == null ? void 0 : e.status) !== "connected" && (e.closeWindow = !0), h._triggerDefault(t, e))
                            }, !0) : h._triggerDefault(t, null) : e = !0
                        } catch (e) {}
                    })();
                    if (r === "continue") continue
                } e && !h._popupInterval ? h._popupInterval = window.setInterval(h._popupMonitor, 100) : !e && h._popupInterval && (window.clearInterval(h._popupInterval), h._popupInterval = null)
        },
        _xdChannelHandler: function(t, o) {
            return n("sdk.XD").handler(function(e) {
                var o = h.getLoadedNode(t);
                o && (e.type == "resize" ? h._handleResizeMessage(t, e) : e.type == "hide" ? n("sdk.Dialog").hide(o) : e.type == "rendered" ? (o = n("sdk.Dialog")._findRoot(o), n("sdk.Dialog").show(o)) : e.type == "fireevent" && r("sdk.Event").fire(e.event, e))
            }, o, !0, null)
        },
        _xdNextHandler: function(t, r, o, a) {
            return a && (h._defaultCb[r] = t), n("sdk.XD").handler(function(e) {
                h._xdRecv(e, t)
            }, o) + "&frame=" + r
        },
        _xdRecv: function(t, o) {
            var e = h.getLoadedNode(t.frame);
            if (e)
                if (e.close) try {
                    e.close(), /iPhone.*Version\/(5|6)/.test(navigator.userAgent) && RegExp.$1 !== "5" && window.focus(), h._popupCount--
                } catch (e) {} else r("sdk.DOM").containsCss(e, "FB_UI_Hidden") ? window.setTimeout(function() {
                    e.parentNode.parentNode.removeChild(e.parentNode)
                }, 3e3) : r("sdk.DOM").containsCss(e, "FB_UI_Dialog") && n("sdk.Dialog").remove(e);
            if (delete h._loadedNodes[t.frame], delete h._defaultCb[t.frame], t.e2e) {
                var a = n("sdk.Dialog").get(t.frame);
                a.trackEvents(t.e2e), a.trackEvent("close"), delete t.e2e
            }
            o(t)
        },
        _xdResult: function(t, n, r, o) {
            return h._xdNextHandler(function(e) {
                t && t(e.result && e.result != h._resultToken && c("JSON", "parse", !1, e.result))
            }, n, r, o) + "&result=" + encodeURIComponent(h._resultToken)
        },
        xdHandler: function(t, r, o, a, i, l, s) {
            return h._xdNextHandler(n("sdk.Auth").xdResponseWrapper(t, a, i, s), r, o, l)
        },
        xdHandlerPhotoPicker: function(t, n, r, o, a) {
            return h._xdNextHandler(h.xdResponseWrapperPhotoPicker(t), n, r, !1)
        },
        xdResponseWrapperPhotoPicker: function(t) {
            return function(e) {
                var n;
                return e && e.result && e.result.closeWindow ? n = "Photo picker call was cancelled by the user" : n = e.photos, t && t(n), null
            }
        }
    };
    r("sdk.Extensions").stub("showDialog"), n("sdk.RPC").stub("showDialog"), t = h, i.default = t
}, 98)