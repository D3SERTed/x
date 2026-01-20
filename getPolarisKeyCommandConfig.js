__d("getPolarisKeyCommandConfig", ["fbt", "FBLogger", "PolarisKeyCommands"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {
        command: null,
        description: s._( /*BTDS*/ "Missing shortcut"),
        handler: function() {},
        isHiddenCommand: !0
    };

    function u(t, n, o) {
        var a = r("PolarisKeyCommands");
        if (!Object.prototype.hasOwnProperty.call(a, t) || !Object.prototype.hasOwnProperty.call(a[t].shortcuts, n)) return r("FBLogger")("instagram_web").mustfix("Missing default key command config for %s and %s", t, n), e;
        var i = a[t].shortcuts[n],
            l = i.command,
            s = i.description;
        return l != null && s != null ? {
            command: l,
            commandID: n,
            description: s,
            groupID: t,
            handler: o || null,
            isHiddenCommand: i.isHiddenCommand,
            order: i.order,
            singleCharDescription: i.singleCharDescription,
            triggerFromInputs: i.triggerFromInputs
        } : e
    }
    l.getPolarisKeyCommandConfig = u
}), 226)