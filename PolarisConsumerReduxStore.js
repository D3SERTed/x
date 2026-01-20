__d("PolarisConsumerReduxStore", ["PolarisLogStoryAdInjectionDataToConsole", "polarisDevtoolsEnhancer", "polarisReducerRegistry", "polarisReduxDeprecationMiddleware", "polarisRootReducer", "polarisToastMiddleware", "redux-thunk-wwwig", "redux-wwwig"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("polarisDevtoolsEnhancer")(o("redux-wwwig").applyMiddleware(r("polarisToastMiddleware"), r("redux-thunk-wwwig"), r("polarisReduxDeprecationMiddleware"))),
        s = {};

    function u(e) {
        var t = Object.keys(e);
        Object.keys(s).forEach(function(n) {
            t.indexOf(n) === -1 && (e[n] = function(e) {
                return e === void 0 && (e = null), e
            })
        });
        var n = o("redux-wwwig").combineReducers(e);
        return o("redux-wwwig").compose()(n)
    }
    o("polarisRootReducer").registerReducers();

    function c() {
        var t = u(o("polarisReducerRegistry").reducerRegistry.getReducers()),
            n = o("redux-wwwig").createStore(t, e);
        return o("polarisReducerRegistry").reducerRegistry.setChangeListener(function(e) {
            n.replaceReducer(u(e))
        }), n
    }
    l.createConsumerStore = c
}), 98)