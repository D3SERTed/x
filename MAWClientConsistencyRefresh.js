__d("MAWClientConsistencyRefresh", ["ClientConsistencyEventEmitter", "CurrentAppID"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        switch (o("CurrentAppID").getAppID()) {
            case 772021112871879:
                r("ClientConsistencyEventEmitter").emit("hardRefresh", e);
                break;
            default:
                r("ClientConsistencyEventEmitter").emit("softRefresh", e)
        }
    }
    l.default = e
}), 98)