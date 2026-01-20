__d("WebBloksObjectSet", ["WebBloksComponentQueryStore", "WebBloksContext", "WebBloksErrors", "WebBloksGlobalState", "WebBloksInterpreterEnvironment", "WebBloksIsUnitTest", "WebBloksModel", "WebBloksMountEffectsQueue", "WebBloksNavigationManagerV2", "WebBloksNode", "WebBloksParseResult", "WebBloksSSRUtils", "WebBloksScreen", "WebBloksToastManager", "WebBloksTreeManager", "WebBloksTreeResources"], (function(t, n, r, o, a, i, l) {
    var e = (function() {
        function e(e, t) {
            var n, a, i;
            this.$1 = new Map, this.environment = e, this.globalStateDataModule = new(o("WebBloksGlobalState")).WebBloksGlobalStateDataModule((n = e.globalStateStore) != null ? n : o("WebBloksGlobalState").GLOBAL_STATE_STORE), this.navigationManager = new(o("WebBloksNavigationManagerV2")).NavigationManagerV2(this, e.disableHistoryStack, e.enableCometRouter), this.toastManager = (a = t == null ? void 0 : t.toastManager) != null ? a : new(r("WebBloksToastManager")), this.componentQueryStore = (i = t == null ? void 0 : t.componentQueryStore) != null ? i : new(r("WebBloksComponentQueryStore"))(e.appLoader, e.traversalKeys), this.mountEffectsQueue = new(r("WebBloksMountEffectsQueue"))
        }
        var t = e.prototype;
        return t.createInitialScreenWithParseResult = function(t, n) {
            this.navigationManager.push(o("WebBloksScreen").WebBloksScreen.fromBloksParseResult(this, t, void 0, n, window.location.href), !0)
        }, t.createInitialScreenWithAppResponse = function(t, n) {
            this.navigationManager.push(o("WebBloksScreen").WebBloksScreen.fromBloksAppResponse(this, t, void 0, n, window.location.href), !0)
        }, t.createInitialScreenWithAppId = function(t, n) {
            this.navigationManager.push(o("WebBloksScreen").WebBloksScreen.fromAppId(this, t, n), !0)
        }, t.createInitialScreenWithScreenQuery = function(t) {
            var e = t.screen_query_payload,
                n = e.app_id,
                a = e.params,
                i = e.component_query_payload;
            this.componentQueryStore.writeInitialPayload(n, a, i);
            var l = t.screen_query_payload.open_screen_script,
                s = new(r("WebBloksParseResult"))(new(o("WebBloksModel")).WebBloksModel("-2", {}), new(o("WebBloksTreeResources")).WebBloksTreeResources),
                u = new(r("WebBloksTreeManager"))(s),
                c = new(o("WebBloksContext")).WebBloksContext(u, this),
                d = new(r("WebBloksInterpreterEnvironment"))(c);
            d.executeCatch(l, [])
        }, t.getComponentForName = function(t) {
            var e = this.getNullableComponentForName(t);
            if (e == null) throw new(o("WebBloksErrors")).WebBloksUnknownComponentError(t);
            return e
        }, t.getNullableComponentForName = function(t) {
            var e = this.$1.get(t);
            if (e) return e;
            var n = this.environment.components.get(t);
            if (n == null) return null;
            var r = o("WebBloksNode").createBridgedComponent(t, n);
            return this.$1.set(t, r), r
        }, t.getContainerConfigModuleForName = function(t) {
            var e = this.environment.containerConfigs.get(t);
            if (e == null) throw new(o("WebBloksErrors")).WebBloksUnknownContainerConfigError(t);
            return e
        }, t.getAsset = function(t) {
            var e, n = (e = this.environment.staticAssets) == null ? void 0 : e[t];
            return n == null && this.environment.logger.mustfix("StaticAsset is not configured '%s'", t), n
        }, e
    })();
    l.default = e
}), 98)