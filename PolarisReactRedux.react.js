__d("PolarisReactRedux.react", ["PolarisReactReduxDeprecationExports.react", "connectHooksPolaris.react", "react-redux-wwwig", "usePolarisSelectorWithLoggingInternal"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s() {
        return o("PolarisReactReduxDeprecationExports.react").usePolarisReactReduxDeprecationLogger("useDispatch"), o("react-redux-wwwig").useDispatch()
    }

    function u(e, t) {
        return o("PolarisReactReduxDeprecationExports.react").usePolarisReactReduxDeprecationLogger("useSelector"), r("usePolarisSelectorWithLoggingInternal")(e, t)
    }
    l.connect = (e = o("react-redux-wwwig")).connect, l.Provider = e.Provider, l.batch = e.batch, l.shallowEqual = e.shallowEqual, l.useStore = e.useStore, l.useDispatch = s, l.useSelector = u, l.connectHooks = o("connectHooksPolaris.react").connectHooksPolaris, l.connectHooksWithRef = o("connectHooksPolaris.react").connectHooksWithRefPolaris
}), 98)