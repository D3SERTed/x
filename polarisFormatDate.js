__d("polarisFormatDate", ["fbt", "invariant", "DateFormatConfig", "polarisIsIntern"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e = [s._( /*BTDS*/ "Sun"), s._( /*BTDS*/ "Mon"), s._( /*BTDS*/ "Tue"), s._( /*BTDS*/ "Wed"), s._( /*BTDS*/ "Thu"), s._( /*BTDS*/ "Fri"), s._( /*BTDS*/ "Sat")],
        c = [s._( /*BTDS*/ "Sunday"), s._( /*BTDS*/ "Monday"), s._( /*BTDS*/ "Tuesday"), s._( /*BTDS*/ "Wednesday"), s._( /*BTDS*/ "Thursday"), s._( /*BTDS*/ "Friday"), s._( /*BTDS*/ "Saturday")],
        d = [s._( /*BTDS*/ "Jan"), s._( /*BTDS*/ "Feb"), s._( /*BTDS*/ "Mar"), s._( /*BTDS*/ "Apr"), s._( /*BTDS*/ "May"), s._( /*BTDS*/ "Jun"), s._( /*BTDS*/ "Jul"), s._( /*BTDS*/ "Aug"), s._( /*BTDS*/ "Sep"), s._( /*BTDS*/ "Oct"), s._( /*BTDS*/ "Nov"), s._( /*BTDS*/ "Dec")],
        m = [s._( /*BTDS*/ "January"), s._( /*BTDS*/ "February"), s._( /*BTDS*/ "March"), s._( /*BTDS*/ "April"), s._( /*BTDS*/ "May"), s._( /*BTDS*/ "June"), s._( /*BTDS*/ "July"), s._( /*BTDS*/ "August"), s._( /*BTDS*/ "September"), s._( /*BTDS*/ "October"), s._( /*BTDS*/ "November"), s._( /*BTDS*/ "December")],
        p = ["", s._( /*BTDS*/ "st"), s._( /*BTDS*/ "nd"), s._( /*BTDS*/ "rd"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "st"), s._( /*BTDS*/ "nd"), s._( /*BTDS*/ "rd"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "th"), s._( /*BTDS*/ "st")];

    function _(t, n, o) {
        if (o = o || {}, !n || !t) return "";
        if (typeof t == "string" && (t = parseInt(t, 10)), typeof t == "number" && (t = new Date(t * 1e3)), t instanceof Date || u(0, 214), !isNaN(t.getTime()) || u(0, 215), t.getTime() < 1e15 || u(0, 50413), typeof n != "string") {
            var a = g();
            for (var i of a)
                if (i.start <= t.getTime() && n[i.name]) {
                    n = n[i.name];
                    break
                }
        }
        var l;
        o.skipPatternLocalization || r("polarisIsIntern")() || n.length === 1 ? l = n : (r("DateFormatConfig").formats[n] || u(0, 50412), l = r("DateFormatConfig").formats[n]);
        for (var _ = o.utc ? "getUTC" : "get", h = t[_ + "Date"](), y = t[_ + "Day"](), C = t[_ + "Month"](), b = t[_ + "FullYear"](), v = t[_ + "Hours"](), S = t[_ + "Minutes"](), R = t[_ + "Seconds"](), L = t[_ + "Milliseconds"](), E = "", k = 0; k < l.length; k++) {
            var I = l.charAt(k);
            switch (I) {
                case "\\":
                    k++, E += l.charAt(k);
                    break;
                case "d":
                    E += f(h, 2);
                    break;
                case "j":
                    E += h;
                    break;
                case "S":
                    E += p[h];
                    break;
                case "D":
                    E += e[y];
                    break;
                case "l":
                    E += c[y];
                    break;
                case "F":
                case "f":
                    E += m[C];
                    break;
                case "M":
                    E += d[C];
                    break;
                case "m":
                    E += f(C + 1, 2);
                    break;
                case "n":
                    E += C + 1;
                    break;
                case "Y":
                    E += b;
                    break;
                case "y":
                    E += ("" + b).slice(2);
                    break;
                case "a":
                    v < 12 ? E += s._( /*BTDS*/ "am") : E += s._( /*BTDS*/ "pm");
                    break;
                case "A":
                    v < 12 ? E += s._( /*BTDS*/ "AM") : E += s._( /*BTDS*/ "PM");
                    break;
                case "g":
                    E += v === 0 || v === 12 ? 12 : v % 12;
                    break;
                case "G":
                    E += v;
                    break;
                case "h":
                    v === 0 || v === 12 ? E += 12 : E += f(v % 12, 2);
                    break;
                case "H":
                    E += f(v, 2);
                    break;
                case "i":
                    E += f(S, 2);
                    break;
                case "s":
                    E += f(R, 2);
                    break;
                case "X":
                    E += f(L, 3);
                    break;
                default:
                    E += I
            }
        }
        return E
    }

    function f(e, t) {
        return Array(t - ("" + e).length + 1).join("0") + e
    }

    function g() {
        var e = new Date,
            t = e.getTime(),
            n = e.getFullYear(),
            o = e.getDate() - (e.getDay() - r("DateFormatConfig").weekStart + 6) % 7,
            a = new Date(n, e.getMonth() + 1, 0).getDate(),
            i = new Date(n, 1, 29).getMonth() === 1 ? 366 : 365,
            l = 1e3 * 60 * 60 * 24;
        return [{
            name: "today",
            start: e.setHours(0, 0, 0, 0)
        }, {
            name: "withinDay",
            start: t - l
        }, {
            name: "thisWeek",
            start: new Date(e.getTime()).setDate(o)
        }, {
            name: "withinWeek",
            start: t - l * 7
        }, {
            name: "thisMonth",
            start: e.setDate(1)
        }, {
            name: "withinMonth",
            start: t - l * a
        }, {
            name: "thisYear",
            start: e.setMonth(0)
        }, {
            name: "withinYear",
            start: t - l * i
        }, {
            name: "older",
            start: -1 / 0
        }]
    }
    _.periodNames = ["today", "thisWeek", "thisMonth", "thisYear", "withinDay", "withinWeek", "withinMonth", "withinYear", "older"], l.default = _
}), 226)