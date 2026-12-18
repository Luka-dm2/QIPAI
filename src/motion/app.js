/*rs-1217*/ /*ot-1217d*/ /*ot-1217c*/ /*ot-1217b*/ /*ot-1217*/ /*mj-1217d*/ /*mj-1217c*/ /*mj-1217b*/ /*mj-1217*/ /*qv-1216b*/ /*qv-1216*/ /*design-1216b*/ /*design-1216a*/ window.__hz =
  function (t, s) {
    try {
      var h = s.hit,
        a = h.hit,
        m = h.amt,
        al = "allin" === t.rules.horse,
        me = 0 === h.w || t.spec;
      return (
        (al ? "" : "中 " + a + " 马，") +
        (me
          ? "每家 " + m / (1 + a) + " ×（1 + " + a + "）= " + m + " 分"
          : "你付 " + m + " 分")
      );
    } catch (e) {
      return "";
    }
  };
/*design-1215b*/ window.__fdiff = function (P, r, A, Z, K) {
  try {
    var a = r[0],
      b = r[1],
      ev = function (k) {
        return "head" === k ? K(A[k]) : Z(A[k]);
      },
      va = ev(a),
      vb = ev(b);
    if (va[0] !== vb[0]) return "";
    var t = va[0],
      n = Math.min(va.length, vb.length),
      i = 1;
    for (; i < n && va[i] === vb[i]; i++);
    if (i >= n) return "";
    var L =
      2 === t
        ? ["", "大对", "小对", "单张"][i]
        : 1 === t
          ? 1 === i
            ? "对子"
            : "单张"
          : 3 === t
            ? 1 === i
              ? "三条"
              : "单张"
            : 6 === t
              ? 1 === i
                ? "三张"
                : "对子"
              : 7 === t
                ? 1 === i
                  ? "四条"
                  : "单张"
                : 4 === t || 8 === t
                  ? "最大一张"
                  : 1 === i
                    ? "最大一张"
                    : "第 " + i + " 张";
    var R = function (v) {
      return { 11: "J", 12: "Q", 13: "K", 14: "A" }[v] || String(v);
    };
    return P[a] + L + " " + R(va[i]) + " 小于" + P[b] + L + " " + R(vb[i]);
  } catch (e) {
    return "";
  }
};
/*design-1214aj*/ window.__sp2 = function (t, s, e, l, Q, I, av, card) {
  try {
    var R = ["3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A", "2"],
      rk = function (c) {
        var v = 3 + (c >> 2);
        return 15 === v ? 2 : v;
      };
    var who = ("show" === s.ph ? 0 : t.res && t.res.who) || t.seats,
      base = t.rules.base,
      d0 = e.delta[0],
      tie = !d0;
    var top = tie ? "同值打平" : t.spec ? "" : "我  " + l(d0);
    var h =
      '<h1 class="cmp-t sp2">比牌' +
      (top
        ? '<b class="cmy" style="' +
          Q("show", "bpop", 300, 700, I) +
          '">' +
          top +
          "</b>"
        : "") +
      "</h1>" +
      '<p class="cmp-s">第 ' +
      t.round +
      " 局  ·  底分 " +
      base +
      "</p>";
    for (var o = 0; o < 2; o++) {
      var sp = e.sp[o],
        hd = s.hands[o].slice(),
        ft = "";
      if ("六对半" === sp.name) {
        var cn = {},
          sg = null,
          ix = -1,
          k;
        hd.forEach(function (c) {
          var r = rk(c);
          cn[r] = (cn[r] || 0) + 1;
        });
        for (k in cn) if (cn[k] % 2) sg = +k;
        for (k = hd.length - 1; k >= 0; k--)
          if (rk(hd[k]) === sg) {
            ix = k;
            break;
          }
        var sc = ix >= 0 ? hd.splice(ix, 1)[0] : null;
        hd.sort(function (a, b) {
          return rk(b) - rk(a) || b - a;
        });
        if (null !== sc) {
          hd.push(sc);
          ft =
            '<div class="spf"><span>六对</span><i></i><span>单张 ' +
            R[sc >> 2] +
            "</span></div>";
        }
      } else
        hd.sort(function (a, b) {
          return rk(b) - rk(a) || b - a;
        });
      var me = 0 === o && !t.spec,
        dl = e.delta[o];
      h +=
        '<div class="cpanel sp2' +
        (me ? " me" : dl > 0 ? " w" : "") +
        '"' +
        (o ? ' data-a="pair" data-i="' + o + '"' : "") +
        ' style="left:16px;top:' +
        (183 + 241 * o) +
        'px">' +
        av(who[o].ava, 36) +
        "<h5><s>" +
        who[o].name +
        "</s>" +
        (me ? "（我）" : "") +
        "</h5>" +
        '<span class="tot' +
        (dl < 0 ? " lose" : "") +
        '" style="' +
        Q("show", "bpop", 300, 900, I) +
        '">' +
        (dl ? l(dl) : "本局持平") +
        "</span>" +
        '<em class="sptag">特殊牌型</em><b class="spn">' +
        sp.name +
        '</b><span class="spp">' +
        sp.pts +
        " 分 × 底分 " +
        base +
        "</span>" +
        '<div class="cl sp13">' +
        hd
          .map(function (c, i) {
            return card(c, {
              sm: 1,
              st: "left:" + 24 * i + "px;" + Q("show", "flipIn", 400, 40 * i),
            });
          })
          .join("") +
        "</div>" +
        ft +
        "</div>";
    }
    if (!t.spec)
      h +=
        '<div class="mybar sp2" data-a="pair" data-i="1" style="' +
        Q("show", "fadeIn", 300, 1100) +
        '"><span>我对' +
        __n6(who[1].name) +
        "</span><em>" +
        (tie
          ? "同值打平，不计打枪和牌型加分"
          : "含特殊牌型，不比三道，不计打枪和牌型加分") +
        '</em><b class="' +
        (d0 > 0 ? "w" : d0 < 0 ? "l" : "z") +
        '">' +
        (d0 ? l(d0) : "0") +
        "</b></div>";
    return h;
  } catch (x) {
    return "";
  }
};
window.__sssTie = function (room, S, G, render, toast) {
  var g = room.g,
    rk = function (c) {
      var v = 3 + (c >> 2);
      return 15 === v ? 2 : v;
    },
    srt = function (h) {
      return h.sort(function (a, b) {
        return rk(b) - rk(a) || b - a;
      });
    },
    A = srt([47, 46, 41, 40, 27, 24, 18, 17, 8, 11, 50, 49, 35]),
    B = srt([38, 39, 33, 32, 22, 20, 13, 12, 7, 4, 1, 2, 42]);
  room.rules.special = 1;
  g.hands[0] = A;
  g.hands[1] = B;
  g.sp = [
    { name: "六对半", pts: 3 },
    { name: "六对半", pts: 3 },
  ];
  g.arr = { head: [], mid: [], tail: [] };
  g.pick = null;
  g.done[1] = !1;
  g.arrs[1] = null;
  var r = G(A),
    r2 = r && G(A, r.key);
  g.recs = r2 ? [r, r2] : r ? [r] : null;
  render();
  setTimeout(function () {
    room.g === g &&
      "arrange" === g.ph &&
      !g.done[1] &&
      (S.submit(room, 1, G(B)), render());
  }, 1200);
  toast("双方改发六对半，点「按六对半提交」查看同值打平");
};
/*design-1214ai*/ var __gc = {
  ddz: "#EF884A 5%,#DC5B32 52%,#BB3F22 94%",
  mj: "#31AF85 5%,#138C69 52%,#06684F 94%",
  dle: "#588DE5 5%,#376FD0 52%,#224EAA 94%",
  sss: "#9276DF 5%,#7654C8 52%,#53369E 94%",
};
function __tleft(g, h, d, k) {
  var v = d === k ? 1 : 0;
  h.forEach(function (x) {
    x === k && v++;
  });
  (g.river || []).forEach(function (r) {
    (r || []).forEach(function (x) {
      x === k && v++;
    });
  });
  (g.melds || []).forEach(function (m, i) {
    (m || []).forEach(function (x, j) {
      if (x !== k) return;
      var t = ((g.mk || [])[i] || [])[j];
      v += "p" === t ? 3 : "a" === t ? (i ? 0 : 4) : 4;
    });
  });
  return Math.max(0, 4 - v);
}
function __pcnote(s) {
  var d = (s && s.detail) || [],
    m = d.find(function (x) {
      return x[0] === "计分方式";
    });
  if (!m || m[1] !== "按张计分") return "";
  var b = d.find(function (x) {
    return x[0] === "底分";
  });
  return "每剩 1 张扣 " + (b ? b[1] : 1) + " 分";
}
function __dlx(c, l, nm, bt) {
  return c && l && 5 === c.n && 5 === l.n && c.cat > l.cat && bt(c, l)
    ? '<div class="tipbar red xt" style="top:492px">' +
        nm[c.cat] +
        "可压" +
        nm[l.cat] +
        "</div>"
    : "";
}
/*design-1214ae*/ function __pkc(e, n) {
  var k = n / 68,
    q = 0.8,
    L = (n * 94) / 68,
    c = e % 9,
    r = Math.floor(e / 9),
    t10 = Math.floor(e / 4) === 7,
    f = function (x, y, w, h, X, Y) {
      return (
        '<i style="left:' +
        X * k +
        "px;top:" +
        Y * k +
        "px;width:" +
        (w * q * k).toFixed(2) +
        "px;height:" +
        (h * q * k).toFixed(2) +
        "px;background-size:" +
        (9 * n * q).toFixed(2) +
        "px " +
        (7 * L * q).toFixed(2) +
        "px;background-position:" +
        (-(c * n + x * k) * q).toFixed(2) +
        "px " +
        (-(r * L + y * k) * q).toFixed(2) +
        'px"></i>'
      );
    };
  if (e >= 52) {
    q = 0.72;
    var j = e - 52,
      X = 5,
      Y = 1,
      x = 5,
      y = 6,
      w = 12,
      h = 58;
    return (
      '<u class="pkc" style="width:' +
      17 * k +
      "px;height:" +
      64 * k +
      "px;border-radius:" +
      9 * k +
      'px 0 0 0"><i class="jk" style="left:' +
      X * k +
      "px;top:" +
      Y * k +
      "px;width:" +
      (w * q * k).toFixed(2) +
      "px;height:" +
      (h * q * k).toFixed(2) +
      "px;background-size:" +
      (2 * n * q).toFixed(2) +
      "px " +
      (L * q).toFixed(2) +
      "px;background-position:" +
      (-(j * n + x * k) * q).toFixed(2) +
      "px " +
      (-(y * k) * q).toFixed(2) +
      'px"></i></u>'
    );
  }
  return (
    '<u class="pkc" style="width:' +
    (t10 ? 28 : 24) * k +
    "px;height:" +
    57 * k +
    "px;border-radius:" +
    9 * k +
    'px 0 0 0">' +
    f(2, 6, t10 ? 25.5 : 24, 31, 1, 1) +
    f(3, 37, 19, 19, 2, 26) +
    "</u>"
  );
}
window.__jEnd = 0;
window.__jLeft = function () {
  var s = Math.max(
    0,
    Math.ceil(((window.__jEnd || Date.now() + 18e4) - Date.now()) / 1e3),
  );
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
};
setInterval(function () {
  var e = document.querySelectorAll("#stage .jcd");
  for (var i = 0; i < e.length; i++) e[i].textContent = __jLeft();
}, 250);
window.__sbar = function (seats, sc, base, fmt, st) {
  try {
    var c = [];
    for (var j = 1; j < seats.length; j++) {
      var a = (sc.pairs || []).find(function (p) {
        return 0 === p.i && p.j === j;
      });
      if (!a) continue;
      var v = a.spec
        ? a.sp * base
        : a.p.reduce(function (x, y) {
            return x + y;
          }, 0) *
          (a.m || 1) *
          base;
      c.push(
        '<div data-a="pair" data-i="' +
          j +
          '"><span>我对' +
          __n6(seats[j].name) +
          '</span><b class="' +
          (v > 0 ? "w" : v < 0 ? "l" : "z") +
          '">' +
          (v ? fmt(v) : "平") +
          "</b></div>",
      );
    }
    return c.length
      ? '<div class="mybar" style="' + st + '">' + c.join("") + "</div>"
      : "";
  } catch (e) {
    return "";
  }
};
window.__n6 = function (s) {
  s = String(s == null ? "" : s);
  var a = Array.from(s);
  return a.length > 6 ? a.slice(0, 6).join("") + "\u2026" : s;
};
window.__sc = function (t) {
  t = Math.abs(+t || 0);
  return t >= 1e5
    ? (Math.floor(t / 1e3) / 10).toFixed(1) + "\u4e07"
    : t.toLocaleString("en-US");
};
window.__nS = function (t, r) {
  try {
    if (!r || "string" != typeof t) return t;
    var ns = [];
    (r.seats || []).concat(r.people || []).forEach(function (x) {
      x &&
        x.name &&
        Array.from(x.name).length > 6 &&
        ns.indexOf(x.name) < 0 &&
        ns.push(x.name);
    });
    ns.sort(function (a, b) {
      return b.length - a.length;
    });
    ns.forEach(function (n) {
      t = t.split(n).join(__n6(n));
    });
    return t;
  } catch (e) {
    return t;
  }
};
!(function () {
  "use strict";
  window.__MO = 1;
  const t = {
    pk: "../../assets/images/pk.webp",
    pks: "../../assets/images/pks.webp",
    mjh: "../../assets/images/mjh.webp",
    mjr: "../../assets/images/mjr.webp",
    ava: "../../assets/images/ava.webp",
    bg: "../../assets/images/bg.webp",
    badge: "../../assets/images/badge.webp",
    icons: "../../assets/images/icons.png",
    home_ddz: "../../assets/images/home_ddz.webp",
    home_mj: "../../assets/images/home_mj.webp",
    home_dle: "../../assets/images/home_dle.webp",
    home_sss: "../../assets/images/home_sss.webp",
    wallet: "../../assets/images/wallet.webp",
    empty: "../../assets/images/empty.webp",
  };
  (Object.assign(t, {
    fx_bomb: "../../assets/images/fx_bomb.webp",
    fx_rocket: "../../assets/images/fx_rocket.webp",
    fx_jet: "../../assets/images/fx_jet.webp",
    fx_blossom: "../../assets/images/fx_blossom.webp",
    crown: "../../assets/images/crown.webp",
  }),
    Object.assign(t, {
      hm_ddz: "../../assets/images/hm_ddz.webp",
      hm_mj: "../../assets/images/hm_mj.webp",
      hm_dle: "../../assets/images/hm_dle.webp",
      hm_sss: "../../assets/images/hm_sss.webp",
      hb_ddz: "../../assets/images/hb_ddz.webp",
      hb_mj: "../../assets/images/hb_mj.webp",
      hb_dle: "../../assets/images/hb_dle.webp",
      hb_sss: "../../assets/images/hb_sss.webp",
    }),
    Object.assign(t, {
      jkh: "../../assets/images/jkh.webp",
      jks: "../../assets/images/jks.webp",
    }));
  Object.assign(t, {
    rec_empty: "../../assets/images/rec_empty.webp",
    rec_off: "../../assets/images/rec_off.webp",
  });
  const s = "undefined" != typeof document,
    e = (t) => Math.floor(Math.random() * t),
    n = (t) => {
      for (let s = t.length - 1; s > 0; s--) {
        const n = e(s + 1);
        [t[s], t[n]] = [t[n], t[s]];
      }
      return t;
    },
    a = (t) =>
      Math.abs(t) >= 1e6
        ? (Math.floor(Math.abs(t) / 1e3) / 10).toFixed(1) + "万"
        : Math.abs(t).toLocaleString("en-US"),
    l = (t) => (t > 0 ? "+" + __sc(t) : t < 0 ? "−" + __sc(t) : "0"),
    o = (t) => (t > 0 ? "win" : t < 0 ? "lose" : "zero");
  let r = [],
    i = !1,
    d = [];
  function c(t, s) {
    if (i) return void d.push(t);
    u.room && u.room.leaving && (s = Math.min(s, 40));
    const e = setTimeout(() => {
      ((r = r.filter((t) => t !== e)), t());
    }, s);
    r.push(e);
  }
  function p() {
    (r.forEach(clearTimeout), (r = []), (d = []), (v = null));
  }
  const f = [
      ["阿豪", 0],
      ["小满", 1],
      ["柚子", 2],
      ["小琳", 3],
      ["阿杰", 4],
      ["老周", 5],
      ["阿凯", 6],
      ["大鹏", 7],
    ],
    u = {
      dia: 1280,
      name: "阿豪",
      ava: 0,
      sex: "m",
      uid: "1024 386",
      ledger: [],
      recs: [],
      room: null,
      voiceOk: !1,
      sound: !0,
      vib: !0,
      toast: null,
    };
  let h = { n: "home" },
    A = null,
    v = null;
  const m = { 4: 100, 8: 150, 16: 200 },
    b = { ddz: "斗地主", mj: "麻将", dle: "大老二", sss: "十三支" },
    g = () => {
      const t = new Date(),
        s = (t) => String(t).padStart(2, "0");
      return `${s(t.getMonth() + 1)}-${s(t.getDate())} ${s(t.getHours())}:${s(t.getMinutes())}`;
    };
  function y(t, s, e) {
    ((u.dia += e),
      u.ledger.unshift({ type: t, desc: s, amt: e, bal: u.dia, t: g() }));
  }
  const w = (t, s, e = 1) => {
      ((t.stat = t.stat || {}), (t.stat[s] = (t.stat[s] || 0) + e));
    },
    x = (t, s, e) => {
      ((t.stat = t.stat || {}), (t.stat[s] = Math.max(t.stat[s] || 0, e)));
    },
    k = {};
  function z(t, s, a, l) {
    const o = a.players,
      r = n(f.slice(1).filter((t) => t[0] !== u.name)).slice(0, o - 1),
      i = [{ name: u.name, ava: u.ava, me: !0, ready: l, in: !0, score: 0 }];
    return (
      r.forEach((t) =>
        i.push({ name: t[0], ava: t[1], ready: !l, in: !l, score: 0 }),
      ),
      i.forEach((t, s) => (t.pid = s)),
      {
        code: String(e(1e6)).padStart(6, "0"),
        game: t,
        tpl: s,
        rules: a,
        seats: i,
        host: l ? 0 : 1,
        fee: m[a.rounds],
        round: 0,
        hist: [],
        started: !1,
        t: g(),
        auto: !1,
        g: null,
        res: null,
        dealer: 0,
        streak: 0,
        people: i.slice(),
        pidN: o,
        histWho: [],
      }
    );
  }
  function P(t) {
    return "ddz" === t.game
      ? "laizi" === t.tpl
        ? "斗地主 · 癞子"
        : "斗地主 · 经典"
      : "mj" === t.game
        ? "sc" === t.tpl
          ? "麻将 · 四川血战"
          : "麻将 · 广东晃晃"
        : b[t.game];
  }
  function I() {
    const t = u.room;
    if (t && !t.started) {
      if (0 === t.host) {
        if (u.dia < t.fee) return void Ht("nodia", { fee: t.fee });
        (y("房费", `${P(t).replace(" · ", " ")} · 房号 ${t.code}`, -t.fee),
          Rt(`已扣除房费 ${t.fee} 钻石`));
      }
      ((t.paid = 0 === t.host),
        (t.payN = (t.seats[t.host] || {}).name),
        (t.started = !0),
        (t.t0 = t.t0 || Date.now()),
        B());
    }
  }
  function B() {
    const t = u.room;
    (t.round++,
      (t.res = null),
      (t.g = null),
      k[t.game].start(t),
      "wait" === h.n || "table" === h.n ? Et("table") : Vt());
  }
  function j(t) {
    const e = u.room;
    if (
      ((e.res = t),
      e.hist.push(t.delta.slice()),
      (e.histWho = e.histWho || []).push(e.seats.map((t) => t.pid)),
      (t.who = e.seats.slice()),
      t.delta.forEach((t, s) => (e.seats[s].score += t)),
      0 !== t.delta.reduce((t, s) => t + s, 0) &&
        console.warn("净分不为 0", t.delta),
      e.leaving)
    )
      return Ee(e);
    if (
      ((v = null),
      (e.meReady = !1),
      "table" === h.n && (A = { n: "round", fresh: !0 }),
      Vt(),
      e.spec)
    ) {
      const s = () => {
        if (u.room === e && e.res === t && e.spec) {
          if (e.round < e.rules.rounds && e.seats.some((t) => t.vac))
            return c(s, 600);
          ((A = null), e.round >= e.rules.rounds ? Q("") : B());
        }
      };
      return (c(s, 4500), void De(e));
    }
    (i
      ? c(() => qt.ready(), 1200)
      : ((e.readyEnd = Date.now() + 18e4),
        c(() => {
          u.room === e &&
            e.res === t &&
            ((A = null),
            e.round >= e.rules.rounds
              ? Q("")
              : s
                ? ((A = { n: "early", fresh: !0 }), Vt())
                : Q("提前结束"));
        }, 18e4)),
      De(e));
  }
  function Q(t) {
    const s = u.room;
    p();
    const e = je(s);
    if ((Qe(e.seats), s.spec))
      return (
        (s.over = !0),
        (u.room = null),
        Et("home"),
        void Rt("本场牌局已结束")
      );
    (u.recs.unshift({
      ts: Date.now(),
      game: s.game,
      name: P(s),
      code: s.code,
      t: s.t,
      done: s.hist.length,
      total: s.rules.rounds,
      n: s.rules.players,
      host: void 0 !== s.paid ? !!s.paid : 0 === s.host,
      hn: s.payN || (s.seats[s.host] || {}).name,
      fee: s.fee,
      reason: t || "",
      seats: e.seats.map(Se),
      hist: e.hist,
      rules: s.rules,
      tpl: s.tpl,
      stat: s.stat || {},
      dur: Math.max(1, Math.round((Date.now() - (s.t0 || Date.now())) / 6e4)),
    }),
      (s.over = !0),
      "table" === h.n || "wait" === h.n || i
        ? Et("final")
        : (Rt("牌局已结束，可在战绩中查看"), Vt()));
  }
  function S() {
    const t = u.room;
    if (t) {
      if ((p(), !t.started))
        return ((u.room = null), Et("home"), void Rt("房间已解散"));
      if (0 === t.hist.length) {
        const s = void 0 !== t.paid ? !!t.paid : 0 === t.host;
        return (
          s && y("房费退还", `房号 ${t.code}`, t.fee),
          u.recs.unshift({
            game: t.game,
            name: P(t),
            code: t.code,
            t: t.t,
            done: 0,
            total: t.rules.rounds,
            n: t.rules.players,
            host: s,
            hn: t.payN || (t.seats[t.host] || {}).name,
            fee: t.fee,
            refund: !0,
            reason: "首局未完成",
            seats: t.seats.map((t) => ({
              name: t.name,
              ava: t.ava,
              me: !!t.me,
              score: 0,
              rank: 0,
            })),
            hist: [],
            rules: t.rules,
            tpl: t.tpl,
          }),
          (u.room = null),
          Et("home"),
          void (s ? Ht("refund", { fee: t.fee }) : Rt("首局未完成，本场已结束"))
        );
      }
      Q("提前结束");
    }
  }
  const X = ["3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A", "2"],
    D = ["♦", "♣", "♥", "♠"],
    M = (t) => t % 54,
    T = (t) => {
      const s = t % 54;
      return s >= 52 ? s - 39 : s >> 2;
    },
    V = (t, s) => T(s) - T(t) || (3 & M(s)) - (3 & M(t)) || s - t,
    Y = (t, s) => s - t;
  function E(t, s = T) {
    const e = {};
    return (t.forEach((t) => (e[s(t)] = e[s(t)] || []).push(t)), e);
  }
  function H(t, s) {
    const e = [],
      n = (a, l) => {
        if (l.length !== s)
          for (let e = a; e <= t.length - (s - l.length); e++)
            (l.push(t[e]), n(e + 1, l), l.pop());
        else e.push(l.slice());
      };
    return (n(0, []), e);
  }
  function U(t, s = "suit") {
    const e = t.length,
      n = t.slice().sort((t, s) => t - s),
      a = n.map((t) => t >> 2);
    if (1 === e) return { n: e, cat: 0, key: [n[0]] };
    if (2 === e) return a[0] === a[1] ? { n: e, cat: 0, key: [n[1]] } : null;
    if (3 === e) return a[0] === a[2] ? { n: e, cat: 0, key: [a[0]] } : null;
    if (5 !== e) return null;
    const l = n.every((t) => (3 & t) == (3 & n[0])),
      o = (function (t) {
        const s = t.join(",");
        return "3,4,5,14,15" === s
          ? { o: 0, top: 5 }
          : "3,4,5,6,15" === s
            ? { o: 1, top: 6 }
            : t.every((s, e) => 0 === e || s === t[e - 1] + 1) && t[4] <= 14
              ? { o: t[0] - 1, top: t[4] }
              : null;
      })(a.map((t) => t + 3)),
      r = E(n, (t) => t >> 2),
      i = Object.values(r)
        .map((t) => t.length)
        .sort(Y),
      d = o ? 3 & n.find((t) => 3 + (t >> 2) === o.top) : 0;
    if (o && l) return { n: e, cat: 5, key: [o.o, d] };
    if (4 === i[0])
      return {
        n: e,
        cat: 4,
        key: [+Object.keys(r).find((t) => 4 === r[t].length)],
      };
    if (3 === i[0] && 2 === i[1])
      return {
        n: e,
        cat: 3,
        key: [+Object.keys(r).find((t) => 3 === r[t].length)],
      };
    if (l) {
      const t = a.slice().reverse();
      return {
        n: e,
        cat: 2,
        key: "suit" === s ? [3 & n[0], ...t] : [...t, 3 & n[0]],
      };
    }
    return o ? { n: e, cat: 1, key: [o.o, d] } : null;
  }
  const C = ["", "顺子", "同花", "葫芦", "四条带一", "同花顺"];
  function R(t, s) {
    for (let e = 0; e < Math.max(t.length, s.length); e++) {
      const n = (t[e] || 0) - (s[e] || 0);
      if (n) return n;
    }
    return 0;
  }
  function J(t, s) {
    return (
      !s ||
      (t.n === s.n && (t.cat !== s.cat ? t.cat > s.cat : R(t.key, s.key) > 0))
    );
  }
  function O(t, s, e) {
    let n = [];
    return (
      1 === s.n
        ? (n = t.map((t) => [t]))
        : 2 === s.n || 3 === s.n
          ? Object.values(E(t, (t) => t >> 2))
              .filter((t) => t.length >= s.n)
              .forEach((t) => n.push(...H(t, s.n)))
          : (n = H(t, 5)),
      n
        .map((t) => ({ s: t, t: U(t, e) }))
        .filter((t) => t.t && J(t.t, s))
        .sort((t, s) => t.t.cat - s.t.cat || R(t.t.key, s.t.key))
        .map((t) => t.s)
    );
  }
  k.dle = {
    start(t) {
      const s = t.rules.players,
        e = n([...Array(52).keys()]),
        a = [];
      for (let t = 0; t < s; t++) a.push(e.splice(0, 13).sort(Y));
      const l = Math.min(...a.flat()),
        o = a.findIndex((t) => t.includes(l));
      ((t.g = {
        ph: "play",
        hands: a,
        must: l,
        turn: o,
        last: null,
        lastSeat: -1,
        plays: Array(s).fill(null),
        sel: [],
        hint: 0,
        first: !0,
      }),
        this.step(t));
    },
    step(t) {
      const s = t.g,
        n = t.seats[s.turn].me && !t.auto;
      (Vt(),
        n
          ? Jt(20, () => this.timeoutPlay(t, s.turn))
          : c(
              () => this.autoPlay(t, s.turn),
              t.seats[s.turn].me ? 700 : 1200 + e(1000),
            ));
    },
    nextOne(t, s) {
      const e = t.g;
      return t.rules.lastMax && 1 === e.hands[(s + 1) % e.hands.length].length;
    },
    legal(t, s, e) {
      const n = t.g,
        a = t.rules.flush,
        l = U(e, a),
        o = n.hands[s];
      if (!l) return "牌型不合法";
      if (n.first && !e.includes(n.must)) return `首出须包含${K(n.must)}`;
      if (n.last && !J(l, n.last))
        return n.last.n !== l.n ? "张数须与上家一致" : "所选牌无法压过上家";
      if (1 === l.n && this.nextOne(t, s) && e[0] !== Math.max(...o)) {
        const t = Math.max(...o);
        if (!n.last || J(U([t], a), n.last))
          return "下家报单，单张须出最大的那张";
      }
      return null;
    },
    timeoutPlay(t, s) {
      const e = t.g;
      if ("play" !== e.ph || e.turn !== s) return;
      const h = e.hands[s],
        f = t.rules.flush,
        l = Math.max(...h);
      if (!e.last)
        return this.play(t, s, [
          e.first ? e.must : this.nextOne(t, s) ? l : Math.min(...h),
        ]);
      if (1 === e.last.n && this.nextOne(t, s)) {
        const o = O(h, e.last, f).filter((t) => t[0] === l);
        if (o.length) return this.play(t, s, o[0]);
      }
      return this.play(t, s, null);
    },
    autoPlay(t, s) {
      const e = t.g;
      if ("play" !== e.ph || e.turn !== s) return;
      const n = e.hands[s],
        a = t.rules.flush,
        l = Math.max(...n);
      if (!e.last) {
        if (t.seats[s].me || t.seats[s].gone) return this.timeoutPlay(t, s);
        if (U(n, a) && (!e.first || n.includes(e.must)))
          return this.play(t, s, n.slice());
        const o = e.first ? e.must : Math.min(...n),
          r = n.filter((t) => t >> 2 == o >> 2),
          i =
            n.length >= 5
              ? H(n, 5)
                  .map((t) => ({ x: t, t: U(t, a) }))
                  .filter((t) => t.t && t.x.includes(o))
                  .sort((t, s) => t.t.cat - s.t.cat || R(t.t.key, s.t.key))[0]
              : null;
        let d =
          i && i.t.cat <= 3
            ? i.x
            : r.length >= 2
              ? [o].concat(
                  r.filter((t) => t !== o).slice(0, r.length >= 3 ? 2 : 1),
                )
              : [this.nextOne(t, s) && !e.first ? l : o];
        return (
          this.legal(t, s, d) &&
            (d = [e.first ? e.must : this.nextOne(t, s) ? l : o]),
          this.play(t, s, d)
        );
      }
      let o = O(n, e.last, a);
      if (
        (1 === e.last.n &&
          this.nextOne(t, s) &&
          (o = o.filter((t) => t[0] === l)),
        !o.length)
      )
        return this.play(t, s, null);
      this.play(t, s, o[0]);
    },
    play(t, s, e) {
      const n = t.g,
        a = n.hands.length;
      if ("play" !== n.ph || n.turn !== s) return !1;
      if (e) {
        if (this.legal(t, s, e)) return !1;
        if (
          ((v = null),
          (n.hands[s] = n.hands[s].filter((t) => !e.includes(t))),
          (n.plays[s] = e.slice().sort(Y)),
          (n.last = U(e, t.rules.flush)),
          (n.lastSeat = s),
          (n.first = !1),
          !n.hands[s].length)
        )
          return ((n.sel = []), this.finish(t, s), !0);
      } else {
        if (!n.last) return !1;
        if (
          1 === n.last.n &&
          this.nextOne(t, s) &&
          O(n.hands[s], n.last, t.rules.flush).length &&
          0 === s &&
          !t.auto
        )
          return !1;
        ((v = null), (n.plays[s] = "pass"));
      }
      return /*design-1214af*/ (
        0 === s && (n.sel = []),
        (n.hint = 0),
        (n.turn = (s + 1) % a),
        n.turn === n.lastSeat
          ? ((n.last = null),
            (n.plays = n.plays.map((t, s) => (s === n.lastSeat ? t : null))),
            c(() => {
              t.g !== n ||
                n.last ||
                "play" !== n.ph ||
                ((n.plays[n.lastSeat] = null), Vt());
            }, 600))
          : (n.plays[n.turn] = null),
        this.step(t),
        !0
      );
    },
    finish(t, s) {
      const e = t.g,
        n = e.hands.length,
        a = t.rules,
        l = Array(n).fill(0),
        o = [];
      e.ph = "over";
      for (let t = 0; t < n; t++) {
        if (t === s) continue;
        const n = e.hands[t].length,
          r = "ladder" === a.scoring ? (n >= 13 ? 3 : n >= 10 ? 2 : 1) : 1,
          i = n * r * a.base;
        ((l[t] = -i),
          (l[s] += i),
          (o[t] =
            "ladder" === a.scoring
              ? {
                  desc: `剩 ${n} 张 × ${r}`,
                  calc: `剩 ${n} 张 × ${r} × 底分 ${a.base}`,
                }
              : { desc: `剩 ${n} 张`, calc: `剩 ${n} 张 × 底分 ${a.base}` }));
      }
      ((o[s] = { desc: "先出完", calc: "先出完" }),
        0 === s ? w(t, "first") : 13 === e.hands[0].length && w(t, "shut"),
        x(t, "best", l[0]),
        c(
          () =>
            j({
              title: (0 === s ? "" : __n6(t.seats[s].name)) + "先出完",
              win: 0 === s,
              delta: l,
              rows: o,
              left: e.hands,
              detail: [
                ["底分", a.base],
                ["计分方式", "ladder" === a.scoring ? "阶梯计分" : "按张计分"],
                ...("ladder" === a.scoring
                  ? [["阶梯倍率", "1–9 张 ×1 · 10–12 张 ×2 · 13 张 ×3"]]
                  : []),
              ],
            }),
          900,
        ),
        Vt());
    },
  };
  const K = (t) =>
      53 === t
        ? "大王"
        : 52 === t
          ? "小王"
          : ["方块", "梅花", "红心", "黑桃"][3 & t] + " " + X[t >> 2],
    Z = (t) => {
      const s = 3 + (t >> 2);
      return 15 === s ? 2 : s;
    };
  function q(t) {
    const s = t.map(Z).sort(Y),
      e = t.every((s) => (3 & s) == (3 & t[0])),
      n = {};
    s.forEach((t) => (n[t] = (n[t] || 0) + 1));
    const a = Object.keys(n)
        .map(Number)
        .sort((t, s) => n[s] - n[t] || s - t),
      l = a.map((t) => n[t]);
    let o = 0;
    return (
      5 === a.length &&
        (s[0] - s[4] === 4 ? (o = s[0]) : "14,5,4,3,2" === s.join() && (o = 5)),
      o && e
        ? [8, o]
        : 4 === l[0]
          ? [7, ...a]
          : 3 === l[0] && 2 === l[1]
            ? [6, ...a]
            : e
              ? [5, ...s]
              : o
                ? [4, o]
                : 3 === l[0]
                  ? [3, ...a]
                  : 2 === l[0] && 2 === l[1]
                    ? [2, ...a]
                    : 2 === l[0]
                      ? [1, ...a]
                      : [0, ...s]
    );
  }
  function N(t) {
    const s = t.map(Z).sort(Y);
    return s[0] === s[2]
      ? [3, s[0]]
      : s[0] === s[1]
        ? [1, s[0], s[2]]
        : s[1] === s[2]
          ? [1, s[1], s[0]]
          : [0, ...s];
  }
  const G = [
    "散牌",
    "一对",
    "两对",
    "三条",
    "顺子",
    "同花",
    "葫芦",
    "四条",
    "同花顺",
  ];
  function W(t) {
    return (
      3 === t.head.length &&
      5 === t.mid.length &&
      5 === t.tail.length &&
      R(q(t.tail), q(t.mid)) >= 0 &&
      R(q(t.mid), N(t.head)) >= 0
    );
  }
  function F(t, s) {
    const e = [...Array(13).keys()],
      n = [0, 2, 5, 8, 11, 13, 17, 26, 32],
      a = [0, 4, 0, 16];
    let l = null,
      o = -1;
    const r = (t, s) => s[t[0]] + (t[1] || 0) / 15 + (t[2] || 0) / 300;
    return (
      H(e, 5).forEach((i) => {
        const d = i.map((s) => t[s]),
          c = q(d),
          p = e.filter((t) => !i.includes(t));
        H(p, 5).forEach((e) => {
          const i = e.map((s) => t[s]),
            f = q(i);
          if (R(c, f) < 0) return;
          const u = p.filter((t) => !e.includes(t)).map((s) => t[s]),
            h = N(u);
          if (R(f, h) < 0) return;
          const A = c[0] + "-" + f[0] + "-" + h[0];
          if (A === s) return;
          const v = r(c, n) + 1.1 * r(f, n) + 1.2 * r(h, a);
          v > o && ((o = v), (l = { head: u, mid: i, tail: d, key: A }));
        });
      }),
      l && ["head", "mid", "tail"].forEach((t) => l[t].sort(Y)),
      l
    );
  }
  const L = (t) => {
      const s = t.slice().sort((t, s) => t - s);
      return (
        (s[1] === s[0] + 1 && s[2] === s[1] + 1) ||
        (2 === s[0] && 3 === s[1] && 14 === s[2])
      );
    },
    $ = (t) => {
      const s = t.slice().sort((t, s) => t - s);
      return (
        s.every((t, e) => 0 === e || t === s[e - 1] + 1) ||
        "2,3,4,5,14" === s.join()
      );
    };
  function _(t) {
    if (!t || 13 !== t.length) return null;
    const s = t.map(Z),
      e = {},
      n = [0, 0, 0, 0];
    (s.forEach((t) => (e[t] = (e[t] || 0) + 1)), t.forEach((t) => n[3 & t]++));
    const a = Object.keys(e).length;
    if (13 === a && n.some((t) => 13 === t))
      return { name: "至尊青龙", pts: 26 };
    if (13 === a) return { name: "一条龙", pts: 13 };
    if (6 === Object.values(e).reduce((t, s) => t + (s >> 1), 0))
      return { name: "六对半", pts: 3 };
    const l = [...Array(13).keys()];
    for (const t of H(l, 3)) {
      if (!L(t.map((t) => s[t]))) continue;
      const e = l.filter((s) => !t.includes(s));
      for (const t of H(e.slice(1), 4)) {
        const n = [e[0]].concat(t);
        if (
          $(n.map((t) => s[t])) &&
          $(e.filter((t) => !n.includes(t)).map((t) => s[t]))
        )
          return { name: "三顺子", pts: 3 };
      }
    }
    return ["13", "10,3", "8,5", "5,5,3"].includes(
      n
        .filter(Boolean)
        .sort((t, s) => s - t)
        .join(),
    )
      ? { name: "三同花", pts: 3 }
      : null;
  }
  k.sss = {
    start(t) {
      const s = t.rules.players,
        a = n([...Array(52).keys()]),
        l = [];
      for (let t = 0; t < s; t++)
        l.push(a.splice(0, 13).sort((t, s) => Z(s) - Z(t) || s - t));
      const o = (t.g = {
        ph: "arrange",
        hands: l,
        arr: { head: [], mid: [], tail: [] },
        pick: null,
        done: Array(s).fill(!1),
        arrs: Array(s).fill(null),
        recs: null,
        score: null,
        sp: l.map((s) => (t.rules.special ? _(s) : null)),
      });
      (Vt(),
        c(() => {
          if (t.g !== o) return;
          const s = F(l[0]),
            e = F(l[0], s.key);
          ((o.recs = e ? [s, e] : [s]), Vt(), t.auto && this.submit(t, 0, s));
        }, 60));
      for (let n = 1; n < s; n++)
        c(
          () => {
            t.g === o && this.submit(t, n, F(l[n]));
          },
          1800 + e(4e3),
        );
      t.auto ||
        Jt(t.rules.secs || 60, () => {
          const s = W(o.arr) ? o.arr : o.recs ? o.recs[0] : F(l[0]),
            e = W(o.arr);
          (this.submit(t, 0, s),
            Rt(
              o.sp[0]
                ? `时间到，已按${o.sp[0].name}提交`
                : e
                  ? "已超时，按当前摆法提交"
                  : "已超时，系统已自动摆牌",
            ));
        });
    },
    submit(t, s, e) {
      const n = t.g;
      return !(
        "arrange" !== n.ph ||
        n.done[s] ||
        (!n.sp[s] ||
          (e && W(e)) ||
          (e = (0 === s && n.recs && n.recs[0]) || F(n.hands[s])),
        !e ||
          !W(e) ||
          ((n.done[s] = !0),
          (n.arrs[s] = {
            head: e.head.slice(),
            mid: e.mid.slice(),
            tail: e.tail.slice(),
          }),
          0 === s && ((v = null), (n.arr = n.arrs[0])),
          n.done.every(Boolean)
            ? ((n.score = (function (t, s, e) {
                const n = t.length,
                  a = Array(n).fill(0),
                  l = t.map(() => [0, 0, 0]),
                  o = t.map(() => []),
                  r = t.map((t) => [N(t.head), q(t.mid), q(t.tail)]),
                  i = (t, e) =>
                    s.bonus
                      ? 0 === t
                        ? 3 === e
                          ? 3
                          : 1
                        : 1 === t
                          ? { 6: 2, 7: 8, 8: 10 }[e] || 1
                          : { 7: 4, 8: 5 }[e] || 1
                      : 1,
                  d = [];
                e = e || t.map(() => null);
                for (let t = 0; t < n; t++)
                  for (let a = t + 1; a < n; a++) {
                    if (e[t] || e[a]) {
                      const s = e[t] ? e[t].pts : 0,
                        n = e[a] ? e[a].pts : 0;
                      d.push({
                        i: t,
                        j: a,
                        p: [0, 0, 0],
                        mul: 1,
                        sp: s > n ? s : s < n ? -n : 0,
                        spec: !0,
                      });
                      continue;
                    }
                    const n = [0, 0, 0];
                    let l = 0,
                      c = 0;
                    for (let s = 0; s < 3; s++) {
                      const e = R(r[t][s], r[a][s]);
                      e > 0
                        ? ((n[s] = i(s, r[t][s][0])), l++)
                        : e < 0 && ((n[s] = -i(s, r[a][s][0])), c++);
                    }
                    let p = 1;
                    (s.shoot && 3 === l && ((p = 2), o[t].push(a)),
                      s.shoot && 3 === c && ((p = 2), o[a].push(t)),
                      d.push({ i: t, j: a, p: n, mul: p }));
                  }
                return (
                  d.forEach((t) => {
                    let e = t.mul;
                    if (
                      ((t.sweep = !1),
                      !s.sweep ||
                        4 !== n ||
                        (3 !== o[t.i].length && 3 !== o[t.j].length) ||
                        ((e *= 2), (t.sweep = !0)),
                      (t.m = e),
                      t.spec)
                    ) {
                      const e = t.sp * s.base;
                      return ((a[t.i] += e), void (a[t.j] -= e));
                    }
                    t.p.forEach((n, o) => {
                      const r = n * e * s.base;
                      ((l[t.i][o] += r),
                        (l[t.j][o] -= r),
                        (a[t.i] += r),
                        (a[t.j] -= r));
                    });
                  }),
                  { delta: a, lane: l, shots: o, ev: r, pairs: d, sp: e }
                );
              })(n.arrs, t.rules, n.sp)),
              (n.ph = "show"),
              (n.__t29 = Date.now() + 250),
              Vt(),
              c(() => {
                t.g === n && "show" === n.ph && Vt();
              }, __s29T + 300),
              ((S) => {
                const k = () => {
                  t.g === n &&
                    "show" === n.ph &&
                    (A && "pair" === A.n ? c(k, 800) : S.finish(t));
                };
                c(
                  k,
                  (t.auto || i ? 2500 : 7600) +
                    (n.score && n.score.sp && n.score.sp.some((x) => x)
                      ? 0
                      : __s29T),
                );
              })(this))
            : Vt(),
          0))
      );
    },
    finish(t) {
      const s = t.g;
      if ("show" !== s.ph) return;
      s.ph = "over";
      const e = s.score,
        n = s.hands.length,
        a = e.delta.map((t, s) =>
          e.sp[s]
            ? {
                desc: `特殊牌型 · ${e.sp[s].name}`,
                calc: `${e.sp[s].name} ${e.sp[s].pts} 分`,
              }
            : {
                desc:
                  e.lane[s].map(l).join(" / ") +
                  (e.shots[s].length ? ` · 打枪 ${e.shots[s].length} 人` : ""),
                calc: `头道 ${l(e.lane[s][0])}，中道 ${l(e.lane[s][1])}，尾道 ${l(e.lane[s][2])}`,
              },
        );
      (w(t, "shoot", e.shots[0].length),
        w(t, "shot", e.shots.filter((t, s) => s && t.includes(0)).length),
        4 === n && 3 === e.shots[0].length && w(t, "sweep"),
        e.sp[0] && w(t, "special"),
        j({
          title: e.delta[0] > 0 ? "胜利" : e.delta[0] < 0 ? "失败" : "平局",
          win: e.delta[0] > 0,
          delta: e.delta,
          rows: a,
          detail: [
            ["底分", t.rules.base],
            ["牌型加分", t.rules.bonus ? "开" : "关"],
            ["打枪", t.rules.shoot ? "开" : "关"],
            ...(4 === n ? [["全垒打", t.rules.sweep ? "开" : "关"]] : []),
            [
              "特殊牌型",
              t.rules.special
                ? e.sp.some(Boolean)
                  ? e.sp
                      .map((s, e) =>
                        s ? `${__n6(t.seats[e].name)} ${s.name}` : "",
                      )
                      .filter(Boolean)
                      .join("、")
                  : "开，本局无人命中"
                : "关",
            ],
          ],
        }));
    },
  };
  const tt = { pure: 3, hard: 2, soft: 1 };
  function st(t, s = -1) {
    return t.slice().sort((t, e) => (T(e) === s) - (T(t) === s) || V(t, e));
  }
  function et(t, s = {}) {
    const e = void 0 === s.lz || null === s.lz ? -1 : s.lz,
      n = s.dk || 1,
      a = t.length,
      l = [];
    if (!a) return l;
    const o = Array(15).fill(0);
    let r = 0;
    t.forEach((t) => {
      const s = T(t);
      s === e ? r++ : o[s]++;
    });
    const i = [];
    for (let t = 0; t < 15; t++) o[t] && i.push(t);
    const d = (t, s, e) => {
        ((e = e || {}),
          l.some(
            (n) => n.t === t && n.r === s && (n.cls || "") === (e.cls || ""),
          ) || l.push(Object.assign({ t: t, r: s, n: a }, e)));
      },
      c = (t, s, e) => {
        1 === a
          ? d("single", t, { as: e })
          : 2 === a
            ? d("pair", t, { as: e })
            : 3 === a
              ? d("triple", t, { as: e })
              : (1 === n ? 4 === a : a >= 4) && d("bomb", t, { cls: s, as: e });
      };
    if (i.length) {
      if (1 === i.length) {
        const t = i[0];
        t >= 13
          ? r || (1 !== a && (2 !== a || 2 !== n)) || c(t, "hard", [])
          : c(t, r ? "soft" : "hard", Array(r).fill(t));
      }
    } else c(e, "pure", Array(r).fill(e));
    (r || 1 !== n || 2 !== a || 1 !== o[13] || 1 !== o[14] || d("rocket", 99),
      r || 2 !== n || 4 !== a || 2 !== o[13] || 2 !== o[14] || d("rocket", 99));
    const p = o[13] + o[14];
    if (i.length && !p && !o[12]) {
      const t = i[0],
        s = i[i.length - 1],
        e = (e, n, l) => {
          if (a % e || a / e < n || i.some((t) => o[t] > e)) return;
          const r = a / e;
          for (let n = 11; n >= r - 1; n--) {
            const a = n - r + 1;
            if (t < a || s > n) continue;
            const i = [];
            for (let t = n; t >= a; t--)
              for (let s = o[t]; s < e; s++) i.push(t);
            d(l, n, { as: i });
          }
        };
      (e(1, 5, "st"), e(2, 3, "ps"));
    }
    const f = (t, s, n) => {
      const a = {};
      t.forEach((t) => (a[t] = (a[t] || 0) + 1));
      const l = [];
      for (const t in a)
        if (a[t] % 2) {
          if (+t >= 13) return !1;
          l.push(+t);
        }
      if (l.length > s || (s - l.length) % 2) return !1;
      l.sort(Y).forEach((t) => n.push(t));
      for (let t = l.length; t < s; t++) n.push(e);
      return !0;
    };
    if (i.length)
      for (let t = Math.floor(a / 3); t >= 1; t--) {
        const s = a === 3 * t ? 0 : a === 4 * t ? 1 : a === 5 * t ? 2 : -1;
        if (!(s < 0 || (1 === t && 0 === s)))
          for (let n = 1 === t ? 12 : 11; n >= t - 1; n--) {
            const l = n - t + 1,
              i = [];
            let c = 0,
              p = !0,
              u = !1;
            for (let t = n; t >= l; t--) {
              (o[t] > 3 && (p = !1), o[t] && (u = !0));
              for (let s = o[t]; s < 3; s++) (c++, i.push(t));
            }
            if (!p || c > r || (!u && (1 !== t || n !== e))) continue;
            const h = r - c,
              A = [];
            for (let t = 0; t < 15; t++)
              if (t < l || t > n) for (let s = 0; s < o[t]; s++) A.push(t);
            if (A.length + h === a - 3 * t)
              if (0 === s) d("pl0", n, { m: t, as: i });
              else if (1 === s) {
                for (let t = 0; t < h; t++) i.push(e);
                d(1 === t ? "t1" : "pl1", n, { m: t, as: i });
              } else
                f(A, h, i) && d(1 === t ? "t2" : "pl2", n, { m: t, as: i });
          }
      }
    if (i.length && (6 === a || 8 === a))
      for (let t = 12; t >= 0; t--) {
        if (o[t] > 4 || (!o[t] && t !== e)) continue;
        const s = 4 - o[t];
        if (s > r) continue;
        const n = Array(s).fill(t),
          l = r - s,
          i = [];
        for (let s = 0; s < 15; s++)
          if (s !== t) for (let t = 0; t < o[s]; t++) i.push(s);
        if (i.length + l === a - 4)
          if (6 === a) {
            for (let t = 0; t < l; t++) n.push(e);
            d("f2", t, { as: n });
          } else f(i, l, n) && d("f4", t, { as: n });
      }
    return l;
  }
  function nt(t, s) {
    return et(t, s)[0] || null;
  }
  function at(t, s, e = 1) {
    if (!s) return !0;
    if ("rocket" === t.t) return "rocket" !== s.t;
    if ("rocket" === s.t) return !1;
    if ("bomb" === t.t) {
      if ("bomb" !== s.t) return !0;
      if (2 === e && t.n !== s.n) return t.n > s.n;
      const n = tt[t.cls || "hard"],
        a = tt[s.cls || "hard"];
      return n !== a ? n > a : t.r > s.r;
    }
    return t.t === s.t && t.n === s.n && t.r > s.r;
  }
  function lt(t, s, e = {}) {
    const n = e.dk || 1,
      a = { lz: void 0 === e.lz ? -1 : e.lz, dk: n },
      l = e.wild ? a.lz : -1,
      o = {},
      r = [];
    t.forEach((t) => {
      const s = T(t);
      s === l ? r.push(t) : (o[s] = o[s] || []).push(t);
    });
    const i = (t) => (o[t] ? o[t].length : 0),
      d = r.length,
      c = [],
      p = [],
      f = [],
      u = [],
      h = {},
      A = Object.keys(o)
        .map(Number)
        .sort((t, s) => t - s),
      v = (t, e) => {
        if (!t) return;
        const l = t
          .slice()
          .sort((t, s) => t - s)
          .join();
        if (h[l]) return;
        const o = et(t, a).find((t) => at(t, s, n));
        o &&
          ((h[l] = 1),
          (t.t = o),
          ("rocket" === o.t ? u : "bomb" === o.t ? f : e ? p : c).push(t));
      },
      m = (t) => {
        let s = 0;
        const e = [];
        for (const [n, a] of t) {
          const t = Math.min(a, i(n));
          if (t < a && (n >= 13 || n > 12)) return null;
          t && e.push(...o[n].slice(0, t));
          for (let n = t; n < a; n++) {
            if (s >= d) return null;
            e.push(r[s++]);
          }
        }
        return { cards: e, wi: s };
      },
      b = (t) =>
        A.filter((s) => !t.includes(s)).sort(
          (t, s) => (i(t) >= 4) - (i(s) >= 4) || i(t) - i(s) || t - s,
        ),
      g = (t, s, e) => {
        const n = [];
        for (const e of b(t)) for (const t of o[e]) n.length < s && n.push(t);
        for (; n.length < s && e < d;) n.push(r[e++]);
        return n.length === s ? n : null;
      },
      y = (t, s, e) => {
        const n = [],
          a = [];
        for (const e of b(t)) {
          if (n.length >= 2 * s) break;
          i(e) >= 2 ? n.push(o[e][0], o[e][1]) : e <= 12 && a.push(e);
        }
        for (const t of a) {
          if (n.length >= 2 * s || e >= d) break;
          n.push(o[t][0], r[e++]);
        }
        for (; n.length < 2 * s && e + 1 < d;) n.push(r[e++], r[e++]);
        return n.length === 2 * s ? n : null;
      };
    if (s && "bomb" !== s.t && "rocket" !== s.t) {
      const t = s;
      if (
        ("single" === t.t &&
          (b([])
            .filter((s) => s > t.r)
            .sort((t, s) => (i(t) >= 4) - (i(s) >= 4) || i(t) - i(s) || t - s)
            .forEach((t) => v([o[t][0]], 0)),
          d && l > t.r && v([r[0]], 0)),
        "pair" === t.t)
      ) {
        for (let s = t.r + 1; s <= 14; s++)
          i(s) >= 2
            ? v(o[s].slice(0, 2), 0)
            : 1 === i(s) && d && s <= 12 && v([o[s][0], r[0]], 1);
        d >= 2 && l > t.r && v(r.slice(0, 2), 0);
      }
      if (
        "triple" === t.t ||
        "t1" === t.t ||
        "t2" === t.t ||
        "f2" === t.t ||
        "f4" === t.t
      ) {
        const s = "f" === t.t[0] ? 4 : 3;
        for (let e = t.r + 1; e <= 12; e++) {
          if (!i(e) && e !== l) continue;
          const n = m([[e, s]]);
          if (!n) continue;
          const a =
            "triple" === t.t
              ? []
              : "t1" === t.t
                ? g([e], 1, n.wi)
                : "t2" === t.t
                  ? y([e], 1, n.wi)
                  : "f2" === t.t
                    ? g([e], 2, n.wi)
                    : y([e], 2, n.wi);
          a &&
            v(
              n.cards.concat(a),
              n.cards.concat(a).filter((t) => r.includes(t)).length,
            );
        }
      }
      if ("st" === t.t || "ps" === t.t || t.t.startsWith("pl")) {
        const s = "st" === t.t ? 1 : "ps" === t.t ? 2 : 3,
          e = "st" === t.t ? t.n : "ps" === t.t ? t.n / 2 : t.m;
        for (let n = t.r + 1; n <= 11; n++) {
          const a = [];
          for (let t = n - e + 1; t <= n; t++) a.push(t);
          if (a[0] < 0) continue;
          const l = m(a.map((t) => [t, s]));
          if (!l) continue;
          let o = l.cards;
          if ("pl1" === t.t) {
            const t = g(a, e, l.wi);
            if (!t) continue;
            o = o.concat(t);
          }
          if ("pl2" === t.t) {
            const t = y(a, e, l.wi);
            if (!t) continue;
            o = o.concat(t);
          }
          v(o, o.filter((t) => r.includes(t)).length);
        }
      }
    }
    if (!s || "rocket" !== s.t) {
      for (let t = 0; t <= 12; t++) {
        const s = i(t);
        if (1 === n)
          4 === s
            ? v(o[t].slice(), 0)
            : s >= 1 && s + d >= 4 && v(o[t].concat(r.slice(0, 4 - s)), 4 - s);
        else
          for (let e = 4; e <= s + d; e++)
            e <= s
              ? v(o[t].slice(0, e), 0)
              : s >= 1 && v(o[t].concat(r.slice(0, e - s)), e - s);
      }
      if (d >= 4)
        for (let t = 4; t <= (1 === n ? 4 : d); t++) v(r.slice(0, t), 0);
    }
    return (
      s &&
        (1 === n && i(13) && i(14) && v([o[13][0], o[14][0]], 0),
        2 === n && 2 === i(13) && 2 === i(14) && v(o[13].concat(o[14]), 0)),
      f.sort((t, s) => (at(t.t, s.t, n) ? 1 : at(s.t, t.t, n) ? -1 : 0)),
      c.concat(p, f, u)
    );
  }
  function ot(t, s = {}) {
    if (et(t, { lz: -1, dk: s.dk || 1 }).length) return t.slice();
    const e = E(t),
      n = Object.keys(e)
        .map(Number)
        .sort((t, s) => t - s),
      a = (t) => (e[t] ? e[t].length : 0),
      l = (t) => a(t) >= 4,
      o = n.find((t) => !l(t) && t < 13);
    if (void 0 === o) {
      const t = n.find(l);
      return void 0 !== t ? e[t].slice() : [e[n[0]][0]];
    }
    if (1 === a(o)) {
      let t = o;
      for (; t + 1 <= 11 && a(t + 1) >= 1 && !l(t + 1);) t++;
      if (t - o + 1 >= 5) {
        const s = [];
        for (let n = o; n <= t; n++) s.push(e[n][0]);
        return s;
      }
      return [e[o][0]];
    }
    if (2 === a(o)) {
      let t = o;
      for (; t + 1 <= 11 && 2 === a(t + 1);) t++;
      if (t - o + 1 >= 3) {
        const s = [];
        for (let n = o; n <= t; n++) s.push(...e[n]);
        return s;
      }
      return e[o].slice();
    }
    const r = n.filter((t) => t !== o && !l(t)),
      i = r.find((t) => 1 === a(t)),
      d = r.find((t) => 2 === a(t));
    return void 0 !== i && i < 11
      ? e[o].concat([e[i][0]])
      : void 0 !== d && d < 10
        ? e[o].concat(e[d])
        : e[o].slice();
  }
  const rt = { pure: "纯癞子炸", hard: "硬炸", soft: "软炸" };
  function it(t) {
    return "bomb" === t.t
      ? t.cls && "hard" !== t.cls
        ? rt[t.cls]
        : t.n > 4
          ? t.n + " 张炸弹"
          : "炸弹"
      : {
          single: "单张",
          pair: "对子",
          triple: "三张",
          t1: "三带一",
          t2: "三带一对",
          st: "顺子",
          ps: "连对",
          pl0: "飞机",
          pl1: "飞机带单",
          pl2: "飞机带对",
          f2: "四带二",
          f4: "四带两对",
          rocket: "王炸",
        }[t.t];
  }
  k.ddz = {
    opt: (t) => ({ lz: void 0 === t.lz ? -1 : t.lz, dk: t.dk || 1 }),
    start(t) {
      const s = t.rules.players,
        a = 4 === s ? 2 : 1,
        l = 2 === a ? 25 : 17,
        o = 2 === a ? 8 : 3,
        r = [];
      let i,
        d = !1;
      if (
        t.rules.noShuffle &&
        3 === s &&
        t.prevDeck &&
        54 === t.prevDeck.length
      ) {
        const n = 1 + e(53);
        ((i = t.prevDeck.slice(n).concat(t.prevDeck.slice(0, n))), (d = !0));
        for (let t = 0; t < s; t++) r.push([]);
        let a = 0;
        ([6, 6, 5].forEach((t) => {
          for (let e = 0; e < s; e++)
            (r[e].push(...i.slice(a, a + t)), (a += t));
        }),
          (i = i.slice(a)));
      } else {
        i = n([...Array(54 * a).keys()]);
        for (let t = 0; t < s; t++) r.push(i.splice(0, l));
      }
      const c = t.g && t.g.redeal ? t.g : null;
      ((t.g = {
        ph: "bid",
        dk: a,
        lz: -1,
        kept: d,
        hands: r.map((t) => st(t)),
        bottom: st(i.slice(0, o)),
        bids: Array(s).fill(null),
        first: (t.round - 1) % s,
        turn: (t.round - 1) % s,
        best: 0,
        bestSeat: -1,
        mul: 1,
        lord: -1,
        last: null,
        lastSeat: -1,
        plays: Array(s).fill(null),
        cnt: Array(s).fill(0),
        dbl: Array(s).fill(1),
        dblDone: Array(s).fill(!1),
        sel: [],
        hint: 0,
        redeal: c ? c.redeal : 0,
        out: [],
        bombs: [],
        eff: {},
      }),
        this.step(t));
    },
    step(t) {
      const s = t.g,
        n = t.seats[s.turn].me && !t.auto;
      (Vt(),
        "bid" === s.ph
          ? n
            ? Jt(10, () => qt.bid({ v: 0 }))
            : c(
                () =>
                  this.bid(
                    t,
                    s.turn,
                    t.seats[s.turn].me || t.seats[s.turn].gone
                      ? 0
                      : this.botBid(s, s.turn),
                  ),
                1100 + e(700),
              )
          : "play" === s.ph &&
            (n
              ? Jt(20, () => this.timeoutPlay(t, s.turn))
              : c(
                  () => this.autoPlay(t, s.turn),
                  t.seats[s.turn].me ? 700 : 1200 + e(1000),
                )));
    },
    botBid(t, s) {
      const e = t.hands[s];
      let n = 0;
      e.forEach((t) => {
        const s = T(t);
        n += 14 === s ? 4 : 13 === s ? 3 : 12 === s ? 2 : 11 === s ? 1 : 0;
      });
      const a = E(e);
      n += 3 * Object.values(a).filter((t) => t.length >= 4).length;
      const l = 2 === t.dk ? 1.5 : 1,
        o = n >= 10 * l ? 3 : n >= 7 * l ? 2 : n >= 5 * l ? 1 : 0;
      return o > t.best ? o : 0;
    },
    bid(t, s, n) {
      const a = t.g,
        l = a.hands.length;
      if ("bid" !== a.ph || a.turn !== s) return;
      ((v = null),
        (a.bids[s] = n),
        n > a.best && ((a.best = n), (a.bestSeat = s)));
      const o = a.bids.every((t) => null !== t);
      if (3 === n || o) {
        if (a.bestSeat < 0) {
          if (!(a.redeal >= 2))
            return (
              a.redeal++,
              Rt("无人叫地主，重新发牌"),
              c(() => this.start(t), 900),
              void Vt()
            );
          ((a.best = 1), (a.bestSeat = a.first));
        }
        return (
          (a.lord = a.bestSeat),
          (a.hands[a.lord] = a.hands[a.lord].concat(a.bottom)),
          (a.redeal = 0),
          "laizi" === t.tpl && (a.lz = e(13)),
          (a.hands = a.hands.map((t) => st(t, a.lz))),
          t.rules.double
            ? ((a.ph = "double"),
              Vt(),
              t.seats.forEach((s, n) => {
                (s.me && !t.auto) ||
                  c(() => this.dbl(t, n, !s.me && 0 === e(4)), 600 + 200 * n);
              }),
              void (t.auto || Jt(10, () => qt.dbl({ v: 0 }))))
            : ((a.ph = "play"), (a.turn = a.lord), void this.step(t))
        );
      }
      ((a.turn = (s + 1) % l), this.step(t));
    },
    dbl(t, s, e) {
      const n = t.g;
      "double" !== n.ph ||
        n.dblDone[s] ||
        ((n.dblDone[s] = !0),
        (n.dbl[s] = e ? 2 : 1),
        n.dblDone.every(Boolean)
          ? ((v = null), (n.ph = "play"), (n.turn = n.lord), this.step(t))
          : Vt());
    },
    team: (t, s, e) => (s === t.lord) == (e === t.lord),
    timeoutPlay(t, s) {
      const e = t.g;
      if ("play" !== e.ph || e.turn !== s) return;
      if (e.last) return this.play(t, s, null);
      const a = e.hands[s];
      let m = a[0];
      for (const c of a) T(c) <= T(m) && (m = c);
      return this.play(t, s, [m], nt([m], { lz: -1, dk: e.dk }));
    },
    autoPlay(t, s) {
      const e = t.g;
      if ("play" !== e.ph || e.turn !== s) return;
      const n = e.hands[s],
        a = { lz: e.lz, dk: e.dk, wild: !1 };
      if (!e.last) {
        if (t.seats[s].me || t.seats[s].gone) return this.timeoutPlay(t, s);
        const l = ot(n, a);
        return this.play(t, s, l, nt(l, { lz: -1, dk: e.dk }));
      }
      const l = lt(n, e.last, a);
      if (!l.length) return this.play(t, s, null);
      const o = l[0],
        r = o.t,
        i = "bomb" === r.t || "rocket" === r.t;
      if (this.team(e, s, e.lastSeat)) {
        if (
          t.seats[s].me ||
          t.seats[s].gone ||
          ((i || e.last.r >= 8 || e.hands[e.lastSeat].length <= 2) &&
            (n.length !== o.length || i))
        )
          return this.play(t, s, null);
      } else if (
        !(t.seats[s].me || t.seats[s].gone) &&
        i &&
        !(e.hands[e.lastSeat].length <= 5 || n.length <= o.length + 3)
      )
        return this.play(t, s, null);
      this.play(
        t,
        s,
        o,
        et(o, { lz: -1, dk: e.dk }).find((t) => at(t, e.last, e.dk)) || r,
      );
    },
    options(t, s) {
      const e = t.g;
      return et(s, this.opt(e)).filter((t) => at(t, e.last, e.dk));
    },
    play(t, s, e, n) {
      const a = t.g,
        l = a.hands.length;
      if ("play" !== a.ph || a.turn !== s) return !1;
      if (((v = null), e)) {
        const l = this.options(t, e);
        if (!l.length) return !1;
        const o = (n && l.find((t) => t.t === n.t && t.r === n.r)) || l[0],
          r = a.lz >= 0;
        if (r && o.as) {
          const t = e.filter((t) => T(t) === a.lz);
          o.as.forEach((s, e) => {
            void 0 !== t[e] && s !== a.lz && (a.eff[t[e]] = s);
          });
        }
        const i = (t) => (void 0 !== a.eff[t] ? a.eff[t] : T(t));
        if (
          ((a.hands[s] = a.hands[s].filter((t) => !e.includes(t))),
          (a.plays[s] = e.slice().sort((t, s) => i(s) - i(t) || V(t, s))),
          (a.last = o),
          (a.lastSeat = s),
          a.cnt[s]++,
          a.out.push(...e),
          ("bomb" !== o.t && "rocket" !== o.t) ||
            ((a.mul *= !r || ("rocket" !== o.t && "soft" === o.cls) ? 2 : 4),
            a.bombs.push(
              "rocket" === o.t
                ? 2 === a.dk
                  ? "天王炸"
                  : "王炸"
                : r
                  ? rt[o.cls || "hard"]
                  : "炸弹",
            ),
            0 === s && (a.myBombs = (a.myBombs || 0) + 1)),
          !a.hands[s].length)
        )
          return ((a.sel = []), this.finish(t, s), !0);
      } else {
        if (!a.last) return !1;
        a.plays[s] = "pass";
      }
      return /*design-1214af*/ (
        0 === s && (a.sel = []),
        (a.hint = 0),
        (a.turn = (s + 1) % l),
        a.turn === a.lastSeat
          ? ((a.last = null),
            (a.plays = a.plays.map((t, s) => (s === a.lastSeat ? t : null))),
            c(() => {
              t.g !== a ||
                a.last ||
                "play" !== a.ph ||
                ((a.plays[a.lastSeat] = null), Vt());
            }, 600))
          : (a.plays[a.turn] = null),
        this.step(t),
        !0
      );
    },
    finish(t, s) {
      const e = t.g,
        n = e.hands.length,
        a = t.rules,
        l = s === e.lord;
      ((e.ph = "over"), (t.prevDeck = e.out.concat(...e.hands)));
      let o = "";
      a.spring &&
        (l && e.cnt.every((t, s) => s === e.lord || 0 === t) && (o = "春天"),
        l || 1 !== e.cnt[e.lord] || (o = "反春"));
      const r = e.mul * (o ? 2 : 1),
        i = Array(n).fill(0),
        d = [];
      for (let t = 0; t < n; t++) {
        if (t === e.lord) continue;
        let s = e.best * r * e.dbl[e.lord] * e.dbl[t];
        const n = a.cap && s > a.cap;
        n && (s = a.cap);
        const o = a.base * s;
        ((i[t] = l ? -o : o),
          (i[e.lord] += l ? o : -o),
          (d[t] = {
            calc: `${a.base} × ${e.best} × ${r}${e.dbl[e.lord] * e.dbl[t] > 1 ? " × " + e.dbl[e.lord] * e.dbl[t] + "（加倍）" : ""}${n ? "，封顶 " + a.cap + " 倍" : ""}`,
            desc: `结算 ×${s}${n ? "（封顶）" : ""}${e.dbl[t] > 1 ? " · 加倍" : ""}`,
          }));
      }
      d[e.lord] = {
        desc: `叫 ${e.best} 分 · 公共倍数 ×${r}${e.dbl[e.lord] > 1 ? " · 加倍" : ""}`,
        calc: "地主",
      };
      const p = {};
      e.bombs.forEach((t) => (p[t] = (p[t] || 0) + 1));
      const f = Object.keys(p)
        .map((t) => t + (p[t] > 1 ? " ×" + p[t] : ""))
        .join("、");
      (0 === e.lord
        ? (w(t, "lord"), l && w(t, "lordWin"))
        : (w(t, "farm"), l || w(t, "farmWin")),
        o && w(t, "spring"),
        w(t, "bombs", e.myBombs || 0),
        x(t, "maxMul", r),
        c(
          () =>
            j({
              title: l ? "地主胜" : "农民胜",
              win: i[0] > 0,
              delta: i,
              rows: d,
              left: e.hands,
              lz: e.lz,
              detail: [
                ["底分", a.base],
                ["叫分", e.best],
                [
                  `公共倍数${f ? "（" + f + "）" : ""}${o ? "（" + o + "）" : ""}`,
                  "×" + r,
                ],
                [
                  a.cap ? `封顶 ${a.cap} 倍` : "不封顶",
                  d.some((t) => t && /封顶/.test(t.calc)) ? "已触顶" : "未触顶",
                ],
              ],
            }),
          900,
        ),
        Vt());
    },
  };
  const dt = ["一", "二", "三", "四", "五", "六", "七", "八", "九"],
    ct = ["東", "南", "西", "北", "中", "發", "白"],
    pt = ["万", "筒", "条"],
    ft = (t) => (t < 27 ? dt[t % 9] + pt[(t / 9) | 0] : ct[t - 27]),
    ut = (t) => (t < 27 ? (t / 9) | 0 : 3);
  function ht(t) {
    const s = Array(34).fill(0);
    return (t.forEach((t) => s[t]++), s);
  }
  const At = [0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33];
  function vt(t, s, e) {
    const n = t.findIndex((t) => t > 0);
    if (n < 0) return e === 3 * s;
    if (0 === s) return !1;
    const a = Math.min(t[n], 3);
    if (3 - a <= e) {
      t[n] -= a;
      const l = vt(t, s - 1, e - (3 - a));
      if (((t[n] += a), l)) return !0;
    }
    if (n < 27)
      for (let a = n; a >= n - 2; a--) {
        if (a < 0 || ((a / 9) | 0) != ((n / 9) | 0) || a % 9 > 6) continue;
        const l = [];
        let o = 0;
        for (let s = a; s < a + 3; s++) t[s] > 0 ? l.push(s) : o++;
        if (o > e) continue;
        l.forEach((s) => t[s]--);
        const r = vt(t, s - 1, e - o);
        if ((l.forEach((s) => t[s]++), r)) return !0;
      }
    return !1;
  }
  function mt(t, s, e) {
    const n = void 0 === e.wild ? -1 : e.wild;
    if (e.sc && e.void >= 0 && t.some((t) => ut(t) === e.void)) return null;
    const a = 4 - s.length;
    if (t.length !== 3 * a + 2) return null;
    const l = t.filter((t) => t !== n),
      o = t.length - l.length,
      r = ht(l),
      i = l.concat(
        s.flatMap((t, s) => (e.kg && e.kg[s] ? [t, t, t, t] : [t, t, t])),
      ),
      d = new Set(i.map(ut)),
      c = 1 === d.size && !d.has(3),
      p = 1 === d.size && d.has(3);
    let f = null;
    if (!s.length && (e.sc || e.qidui)) {
      const t = r.filter((t) => t % 2).length;
      t <= o && (o - t) % 2 == 0 && (f = "七对");
    }
    if (!(f || e.sc || s.length || l.some((t) => !At.includes(t)))) {
      const t = At.filter((t) => !r[t]).length;
      At.reduce((t, s) => t + Math.max(0, r[s] - 1), 0) <= 1 &&
        t <= o &&
        (f = "十三幺");
    }
    if (!f) {
      let t = !1,
        s = !1;
      const n = (t) => {
        let s = t < 0 ? 2 : 0;
        for (let e = 0; e < 34; e++) {
          const n = r[e];
          n &&
            (s += e === t ? (n <= 2 ? 2 - n : 5 - n) : n <= 3 ? 3 - n : 6 - n);
        }
        return s;
      };
      for (let s = -1; s < 34 && !t; s++) {
        if (s >= 0 && !r[s]) continue;
        const e = n(s);
        e <= o && (o - e) % 3 == 0 && (t = !0);
      }
      if (!t) {
        for (let t = 0; t < 34 && !s; t++)
          r[t] &&
            (r[t] >= 2 && ((r[t] -= 2), (s = vt(r, a, o)), (r[t] += 2)),
            !s && o >= 1 && (r[t]--, (s = vt(r, a, o - 1)), r[t]++));
        !s && o >= 2 && (s = vt(r, a, o - 2));
      }
      t ? (f = e.sc ? "对对胡" : "碰碰胡") : s && (f = "平胡");
    }
    return f
      ? { type: f, qing: c, zi: p, gen: ht(i).filter((t) => 4 === t).length }
      : null;
  }
  function bt(t, s, e = 0) {
    const n = t.filter((t) => ut(t) === s);
    if (n.length) return n[n.length - 1];
    const a = ht(t);
    let l = t[0],
      o = 1e9;
    return (
      [...new Set(t)].forEach((t) => {
        a[t]--;
        const s = (function (t, s) {
          const e = 4 - s;
          let n = 9;
          const a = (s, l, o, r) => {
            for (; s < 34 && 0 === t[s];) s++;
            if (s >= 34) {
              const t = 2 * (e - l) - Math.min(o, e - l) - (r ? 1 : 0);
              return void (t < n && (n = t));
            }
            (l < e &&
              (t[s] >= 3 && ((t[s] -= 3), a(s, l + 1, o, r), (t[s] += 3)),
              s < 27 &&
                s % 9 <= 6 &&
                t[s + 1] &&
                t[s + 2] &&
                (t[s]--,
                t[s + 1]--,
                t[s + 2]--,
                a(s, l + 1, o, r),
                t[s]++,
                t[s + 1]++,
                t[s + 2]++)),
              t[s] >= 2 &&
                ((t[s] -= 2),
                r || a(s, l, o, !0),
                l + o < e && a(s, l, o + 1, r),
                (t[s] += 2)),
              s < 27 &&
                l + o < e &&
                (s % 9 <= 7 &&
                  t[s + 1] &&
                  (t[s]--, t[s + 1]--, a(s, l, o + 1, r), t[s]++, t[s + 1]++),
                s % 9 <= 6 &&
                  t[s + 2] &&
                  (t[s]--, t[s + 2]--, a(s, l, o + 1, r), t[s]++, t[s + 2]++)));
            const i = t[s];
            ((t[s] = 0), a(s + 1, l, o, r), (t[s] = i));
          };
          return (a(0, 0, 0, !1), n);
        })(a, e);
        a[t]++;
        let n = 5 * (a[t] - 1);
        if (t < 27) {
          const s = t % 9;
          (s > 0 && (n += 2 * a[t - 1]),
            s < 8 && (n += 2 * a[t + 1]),
            s > 1 && (n += a[t - 2]),
            s < 7 && (n += a[t + 2]),
            (0 !== s && 8 !== s) || (n -= 0.5));
        } else n -= 0.6;
        ((n = 100 * s + n + 0.3 * Math.random()), n < o && ((o = n), (l = t)));
      }),
      l
    );
  }
  k.mj = {
    start(t) {
      const s = t.rules,
        e = s.players,
        a = "sc" === t.tpl,
        l = [];
      for (let t = 0; t < (a ? 27 : 34); t++) l.push(t, t, t, t);
      n(l);
      const o =
          a || "none" === s.horse ? 0 : "allin" === s.horse ? 1 : s.horseN,
        r = o ? l.splice(0, o) : [],
        i = [],
        d = !a && s.zhong ? 31 : -1;
      for (let t = 0; t < e; t++) i.push(l.splice(0, 13));
      const c = (t.g = {
        ph: "play",
        sc: a,
        wild: d,
        wall: l,
        horses: r,
        hands: i,
        melds: i.map(() => []),
        mk: i.map(() => []),
        river: i.map(() => []),
        dealer: t.dealer % e,
        turn: t.dealer % e,
        drawn: null,
        void: Array(e).fill(-1),
        won: Array(e).fill(!1),
        order: [],
        delta: Array(e).fill(0),
        notes: i.map(() => []),
        sel: null,
        ask: null,
        last: null,
        hit: null,
        need: -1,
        gangs: [],
        passHu: Array(e).fill(!1),
        passPong: Array(e).fill(-1),
        afterKong: !1,
        calc: [],
        swap: null,
        firstHu: null,
      });
      if ((i.forEach((t) => this.sort(c, t)), a && s.swap3)) {
        ((c.ph = "swap"),
          (c.swap = {
            pick: Array(e).fill(null),
            sel: [],
            dir: "",
            got: null,
          }));
        for (let t = 1; t < e; t++) c.swap.pick[t] = this.autoSwap(i[t]);
        return t.auto
          ? this.swapPick(t, 0, this.autoSwap(i[0]))
          : (Vt(), void Jt(15, () => this.swapPick(t, 0, this.autoSwap(i[0]))));
      }
      if (a) return this.toVoid(t);
      this.draw(t, c.turn);
    },
    sort(t, s) {
      const e = t.wild;
      return (s.sort((t, s) => (t === e ? -1 : t) - (s === e ? -1 : s)), s);
    },
    autoSwap(t) {
      const s = [0, 1, 2].map((s) =>
          t.filter((t) => ut(t) === s).sort((t, s) => t - s),
        ),
        e = [0, 1, 2]
          .filter((t) => s[t].length >= 3)
          .sort((t, e) => s[t].length - s[e].length || t - e);
      return s[e[0]].slice(0, 3);
    },
    swapPick(t, s, n) {
      const a = t.g,
        l = a.hands.length,
        o = a.swap;
      if ("swap" !== a.ph || o.pick[s]) return;
      if (
        ((o.pick[s] = n.slice()), 0 === s && (v = null), !o.pick.every(Boolean))
      )
        return Vt();
      const r =
          4 === l ? ["cw", "ccw", "opp"] : 3 === l ? ["cw", "ccw"] : ["opp"],
        i = r[e(r.length)],
        d = (t) =>
          "ccw" === i
            ? (t + 1) % l
            : "cw" === i
              ? (t + l - 1) % l
              : (t + (4 === l ? 2 : 1)) % l;
      ((o.dir = {
        cw: "顺时针",
        ccw: "逆时针",
        opp: 2 === l ? "两人互换" : "对家互换",
      }[i]),
        (o.got = Array(l).fill(null)));
      for (let t = 0; t < l; t++)
        o.pick[t].forEach((s) => a.hands[t].splice(a.hands[t].indexOf(s), 1));
      for (let t = 0; t < l; t++)
        ((o.got[d(t)] = o.pick[t].slice()), a.hands[d(t)].push(...o.pick[t]));
      (a.hands.forEach((t) => this.sort(a, t)),
        (a.ph = "swapped"),
        Rt(`换三张：${o.dir}`),
        Vt(),
        c(() => {
          t.g === a && this.toVoid(t);
        }, 1600));
    },
    toVoid(t) {
      const s = t.g,
        e = s.hands.length;
      s.ph = "void";
      for (let t = 1; t < e; t++) s.void[t] = this.leastSuit(s.hands[t]);
      if (t.auto)
        return (
          (s.void[0] = this.leastSuit(s.hands[0])),
          (s.ph = "play"),
          this.draw(t, s.turn)
        );
      (Vt(), Jt(15, () => qt.void({ v: this.leastSuit(s.hands[0]) })));
    },
    leastSuit(t) {
      const s = [0, 0, 0];
      return (t.forEach((t) => s[ut(t)]++), s.indexOf(Math.min(...s)));
    },
    opt(t, s) {
      const e = t.g;
      return {
        sc: e.sc,
        void: e.void[s],
        qidui: t.rules.qidui,
        wild: void 0 === e.wild ? -1 : e.wild,
        kg: (e.mk || [])[s] ? e.mk[s].map((t) => "p" !== t) : null,
      };
    },
    alive(t, s) {
      const e = t.hands.length;
      for (let n = 1; n <= e; n++) {
        const a = (s + n) % e;
        if (!t.won[a]) return a;
      }
      return s;
    },
    live: (t, s) =>
      t.hands.map((t, s) => s).filter((e) => !(e === s || (t.sc && t.won[e]))),
    selfGangs(t, s) {
      const e = t.g,
        n = [];
      if (!e.wall.length) return n;
      const a = ht(e.hands[s]);
      for (let t = 0; t < 34; t++)
        t === e.wild ||
          (e.sc && ut(t) === e.void[s]) ||
          (4 === a[t]
            ? n.push({ k: t, type: "a" })
            : a[t] >= 1 &&
              e.melds[s].some((n, a) => n === t && "p" === e.mk[s][a]) &&
              n.push({ k: t, type: "b" }));
      return n;
    },
    draw(t, s, n) {
      const a = t.g;
      if ("play" !== a.ph) return;
      if (!a.wall.length) return this.finish(t, "流局");
      const l = n ? a.wall.shift() : a.wall.pop();
      (a.hands[s].push(l),
        (a.drawn = l),
        (a.turn = s),
        (a.need = s),
        (a.sel = null),
        (a.ask = null),
        (a.afterKong = !!n),
        (a.passHu[s] = !1),
        (a.passPong[s] = -1));
      const o = mt(a.hands[s], a.melds[s], this.opt(t, s)),
        r = this.selfGangs(t, s);
      0 !== s || t.auto
        ? (Vt(),
          c(
            () => {
              t.g === a &&
                a.turn === s &&
                "play" === a.ph &&
                (o
                  ? this.hu(t, [s], -1, null)
                  : r.length && e(10) < 8
                    ? this.kong(t, s, r[0].k, r[0].type)
                    : this.discard(t, s, this.pick(t, s)));
            },
            0 === s ? 450 : 700 + e(600),
          ))
        : ((o || r.length) && (a.ask = { hu: !!o, self: !0, gang: r }),
          Vt(),
          Jt(t.rules.secs || 15, () => {
            a.ask && a.ask.hu
              ? qt.mjHu()
              : this.discard(t, 0, this.pick(t, 0, !0));
          }));
    },
    pick(t, s, e) {
      const n = t.g,
        a = n.hands[s],
        l = a.filter((t) => t !== n.wild);
      return l.length
        ? n.sc && a.some((t) => ut(t) === n.void[s])
          ? bt(l, n.void[s])
          : e && null !== n.drawn && n.drawn !== n.wild && 0 === s && !t.auto
            ? n.drawn
            : bt(l, n.void[s], n.melds[s].length)
        : a[0];
    },
    afterPong(t, s) {
      const e = t.g;
      ((e.turn = s),
        (e.need = s),
        (e.drawn = null),
        (e.sel = null),
        (e.ask = null));
      const n = 0 === s && !t.auto;
      (Vt(),
        n
          ? Jt(t.rules.secs || 15, () => this.discard(t, 0, this.pick(t, 0)))
          : c(() => {
              t.g === e && e.turn === s && this.discard(t, s, this.pick(t, s));
            }, 500));
    },
    gangPay(t, s, e, n, a) {
      const l = t.g,
        o = t.rules.base,
        r = { z: "直杠", b: "补杠", a: "暗杠" }[e],
        i =
          "z" === e
            ? [[n, o * (l.sc ? 2 : 3)]]
            : this.live(l, s).map((t) => [t, o * ("a" === e ? 2 : 1)]);
      let d = 0;
      (i.forEach(([t, n]) => {
        ((l.delta[t] -= n),
          (l.delta[s] += n),
          (d += n),
          l.notes[t].push("z" === e ? "点杠" : "被杠"));
      }),
        l.notes[s].push(r),
        l.gangs.push({ seat: s, type: e, k: a, pays: i }),
        0 === s && w(t, "gang"),
        l.calc.push([
          `${__n6(t.seats[s].name)} ${r}${ft(a)}`,
          "z" === e
            ? `${__n6(t.seats[n].name)}付 ${i[0][1]}`
            : `${i.length} 家各付 ${i.length ? i[0][1] : 0}，共 +${d}`,
        ]));
    },
    kong(t, s, e, n) {
      const a = t.g,
        l = a.hands.length;
      if ("play" !== a.ph || a.turn !== s || a.need !== s || !a.wall.length)
        return !1;
      if (
        ((v = null), (a.ask = null), (a.sel = null), (a.need = -1), "a" === n)
      ) {
        if (a.hands[s].filter((t) => t === e).length < 4) return !1;
        for (let t = 0; t < 4; t++) a.hands[s].splice(a.hands[s].indexOf(e), 1);
        (a.melds[s].push(e), a.mk[s].push("a"));
      } else {
        const n = a.melds[s].findIndex((t, n) => t === e && "p" === a.mk[s][n]),
          o = a.hands[s].indexOf(e);
        if (n < 0 || o < 0) return !1;
        if ((a.hands[s].splice(o, 1), a.sc)) {
          const n = [];
          for (let o = 1; o < l; o++) {
            const r = (s + o) % l;
            a.won[r] ||
              a.passHu[r] ||
              !mt(a.hands[r].concat([e]), a.melds[r], this.opt(t, r)) ||
              n.push(r);
          }
          if (n.length) {
            const l = t.rules.multi ? n : n.slice(0, 1);
            return (
              (a.last = { seat: s, k: e, rob: !0 }),
              (a.drawn = null),
              this.sort(a, a.hands[s]),
              l.includes(0) && !t.auto
                ? ((a.ask = {
                    hu: !0,
                    pending: !0,
                    rons: n,
                    pongSeat: -1,
                    rob: !0,
                  }),
                  Vt(),
                  Jt(8, () => qt.mjHu()),
                  !0)
                : (this.hu(t, l, s, e, { rob: !0 }), !0)
            );
          }
        }
        a.mk[s][n] = "b";
      }
      return (this.kongDone(t, s, e, n, -1), !0);
    },
    kongDone(t, s, e, n, a) {
      const l = t.g;
      (this.sort(l, l.hands[s]),
        (l.drawn = null),
        this.gangPay(t, s, n, a, e),
        (l.fx = { seat: s, t: "杠" }),
        Vt(),
        c(() => {
          t.g === l && "play" === l.ph && ((l.fx = null), this.draw(t, s, !0));
        }, 650));
    },
    discard(t, s, e) {
      const n = t.g,
        a = n.hands.length;
      if (
        "play" !== n.ph ||
        n.turn !== s ||
        n.need !== s ||
        (n.ask && n.ask.pending)
      )
        return !1;
      const l = n.hands[s].lastIndexOf(e);
      if (l < 0) return !1;
      if (
        n.sc &&
        ut(e) !== n.void[s] &&
        n.hands[s].some((t) => ut(t) === n.void[s])
      )
        return !1;
      ((v = null),
        (n.need = -1),
        n.hands[s].splice(l, 1),
        this.sort(n, n.hands[s]),
        n.river[s].push(e),
        (n.last = { seat: s, k: e }),
        (n.drawn = null),
        (n.sel = null),
        (n.ask = null),
        (n.afterKong = !1));
      const o = [];
      if (n.sc)
        for (let l = 1; l < a; l++) {
          const r = (s + l) % a;
          n.won[r] ||
            n.passHu[r] ||
            !mt(n.hands[r].concat([e]), n.melds[r], this.opt(t, r)) ||
            o.push(r);
        }
      const r = n.wall.length > 0 && e !== n.wild,
        i = (t) => n.hands[t].filter((t) => t === e).length,
        d = r
          ? [...Array(a).keys()].find(
              (t) =>
                t !== s &&
                !n.won[t] &&
                i(t) >= 2 &&
                ut(e) !== n.void[t] &&
                n.passPong[t] !== e,
            )
          : void 0,
        c = void 0 !== d && 3 === i(d),
        p = (t.rules.multi ? o : o.slice(0, 1)).includes(0) && !t.auto,
        f = 0 === d && !t.auto && !o.length;
      return p || f
        ? ((n.ask = {
            hu: p,
            pong: f,
            gang: f && c ? [{ k: e, type: "z" }] : [],
            pending: !0,
            rons: o,
            pongSeat: void 0 === d ? -1 : d,
          }),
          Vt(),
          Jt(8, () => (p ? qt.mjHu() : qt.mjPass())),
          !0)
        : (this.resolve(t, o, d, !0), !0);
    },
    resolve(t, s, n, a) {
      const l = t.g,
        o = l.last.seat,
        r = l.last.k;
      if (((l.ask = null), s.length)) {
        const e = t.rules.multi ? s : [s[0]];
        return (
          l.last.rob || l.river[o].pop(),
          this.hu(t, e, o, r, { rob: !!l.last.rob })
        );
      }
      if (l.last.rob) {
        const s = l.melds[o].findIndex((t, s) => t === r && "p" === l.mk[o][s]);
        return (
          (l.mk[o][s] = "b"),
          (l.turn = o),
          this.kongDone(t, o, r, "b", -1)
        );
      }
      if (void 0 !== n && n >= 0) {
        const s = l.hands[n].filter((t) => t === r).length,
          i = 0 === n,
          d =
            3 === s &&
            l.wall.length > 0 &&
            (i ? "kong" === a || (t.auto && e(10) < 7) : e(10) < 7),
          p = !d && (i ? "me" === a || (t.auto && e(10) < 6) : e(10) < 6);
        if (d || p) {
          l.river[o].pop();
          for (let t = 0; t < (d ? 3 : 2); t++)
            l.hands[n].splice(l.hands[n].indexOf(r), 1);
          return (
            l.melds[n].push(r),
            l.mk[n].push(d ? "z" : "p"),
            (l.passHu[n] = !1),
            (l.passPong[n] = -1),
            d
              ? ((l.turn = n), this.kongDone(t, n, r, "z", o))
              : ((l.fx = { seat: n, t: "碰" }),
                Vt(),
                c(() => {
                  t.g === l && ((l.fx = null), this.afterPong(t, n));
                }, 600))
          );
        }
        l.passPong[n] = r;
      }
      (Vt(),
        c(() => {
          t.g === l && this.draw(t, this.alive(l, o));
        }, 250));
    },
    fanOf(t, s, e, n) {
      const a = t.rules,
        l =
          { 平胡: 0, 对对胡: 1, 七对: 2 }[s.type] +
          (s.qing ? 2 : 0) +
          s.gen +
          (e && "fan" === a.zimo ? 1 : 0) +
          (n && n.flower ? 1 : 0) +
          (n && n.rob ? 1 : 0);
      return [l, Math.min(l, a.capFan)];
    },
    hu(t, s, e, n, a) {
      const l = t.g,
        o = l.hands.length,
        r = t.rules;
      v = null;
      let i = s[0];
      ((a = a || {}),
        (l.ask = null),
        (l.need = -1),
        l.firstHu || (l.firstHu = { ws: s.slice(), from: e }));
      for (const d of s) {
        const s = mt(
          e >= 0 ? l.hands[d].concat([n]) : l.hands[d],
          l.melds[d],
          this.opt(t, d),
        );
        if (!s) continue;
        const c = e < 0 && l.afterKong;
        if (
          (e >= 0 && l.hands[d].push(n),
          (l.won[d] = !0),
          l.order.push(d),
          (i = d),
          0 === d
            ? (w(t, "hu"), e < 0 && w(t, "zimo"))
            : 0 === e && w(t, "pao"),
          l.sc)
        ) {
          const [n, i] = this.fanOf(t, s, e < 0, { flower: c, rob: a.rob });
          0 === d && x(t, "maxFan", i);
          const p =
              r.base * Math.pow(2, i) +
              (e < 0 && "base" === r.zimo ? r.base : 0),
            f =
              e < 0
                ? [...Array(o).keys()].filter((t) => t !== d && !l.won[t])
                : [e];
          f.forEach((t) => {
            ((l.delta[t] -= p),
              (l.delta[d] += p),
              l.notes[t].push(e < 0 ? "被自摸" : a.rob ? "被抢杠" : "点炮"));
          });
          const u = e < 0 ? (c ? "杠上开花" : "自摸") : a.rob ? "抢杠胡" : "胡";
          (l.notes[d].push(
            `${u} ${s.qing ? "清一色 " : ""}${s.type} ${n} 番${n > i ? "（封顶 " + i + "）" : ""}`,
          ),
            (l.fx = { seat: d, t: (u.length, u) }),
            l.calc.push([
              `${__n6(t.seats[d].name)} ${u}`,
              `${r.base} × 2${gt(i)}${e < 0 && "base" === r.zimo ? " + " + r.base : ""} = ${p}，${e < 0 ? f.length + " 家付" : t.seats[e].name + "付"}`,
            ]));
        } else {
          const e =
            (["七对", "碰碰胡", "十三幺"].includes(s.type) || s.qing || s.zi) &&
            r.bigHu
              ? 2
              : 1;
          let n = 0,
            a = [];
          if (l.horses.length)
            if ("allin" === r.horse) {
              const t = l.horses[0];
              ((n = t < 27 ? (t % 9) + 1 : 10), (a = [!0]));
            } else {
              const t = (d - l.dealer + o) % o;
              ((a = l.horses.map(
                (s) =>
                  (s < 27 ? (s % 9) % 4 : [0, 1, 2, 3, 1, 2, 3][s - 27]) === t,
              )),
                (n = a.filter(Boolean).length));
            }
          0 === d && x(t, "maxHorse", n);
          const i = r.base * e * (1 + n);
          for (let t = 0; t < o; t++)
            t !== d &&
              ((l.delta[t] -= i), (l.delta[d] += i), l.notes[t].push("被自摸"));
          const p =
            (s.qing ? "清一色 " : s.zi ? "字一色 " : "") +
            ("平胡" === s.type ? (s.qing || s.zi ? "" : "普通胡") : s.type);
          (l.notes[d].push(
            `${c ? "杠上开花" : "自摸"} ${p.trim()}${l.horses.length ? " · 中 " + n + " 马" : ""}`,
          ),
            (l.hit = { marks: a, hit: n, amt: i, w: d }),
            (l.fx = { seat: d, t: "自摸" }),
            l.calc.push(
              ["牌型", `${p.trim()} ${e} 底`],
              ...(l.horses.length
                ? [["allin" === r.horse ? "一马全中" : "中马", n + " 马"]]
                : []),
              ["每家应付", `${r.base} × ${e} ×（1 + ${n}）= ${i}`],
            ));
        }
      }
      Vt();
      const d = l.won.filter((t) => !t).length;
      return l.sc
        ? d <= 1
          ? c(() => {
              t.g === l && this.finish(t, "血战结束");
            }, 1200)
          : void c(() => {
              t.g === l && ((l.fx = null), this.draw(t, this.alive(l, i)));
            }, 1100)
        : ((l.ph = "horse"),
          c(
            () => {
              t.g === l && this.finish(t, "自摸");
            },
            l.horses.length ? 1600 + 200 * l.horses.length : 1200,
          ));
    },
    drawCheck(t) {
      const s = t.g,
        e = t.rules,
        n = s.hands.length,
        a = [...Array(n).keys()].filter((t) => !s.won[t]),
        l = e.base * Math.pow(2, e.capFan),
        o = a.filter((t) => s.hands[t].some((e) => ut(e) === s.void[t])),
        r = a.filter((t) => !o.includes(t)),
        i = {};
      r.forEach((n) => {
        let a = 0;
        ((function (t, s, e) {
          const n = [];
          for (let a = 0; a < 27; a++) mt(t.concat([a]), s, e) && n.push(a);
          return n;
        })(s.hands[n], s.melds[n], this.opt(t, n)).forEach((l) => {
          const o = mt(s.hands[n].concat([l]), s.melds[n], this.opt(t, n)),
            r = this.fanOf(t, o, !1)[1];
          a = Math.max(a, e.base * Math.pow(2, r));
        }),
          (i[n] = a));
      });
      const d = r.filter((t) => i[t] > 0),
        c = r.filter((t) => !i[t]);
      if (
        (o.forEach((t) =>
          r.forEach((e) => {
            ((s.delta[t] -= l),
              (s.delta[e] += l),
              s.notes[t].push("花猪"),
              s.notes[e].push("查花猪"));
          }),
        ),
        o.length &&
          r.length &&
          s.calc.push([
            "查花猪",
            `${o.map((s) => __n6(t.seats[s].name)).join("、")}向每位未胡且非花猪的玩家支付 ${l}`,
          ]),
        c.forEach((t) =>
          d.forEach((e) => {
            ((s.delta[t] -= i[e]),
              (s.delta[e] += i[e]),
              s.notes[t].push("没听牌"),
              s.notes[e].push("查大叫"));
          }),
        ),
        c.length &&
          d.length &&
          s.calc.push([
            "查大叫",
            d
              .map((s) => `${__n6(t.seats[s].name)}收 ${i[s]} × ${c.length} 家`)
              .join("；"),
          ]),
        e.refundGang)
      ) {
        const e = o.concat(c);
        let n = 0;
        (s.gangs.forEach((t) => {
          e.includes(t.seat) &&
            (t.pays.forEach(([e, a]) => {
              ((s.delta[t.seat] -= a), (s.delta[e] += a), (n += a));
            }),
            s.notes[t.seat].push("退杠"));
        }),
          n &&
            s.calc.push([
              "未听退杠",
              `${e
                .filter((t) => s.gangs.some((s) => s.seat === t))
                .map((s) => __n6(t.seats[s].name))
                .join("、")}退还杠分共 ${n}`,
            ]));
      }
      a.forEach((t) => {
        d.includes(t) && !s.notes[t].length && s.notes[t].push("已听牌");
      });
    },
    finish(t, s) {
      const e = t.g;
      if ((e.hands.length, "over" === e.ph)) return;
      ((e.ph = "over"),
        (v = null),
        (e.fx = null),
        (e.ask = null),
        e.sc && "流局" === s && this.drawCheck(t));
      const n = e.order.length ? e.order[0] : -1;
      e.sc
        ? e.firstHu &&
          (t.dealer =
            e.firstHu.ws.length > 1 && e.firstHu.from >= 0 ? e.firstHu.from : n)
        : n < 0 || n === e.dealer
          ? t.streak++
          : ((t.dealer = n), (t.streak = 0));
      const a = e.delta.map((t, n) => ({
          desc: e.notes[n].length
            ? [...new Set(e.notes[n])].join(" · ")
            : "流局" === s
              ? "流局"
              : "未胡",
          calc: e.notes[n].join("；") || "—",
        })),
        l = "流局" === s && n < 0,
        o = e.delta.some((t) => t),
        r = l
          ? "流局"
          : e.delta[0] > 0
            ? "胜利"
            : e.delta[0] < 0
              ? "失败"
              : "流局" === s
                ? "流局"
                : "平局";
      ((e.flow = "流局" === s),
        c(
          () =>
            j({
              title: r,
              sub: l && o ? (e.sc ? "查花猪、查大叫" : "杠分照常结算") : "",
              flow: l,
              win: !l && e.delta[0] > 0,
              delta: e.delta,
              rows: a,
              detail: [
                ["底分", t.rules.base],
                ...(e.calc.length
                  ? e.calc
                  : [["结果", "无人胡牌，本局不计分"]]),
              ],
            }),
          "流局" === s ? 1500 : 300,
        ),
        Vt());
    },
  };
  const gt = (t) =>
      String(t)
        .split("")
        .map((t) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[t])
        .join(""),
    yt = (t, s, e, n, a) =>
      `background-size:${n * s}px ${a * e}px;background-position:${(-t % n) * s}px ${-Math.floor(t / n) * e}px;width:${s}px;height:${e}px`;
  function wt(t, s = {}) {
    const e = t % 54,
      n = !!s.sm,
      a = s.w || (n ? 36 : 68),
      l = Math.round(a * (n ? 50 / 36 : 94 / 68) * 100) / 100;
    return `<div class="pk ${n ? "pks" : "pkh"} ${s.sel ? "sel" : ""} ${s.cls || ""}" ${s.a ? `data-a="${s.a}" data-c="${t}"` : ""}${s.pc ? ` data-pc="${t}"` : ""} style="${e >= 52 ? `background-image:var(--${n ? "jks" : "jkh"});background-size:${2 * a}px ${l}px;background-position:${-(e - 52) * a}px 0;width:${a}px;height:${l}px` : yt(e, a, l, 9, 7)};border-radius:${Math.round(a * (n ? 5 / 36 : 9 / 68))}px;${s.st || ""}">${s.tag ? `<u class="ptag ${n ? "s" : ""}">${s.tag}</u>` : ""}${s.cn && !n ? (2 === s.cn ? __pkd(e, a, s.cw) : __pkc(e, a)) : ""}</div>`;
  }
  function xt(t, s = {}) {
    const e = !!s.r,
      n = s.w || (e ? 23 : 39),
      a = Math.round(n * (e ? 30 / 23 : 52 / 39) * 100) / 100;
    return s.back
      ? `<div class="mj mjb ${s.cls || ""}" style="width:${n}px;height:${a}px;${s.st || ""}"></div>`
      : `<div class="mj ${e ? "mjr" : "mjh"} ${s.cls || ""}" ${s.a ? `data-a="${s.a}" data-k="${t}" data-i="${s.i}"` : ""} style="${yt(t, n, a, 9, 4)};${s.st || ""}">${s.tag ? `<u class="mtag">${s.tag}</u>` : ""}</div>`;
  }
  const kt = (t, s = 40, e = "") =>
      "string" == typeof t
        ? `<i class="ava" style="width:${s}px;height:${s}px;background:url(${(u.custom || [])[+t.slice(2)] || ""}) center/cover #C5D2E8;${e}"></i>`
        : `<i class="ava" style="width:${s}px;height:${s}px;background-size:${8 * s}px ${s}px;background-position:${(-t % 8) * s}px 0;${e}"></i>`,
    zt = [
      "back",
      "menu",
      "chat",
      "auto",
      "tracker",
      "share",
      "copy",
      "arrow",
      "rule",
      "setting",
      "diamond",
      "home",
      "record",
      "me",
      "edit",
      "close",
      "plus",
      "check",
      "service",
      "card",
      "agreement",
      "version",
    ],
    Pt = (t, s = 20, e = "") => {
      const n = zt.indexOf(t);
      return `<i class="ic ${e}" style="width:${s}px;height:${s}px;-webkit-mask-size:${11 * s}px ${2 * s}px;mask-size:${11 * s}px ${2 * s}px;-webkit-mask-position:${(-n % 11) * s}px ${-Math.floor(n / 11) * s}px;mask-position:${(-n % 11) * s}px ${-Math.floor(n / 11) * s}px"></i>`;
    },
    It = (t = 16) => {
      const s = 1.6 * t,
        e = (s - t) / 2;
      return `<i class="dia" style="width:${t}px;height:${t}px;background-size:${11 * s}px ${2 * s}px;background-position:${-10 * s - e}px ${-e}px"></i>`;
    },
    Bt = (t, s = 48) =>
      `<i class="bdg" style="width:${s}px;height:${s}px;background-size:${4 * s}px ${s}px;background-position:${-["ddz", "mj", "dle", "sss"].indexOf(t) * s}px 0"></i>`,
    jt = (t) =>
      ((t) =>
        `<div class="sb ${t ? "dk" : ""}"><b>9:41</b><svg width="68" height="12" viewBox="0 0 68 12"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="5" y="6" width="3" height="6" rx=".8"/><rect x="10" y="3" width="3" height="9" rx=".8"/><rect x="15" y="0" width="3" height="12" rx=".8"/><path d="M24.6 5.2a8 8 0 0 1 10.8 0M26.8 7.6a4.9 4.9 0 0 1 6.4 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="30" cy="10.3" r="1.4"/><rect x="42.5" y=".5" width="22" height="11" rx="3.3" fill="none" stroke="currentColor" opacity=".45"/><rect x="44.5" y="2.5" width="17" height="7" rx="1.8"/><rect x="65.5" y="4" width="1.5" height="4" rx=".7" opacity=".5"/></svg></div>`)(
        t,
      ) +
      `<div class="cap ${t ? "dk" : ""}"><i></i><i></i><i></i><s></s><b></b></div>`,
    Qt = "cubic-bezier(.2,.8,.2,1)",
    St = "cubic-bezier(.34,1.56,.64,1)",
    Xt = {},
    Dt = (t, s = 0) => {
      Xt[t] = Date.now() + s;
    };
  function Mt(t, e, n, a = 0, l = Qt, o = 1) {
    const r = Xt[t];
    if (!r || !s) return "";
    const i = r + a - Date.now();
    return i < -n * o - 60
      ? ""
      : `animation:${e} ${n}ms ${l} ${Math.round(i)}ms ${o} both;`;
  }
  let Tt = !1;
  function Vt() {
    s && !Tt && ((Tt = !0), queueMicrotask(Yt));
  }
  function Yt() {
    Tt = !1;
    const t = document.getElementById("app"),
      s = t.querySelector(".scroll"),
      e = s ? s.scrollTop : 0,
      n = t.getBoundingClientRect().width / 390 || 1,
      a = {};
    (t.querySelectorAll(".pk[data-c]").forEach((t) => {
      a[t.dataset.c] = t.getBoundingClientRect();
    }),
      (t.innerHTML =
        (as[h.n] || as.home)() +
        (A ? ks[A.n]() : "") +
        ("function" == typeof Pe ? Pe() : "")),
      A && (A.fresh = !1),
      he());
    const l = t.querySelector(".scroll");
    if (
      (l && h.keep && (l.scrollTop = e),
      (h.keep = !0),
      "table" !== h.n ||
        !t.animate ||
        (Xt.deal && Date.now() - Xt.deal < 1300) ||
        (t.querySelectorAll(".pk[data-c]").forEach((t) => {
          const s = a[t.dataset.c];
          if (!s) return;
          const e = t.getBoundingClientRect(),
            l = (s.left - e.left) / n,
            o = (s.top - e.top) / n;
          if (Math.abs(l) + Math.abs(o) < 1) return;
          const r = t.classList.contains("sel")
            ? t.parentNode.classList.contains("pool")
              ? -10
              : -16
            : 0;
          t.animate(
            [
              { transform: `translate(${l}px,${o + r}px)` },
              { transform: `translate(0,${r}px)` },
            ],
            { duration: Math.abs(l) > 2 ? 200 : 110, easing: Qt },
          );
        }),
        Xt.p0 &&
          Date.now() - Xt.p0 < 150 &&
          t.querySelectorAll(".pk[data-pc]").forEach((t) => {
            const s = a[t.dataset.pc];
            if (!s) return;
            const e = t.getBoundingClientRect(),
              l = (s.left - e.left) / n,
              o = (s.top - e.top) / n,
              r = s.width / e.width;
            ((t.style.transformOrigin = "0 0"),
              t.animate(
                [
                  { transform: `translate(${l}px,${o}px) scale(${r})` },
                  {
                    transform: "translate(-1px,-7px) scale(1.05)",
                    offset: 0.72,
                  },
                  { transform: "none" },
                ],
                { duration: 330, easing: Qt },
              ));
          })),
      "table" !== h.n)
    ) {
      const t = document.getElementById("fx");
      t && t.firstChild && (t.textContent = "");
    }
    Kt();
  }
  function Et(t, s = {}) {
    (("wait" === t || "table" === t) && __prr(),
      (h = { n: t, ...s }),
      (A = null),
      Vt());
  }
  function Ht(t, s = {}) {
    ((A = { n: t, fresh: !0, ...s }), Vt());
  }
  function Ut() {
    ((A = null), Vt());
  }
  let Ct = null;
  function Rt(t, e) {
    if (!s || (!e && u.room && u.room.leaving)) return;
    const n = document.getElementById("toast");
    ((n.textContent = __nS(t, u.room)),
      (n.className = "show"),
      clearTimeout(Ct),
      (Ct = setTimeout(() => (n.className = ""), 1900)));
  }
  function Jt(t, s) {
    i || ((v = { end: Date.now() + 1e3 * t, total: t, fn: s }), Kt());
  }
  function Ot() {
    const t = u.room,
      s = Math.max(
        0,
        Math.ceil(
          ((t.readyEnd || (t.resAt || Date.now()) + 18e4) - Date.now()) / 1e3,
        ),
      );
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  function Kt() {
    if (!s) return;
    __otu();
    const t = document.getElementById("rcd");
    t && u.room && (t.textContent = Ot());
    const e = document.getElementById("cd"),
      n = document.getElementById("cdr"),
      a = e && e.closest(".cdw,.compass");
    if (!v) {
      e &&
        (e.closest(".compass") && null != window.__otL
          ? (e.textContent = window.__otL)
          : void 0 === e.dataset.keep && (e.textContent = ""));
      const t = document.querySelector(".cdw");
      return (
        t && (t.style.display = "none"),
        void (
          a &&
          a.classList.toggle(
            "urg",
            !!(
              a.classList.contains("compass") &&
              null != window.__otL &&
              window.__otL <= 5
            ),
          )
        )
      );
    }
    const l = v.end - Date.now(),
      o = Math.ceil(l / 1e3);
    if (
      (e && (e.textContent = Math.max(0, o)),
      n &&
        (n.style.strokeDashoffset =
          138.2 * (1 - Math.max(0, l) / (1e3 * v.total))),
      a && a.classList.toggle("urg", o <= 5),
      o !== v.last &&
        ((v.last = o),
        o <= 5 &&
          o > 0 &&
          e &&
          !A &&
          (function (t) {
            (Xs.tick(), 3 === t && Ds(60));
          })(o)),
      o <= 0)
    ) {
      const t = v.fn;
      ((v = null), t());
    }
  }
  const Zt = (t = "") =>
      `<div class="cdw" style="${t}"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="2.5"/><circle id="cdr" cx="24" cy="24" r="22" fill="none" stroke="rgba(255,255,255,.95)" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="138.2"/></svg><i id="cd"></i></div>`,
    qt = {},
    Nt = {
      ddz: {
        tabs: [
          ["classic", "经典"],
          ["laizi", "癞子"],
        ],
        rows: [
          [
            "players",
            "人数",
            [
              [2, "2 人"],
              [3, "3 人"],
              [4, "4 人"],
            ],
            3,
          ],
          [
            "rounds",
            "局数",
            [
              [4, "4 局"],
              [8, "8 局"],
              [16, "16 局"],
            ],
            8,
          ],
          [
            "base",
            "底分",
            [
              [1, "1 分"],
              [2, "2 分"],
              [5, "5 分"],
            ],
            1,
          ],
          [
            "cap",
            "封顶",
            [
              [8, "8 倍"],
              [16, "16 倍"],
              [32, "32 倍"],
              [0, "不封顶"],
            ],
            16,
          ],
          [
            "secs",
            "出牌",
            [
              [15, "15 秒"],
              [30, "30 秒"],
            ],
            15,
          ],
        ],
        sw: [
          ["double", "加倍", "拿到底牌后，每人可选择是否加倍", 0],
          ["spring", "春天", "春天、反春均 ×2，关闭后不翻倍", 1],
          ["noShuffle", "不洗牌", "沿用上一局的牌序发牌，炸弹更多", 0],
          ["spectate", "允许围观", "满员后，其他好友可进房观战", 0],
        ],
      },
      gd: {
        tabs: [
          ["gd", "广东晃晃"],
          ["sc", "四川血战"],
        ],
        note: '136 张含字牌 · 可碰杠，不可吃 · <b class="or">仅自摸</b>',
        rows: [
          [
            "players",
            "人数",
            [
              [2, "2 人"],
              [3, "3 人"],
              [4, "4 人"],
            ],
            4,
          ],
          [
            "rounds",
            "局数",
            [
              [4, "4 局"],
              [8, "8 局"],
              [16, "16 局"],
            ],
            8,
          ],
          [
            "base",
            "底分",
            [
              [1, "1 分"],
              [2, "2 分"],
              [5, "5 分"],
            ],
            1,
          ],
          [
            "horse",
            "马牌",
            [
              ["none", "无马"],
              ["dealer", "庄家买马"],
              ["allin", "一马全中"],
            ],
            "dealer",
          ],
          ["horseN", "马数", { min: 2, max: 10, step: 2, unit: " 马" }, 4],
          [
            "secs",
            "出牌",
            [
              [15, "15 秒"],
              [30, "30 秒"],
            ],
            15,
          ],
        ],
        sw: [
          ["qidui", "七对", "七个对子可胡牌", 1],
          ["bigHu", "大胡加分", "碰碰胡、清一色、十三幺等得分翻倍", 1],
          ["zhong", "红中当癞子", "红中可替代任意牌胡牌，不可碰杠", 0],
          ["spectate", "允许围观", "满员后，其他好友可进房观战", 0],
        ],
      },
      sc: {
        tabs: [
          ["gd", "广东晃晃"],
          ["sc", "四川血战"],
        ],
        note: "108 张万筒条 · 开局定缺 · 不可吃牌",
        rows: [
          [
            "players",
            "人数",
            [
              [2, "2 人"],
              [3, "3 人"],
              [4, "4 人"],
            ],
            4,
          ],
          [
            "rounds",
            "局数",
            [
              [4, "4 局"],
              [8, "8 局"],
              [16, "16 局"],
            ],
            8,
          ],
          [
            "base",
            "底分",
            [
              [1, "1 分"],
              [2, "2 分"],
              [5, "5 分"],
            ],
            1,
          ],
          [
            "capFan",
            "封顶",
            [
              [3, "3 番"],
              [4, "4 番"],
              [5, "5 番"],
            ],
            4,
          ],
          [
            "zimo",
            "自摸",
            [
              ["fan", "加 1 番"],
              ["base", "加 1 底"],
            ],
            "fan",
          ],
          [
            "secs",
            "出牌",
            [
              [15, "15 秒"],
              [30, "30 秒"],
            ],
            15,
          ],
        ],
        sw: [
          ["swap3", "换三张", "开局每人选三张同门牌与他人交换", 1],
          ["multi", "一炮多响", "一张牌可同时被多家胡", 1],
          ["refundGang", "未听退杠", "流局时未听牌的玩家退还杠分", 1],
          ["spectate", "允许围观", "满员后，其他好友可进房观战", 0],
        ],
      },
      dle: {
        rows: [
          [
            "players",
            "人数",
            [
              [2, "2 人"],
              [3, "3 人"],
              [4, "4 人"],
            ],
            4,
          ],
          [
            "rounds",
            "局数",
            [
              [4, "4 局"],
              [8, "8 局"],
              [16, "16 局"],
            ],
            8,
          ],
          [
            "base",
            "底分",
            [
              [1, "1 分"],
              [2, "2 分"],
              [5, "5 分"],
            ],
            1,
          ],
          [
            "flush",
            "同花",
            [
              ["suit", "先比花色"],
              ["rank", "先比点数"],
            ],
            "suit",
          ],
          [
            "scoring",
            "余牌",
            [
              ["ladder", "阶梯计分"],
              ["perCard", "按张计分"],
            ],
            "ladder",
          ],
          [
            "secs",
            "出牌",
            [
              [15, "15 秒"],
              [30, "30 秒"],
            ],
            15,
          ],
        ],
        note2: (t) =>
          "ladder" === t.scoring
            ? "10–12 张每张 2 倍底分  ·  13 张每张 3 倍底分"
            : "每剩 1 张扣 1 倍底分，无倍率加成",
        sw: [
          [
            "lastMax",
            "报单顶大",
            "下家剩 1 张时：跟单能压必须压，出单出最大",
            0,
          ],
          ["spectate", "允许围观", "满员后，其他好友可进房观战", 0],
        ],
      },
      sss: {
        rows: [
          [
            "players",
            "人数",
            [
              [2, "2 人"],
              [3, "3 人"],
              [4, "4 人"],
            ],
            4,
          ],
          [
            "rounds",
            "局数",
            [
              [4, "4 局"],
              [8, "8 局"],
              [16, "16 局"],
            ],
            8,
          ],
          [
            "base",
            "底分",
            [
              [1, "1 分"],
              [2, "2 分"],
              [5, "5 分"],
            ],
            1,
          ],
          [
            "secs",
            "摆牌",
            [
              [60, "60 秒"],
              [90, "90 秒"],
            ],
            60,
          ],
        ],
        sw: [
          ["shoot", "打枪", "三道全胜，对该玩家得分翻倍", 1],
          [
            "sweep",
            "全垒打",
            '<b class="or">四人局</b>打枪全部对手，得分再翻倍',
            0,
          ],
          ["bonus", "牌型加分", "赢下该道时按牌型表计分，代替 1 分", 1],
          ["special", "特殊牌型", "一条龙、六对半等按整手牌结算", 0],
          ["spectate", "允许围观", "满员后，其他好友可进房观战", 0],
        ],
      },
    },
    Gt = (t, s) => ("mj" === t ? s : "ddz" === t ? "ddz" : t);
  function Wt(t, s) {
    const e = Nt[Gt(t, s)],
      n = {};
    return (
      e.rows.forEach((t) => (n[t[0]] = t[3])),
      e.sw.forEach((t) => (n[t[0]] = !!t[3])),
      "laizi" === s && (n.double = !0),
      n
    );
  }
  const Ft = [
      [1, "今天"],
      [7, "近 7 天"],
      [15, "近 15 天"],
      [30, "近 30 天"],
    ],
    __ri = () => (null == u.rng || !Ft[u.rng] ? 3 : u.rng),
    Lt = () => Ft[__ri()][1],
    __rb = (a) =>
      `<button class="rng${h.ro ? " open" : ""}" data-a="rng">${Lt()}${a}</button>` +
      (h.ro
        ? `<div class="rngbk" data-a="rngX"></div><div class="rngm">${Ft.map((t, s) => `<button class="${s === __ri() ? "on" : ""}" data-a="rngSet" data-v="${s}">${t[1]}</button>`).join("")}</div>`
        : "");
  function $t(t, s) {
    const e = Nt[Gt(t.game, t.tpl)],
      n = t.rules,
      a = (t) =>
        Array.isArray(t[2])
          ? (t[2].find((s) => s[0] === n[t[0]]) || [0, n[t[0]]])[1]
          : n[t[0]] + t[2].unit,
      l = (
        e.tabs ? [["玩法", e.tabs.find((s) => s[0] === t.tpl)[1]]] : []
      ).concat(
        e.rows
          .filter(
            (t) =>
              !(
                ["players", "secs"].includes(t[0]) ||
                ("horseN" === t[0] && ["none", "allin"].includes(n.horse))
              ),
          )
          .map((t) => [t[1], a(t)]),
        e.sw
          .filter((t) => "spectate" !== t[0])
          .map((t) => [t[1], n[t[0]] ? "开启" : "关闭"]),
        e.rows.filter((t) => "secs" === t[0]).map((t) => [t[1] + "时间", a(t)]),
      );
    return s
      ? l.slice(0, 8)
      : l.concat([
          ["人数", n.players + " 人"],
          ["允许围观", n.spectate ? "开启" : "关闭"],
        ]);
  }
  const _t = (t) =>
      `<div class="tabbar">${[
        ["home", "大厅"],
        ["recs", "战绩", "record"],
        ["me", "我的"],
      ]
        .map(
          (s) =>
            `<button class="${t === s[0] ? "on" : ""}" data-a="nav" data-v="${s[0]}">${Pt(s[2] || s[0], 20)}${s[1]}</button>`,
        )
        .join("")}</div>`,
    ts = (t) => `<div class="hbar ${t ? "dk" : ""}"></div>`,
    ss = {
      ddz: ["斗地主", "经典  癞子", "#FF8A4C,#EE4E2B", "#BB3F22"],
      mj: ["麻将", "广东晃晃  四川血战", "#2CC284,#0E9160", "#06684F"],
      dle: ["大老二", "方块 3 先出", "#4D8DFF,#2A61DE", "#224EAA"],
      sss: ["十三支", "三道比牌", "#A37CFF,#7446EC", "#53369E"],
    },
    es = (t, s, e, n, a = 50.4) =>
      wt(t, {
        sm: 1,
        w: a,
        st: `position:absolute;left:${s}px;top:${e}px;transform:rotate(${n}deg);box-shadow:0 4px 8px rgba(0,0,0,.22)`,
      }),
    ns = (t, s, e, n, a = 42) =>
      xt(t, {
        w: a,
        st: `position:absolute;left:${s}px;top:${e}px;transform:rotate(${n}deg);filter:drop-shadow(0 3px 4px rgba(0,0,0,.25))`,
      }),
    as = {
      home() {
        const t = u.room && !u.room.over ? u.room : null,
          s = !t && u.away ? u.away : null,
          e = t || s ? 0 : -90,
          n = [
            [16, 226],
            [199, 226],
            [16, 422],
            [199, 422],
          ];
        return `<div class="page">${jt()}<button class="dpill" data-a="recharge">${It(18)}<b>${a(u.dia)}</b><em></em></button>\n    ${
          t && t.leaving
            ? `<div class="broom lv"><h4>已退出房间 ${t.code}</h4><p>本局系统代打，整场结束后计入战绩</p></div>`
            : t
              ? `<button class="broom" data-a="backRoom"><h4>房间 ${t.code} ${t.started ? "对局中" : "等待中"}</h4><p><span class="bt">${P(t).replace(" · ", " ")}${t.started ? `　第 ${t.round}/${t.rules.rounds} 局` : ""}</span><span class="bav">${(
                  t.seats || []
                )
                  .filter((_x) => _x && !_x.vac && (_x.me || _x.in))
                  .slice(0, 4)
                  .map((_x) => kt(_x.ava, 18))
                  .join("")}</span></p><b>返回房间</b></button>`
              : s
                ? `<button class="broom" data-a="backAsk"><h4>房间 ${s.code} 进行中</h4><p>${((p) => (p ? '当前 <em class="' + (p.score > 0 ? "w" : p.score < 0 ? "l" : "") + '">' + l(p.score) + "</em> 分，" : ""))(s.r && s.r.people && s.r.people.find((x) => x.me))}有空位可返回继续累计</p><b>重新入座</b></button>`
                : ""
        }\n    <h2 class="h-create" style="top:${190 + e}px">创建房间</h2><span class="h-note" style="top:${194 + e}px">四种玩法都支持 2–4 人</span>\n    ${["ddz", "mj", "dle", "sss"].map((t, s) => `<button class="gcard" data-a="toCreate" data-g="${t}" style="left:${n[s][0]}px;top:${n[s][1] + e}px;background:linear-gradient(162deg,${__gc[t]})"><u></u><i class="hart" style="background-image:var(--hm_${t})"></i><h3>${ss[t][0]}</h3><p>${ss[t][1]}</p><span class="plus" style="color:${ss[t][3]}"></span></button>`).join("")}\n    <button class="joinc" data-a="join" style="top:${622 + e}px"><b>123</b><h3>加入房间</h3><p>输入好友分享的 6 位房号</p>${Pt("arrow", 20)}</button>\n    ${t ? "" : `<p class="dnote" style="top:${s ? 712 : 636}px">演示版：对手由电脑扮演 · 点击右侧「演示」查看可触发的状态</p>`}${_t("home")}${ts(1)}</div>`;
      },
      create() {
        const t = Gt(h.game, h.tpl),
          s = Nt[t],
          e = h.rules,
          n = m[e.rounds],
          l = (t) => "horseN" === t[0] && ["none", "allin"].includes(e.horse);
        return `<div class="page"><button class="back" data-a="home">${Pt("back", 20)}</button><h1 class="ptitle ptb">${Bt(h.game, 26)}<span>${"mj" === h.game ? "麻将" : b[h.game]}</span></h1>${jt()}\n    <div class="scroll" style="top:100px;bottom:104px;padding-bottom:12px"><div class="card opts ${s.rows.length + (s.tabs ? 1 : 0) >= 7 ? "tight" : ""}">\n    ${s.tabs ? `<div class="row"><label>玩法</label><div class="chips">${s.tabs.map((t) => `<button class="chip ${h.tpl === t[0] ? "on" : ""}" data-a="${t[2] ? "na" : "tpl"}" data-v="${t[0]}">${t[1]}</button>`).join("")}</div></div>` : ""}\n    ${"laizi" === h.tpl ? '<p class="note wide">定地主后随机选定癞子点数，可替代任意牌，<b class="hl">大小王除外</b>。<br>软炸（混用癞子）<b>×2</b>，硬炸、纯癞子炸和王炸 <b>×4</b>。</p>' : s.note ? `<p class="note">${s.note}</p>` : ""}\n    ${s.rows
          .map(
            (t) =>
              `<div class="row"><label>${t[1]}</label>${((t) => {
                if (!Array.isArray(t[2])) {
                  const s = t[2],
                    n = l(t),
                    a = e[t[0]],
                    o = ((a - s.min) / (s.max - s.min)) * 100;
                  return `<div class="sld ${n ? "off" : ""}"><input type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${a}" data-sl="${t[0]}" data-u="${s.unit}" ${n ? "disabled" : ""} style="--p:${o}%"><div class="tk">${[...Array((s.max - s.min) / s.step + 1).keys()].map((t) => `<i class="${s.min + t * s.step <= a && !n ? "on" : ""}"></i>`).join("")}</div><b>${n ? "—" : a + s.unit}</b></div>`;
                }
                const s =
                  t[2].length >= 4 &&
                  t[2].some((t) => t[1].replace(/ /g, "").length >= 4);
                return `<div class="chips ${t[2].length >= 4 ? "c4" : ""}">${t[2]
                  .map((n) => {
                    return `<button class="chip ${l(t) ? "off" : e[t[0]] === n[0] ? "on" : ""}" ${s ? `style="flex:1 1 ${((a = n[1]), 22 + 11 * a.replace(/ /g, "").length)}px"` : ""} data-a="${l(t) ? "naH" : n[2] ? "na" : "opt"}" data-k="${t[0]}" data-v="${n[0]}">${n[1]}</button>`;
                    var a;
                  })
                  .join("")}</div>`;
              })(
                t,
              )}</div>${"scoring" === t[0] && s.note2 ? `<p class="note">${s.note2(e)}</p>` : ""}`,
          )
          .join("")}</div>\n    <div class="card sws">${s.sw
          .map((t) => {
            const D =
              ("noShuffle" === t[0] && 3 !== e.players) ||
              ("sweep" === t[0] && (4 !== e.players || !e.shoot));
            return `<div class="swrow ${D ? "dis" : ""}"><div><h4>${t[1]}</h4><p>${D ? ("sweep" === t[0] ? "仅四人局开启打枪后可用" : "仅 3 人局可用") : t[2]}</p></div><button class="sw ${e[t[0]] ? "on" : ""} ${D ? "dis" : ""}" data-a="${t[4] ? "na" : "sw"}" data-k="${t[0]}"><i></i></button></div>`;
          })
          .join(
            "",
          )}</div></div>\n    <div class="bbar"><div class="fee">房费 ${It(16)}<b>${n}</b></div><p class="feep">开局时扣除，余额 ${a(u.dia)}</p><button class="btn" data-a="create" style="left:170px;top:14px;width:196px">创建房间</button></div>${ts(1)}</div>`;
      },
      preview() {
        const t = h.room,
          s = t.seats[t.host];
        return (
          "mj" === t.game ? t.tpl : t.game,
          {
            ddz: () => es(47, 287, 156, 12, 52) + es(42, 254, 158, -8, 52),
            dle: () => es(51, 287, 156, 12, 52) + es(0, 254, 158, -8, 52),
            sss: () =>
              es(47, 292, 154, 14, 60) +
              es(42, 262, 150, 2, 60) +
              es(39, 232, 158, -12, 60),
            mj: () =>
              ns(31, 232, 162, -8, 50) +
              ns(32, 268, 154, 2, 50) +
              ns(7, 304, 162, 10, 50),
          }[t.game](),
          `<div class="page"><div class="hero" style="background:linear-gradient(165deg,${ss[t.game][2]})"><button class="back" data-a="home">${Pt("back", 20)}</button><div class="inv">${kt(s.ava, 40)}<div><h3>${__n6(s.name)} 邀请你加入牌局</h3><p class="invc">房号  ${t.code}</p></div></div><h1 class="gname">${"mj" === t.game ? "麻将" : b[t.game]}</h1><p class="gsub">${t.rules.players} 人  ·  ${t.rules.rounds} 局  ·  房主付 ${t.fee} 钻石</p><i class="hart2" style="background-image:var(--hm_${t.game})"></i></div>${jt(1)}\n    <div class="card pcard" style="left:16px;top:262px;width:358px;height:158px"><h4>座位<em>${t.seats.filter((t) => t.in && !t.me).length}/${t.rules.players}</em></h4><div class="pseats">${t.seats
            .slice(1)
            .map(
              (s, e) =>
                `<div class="ps">${kt(s.ava, 44)}<b>${s.name}</b><span class="tag ${e + 1 === t.host ? "h" : "r"}">${e + 1 === t.host ? "房主" : "已准备"}</span></div>`,
            )
            .join(
              "",
            )}<div class="ps"><i class="hole">+</i><b>空位</b><span class="tag w">等待入座</span></div></div></div>\n    <div class="card pcard" style="left:16px;top:436px;width:358px;height:274px"><h4>本桌规则<button data-a="rules">完整规则 ›</button></h4><div class="rules2">${$t(
            t,
            1,
          )
            .map((t) => `<div><span>${t[0]}</span><b>${t[1]}</b></div>`)
            .join(
              "",
            )}</div></div><p class="tip" style="left:0;right:0;top:720px">入座后请准备，满员后由房主开始</p>\n    <button class="btn" data-a="sit" style="left:24px;top:752px;width:342px">入座</button>${ts(1)}</div>`
        );
      },
      wait() {
        const t = u.room,
          s = t.seats.length,
          e = 0 === t.host,
          n = t.seats.every((t) => t.in),
          a = t.seats.every((s, e) => e === t.host || s.ready),
          o = t.seats[0],
          r = t.seats.filter((t) => !t.in).length,
          i = {
            2: [
              [147, 560],
              [147, 168],
            ],
            3: [
              [147, 560],
              [270, 168],
              [24, 168],
            ],
            4: [
              [147, 560],
              [280, 214],
              [147, 132],
              [14, 214],
            ],
          }[s],
          d = t.seats.find((t) => t.in && t.off),
          c =
            t.mid && !d
              ? `<h2>${o.ready ? "已准备，即将开始第 " + (t.round + 1) + " 局" : "准备后开始第 " + (t.round + 1) + " 局"}</h2><p>${t.backIn ? "已返回牌局，当前 " + l(o.score) + " 分" : "你从本局起参与，从 0 分起计"}</p><span class="rdyp">准备时间还剩  <span id="rcd">${Ot()}</span></span>`
              : d
                ? `<h2>${__n6(d.name)}暂时离线</h2><p class="offp">剩余 ${Math.max(0, Math.ceil((d.off - Date.now()) / 1e3))} 秒重连</p><p>离线满 60 秒仍未重连，将释放座位</p>`
                : n
                  ? e
                    ? a
                      ? "<h2>人已到齐</h2><p>开始游戏后发牌</p>"
                      : "<h2>等待好友准备</h2><p>全员准备后可开始</p>"
                    : o.ready
                      ? "<h2>已准备，等待房主开始</h2>"
                      : "<h2>准备后等待房主开始</h2>"
                  : `<h2>还差 ${r} 人开局</h2><p>邀请好友加入房间</p><div class="wbtns"><button class="wi" data-a="invite">${Pt("share", 18)}邀请好友</button><button data-a="copy">${Pt("copy", 18)}复制房号</button></div>`;
        return `<div class="page tb wr wr-${t.game}"><button class="mbtn" data-a="menu">${Pt("menu", 20)}</button><h1 class="wtitle">房间 ${t.code}</h1>${jt(1)}<button class="rstrip" data-a="rules">${P(t).replace(" · ", "  ")}  ${t.rules.rounds} 局  底分 ${t.rules.base}${"ddz" === t.game ? "  " + (t.rules.cap ? "封顶 " + t.rules.cap + " 倍" : "不封顶") : ""}${Pt("arrow", 14)}</button>\n    ${t.seats.map((s, e) => `<div class="ws" style="left:${i[e][0]}px;top:${i[e][1]}px">${s.in ? kt(s.ava, 58, Mt("in" + e, "bpop", 260, 0, St)) + `<b class="wnm"><s>${s.name}</s>${0 === e ? "（我）" : ""}</b><span class="wt ${s.off ? "off" : e === t.host ? "h" : s.ready ? "r" : "w"}" style="${Mt("rd" + e, "bpop", 220, 0, St)}">${s.off ? "剩 " + Math.max(0, Math.ceil((s.off - Date.now()) / 1e3)) + " 秒" : e === t.host ? "房主" : s.ready ? "已准备" : "未准备"}</span>` : 0 === t.host ? '<div class="hole" data-a="invite">+</div><b>邀请好友</b>' : '<div class="hole">+</div><b>空位</b>'}</div>`).join("")}\n    <div class="wmid">${c}</div>\n     ${e ? `<button class="btn ${n && a && !d ? "" : "off"}" data-a="start" style="left:16px;top:752px;width:358px">开始游戏</button>` : `<button class="btn ${o.ready ? "off" : ""}" data-a="iReady" style="left:16px;top:752px;width:358px">${o.ready ? "已准备" : "准备"}</button>`}${ts()}</div>`;
      },
      table() {
        const t = u.room;
        return t && t.g
          ? `<div class="page tb g-${t.game} ${t.spec ? "spec" : ""} ${!A || ("round" !== A.n && "detail" !== A.n) ? "" : "rov"}">${t.spec ? '<div class="specb">围观中</div>' + (("ddz" !== t.game && "dle" !== t.game) || "over" === t.g.ph ? ("mj" === t.game && "over" !== t.g.ph ? `<i class="spc" style="left:14px;top:700px;width:auto;padding:0 10px;background:rgba(0,0,0,.35);box-shadow:none;font-size:12px;font-weight:500">手牌 ${t.g.hands[0].length} 张</i>` : "") : `<i class="spc">${t.g.hands[0].length}</i>`) : ""}<button class="mbtn" data-a="menu">${Pt("menu", 20)}</button><span class="rnd">第 ${t.round}/${t.rules.rounds} 局</span>${jt(1)}${fs[t.game](t)}${t.bubble ? `<div class="bubble">${t.bubble.voice ? Pt("chat", 14) : ""}${t.bubble.t}</div>` : ""}${ts()}</div>`
          : as.home();
      },
      final() {
        const t = u.room,
          s = je(t),
          e = s.seats,
          n = e.length,
          a = e
            .map((t, s) => s)
            .sort((t, s) => e[t].rank - e[s].rank || e[s].score - e[t].score),
          r = e[a[0]],
          i = a.slice(1, 3),
          d = a.slice(3),
          c = (t) => (t.left ? '<u class="lt">已退出</u>' : ""),
          p = (t, s) =>
            `<div class="pp r${t.rank}" style="left:${s}px;top:84px">${kt(t.ava, 48)}<b><s class="pnm">${t.name}</s>${c(t)}</b><span class="sc ${o(t.score)}">${l(t.score)}</span></div>`;
        return `<div class="page">${jt()}<h1 class="ftitle">牌局结束</h1><p class="fsub">${P(t).replace(" · ", " ")} · ${t.hist.length < t.rules.rounds ? `已完成 ${t.hist.length}/${t.rules.rounds} 局 · 提前结束` : `${t.rules.rounds} 局已完成`} · 房号 ${t.code}</p>\n    <div class="podium">${((f = r), `<div class="pp p1" style="left:119px;top:26px"><div class="crown"></div>${kt(f.ava, 64)}<span class="big">大赢家</span><b><s class="pnm">${f.name}</s>${c(f)}</b><span class="sc ${o(f.score)}">${l(f.score)}</span></div>`)}${void 0 !== i[0] ? p(e[i[0]], 12) + `<div class="step s${Math.max(2, Math.min(3, e[i[0]].rank))}" style="left:22px;top:224px;height:48px">${e[i[0]].rank}</div>` : ""}${void 0 !== i[1] ? p(e[i[1]], 226) + `<div class="step s${Math.max(2, Math.min(3, e[i[1]].rank))}" style="left:236px;top:224px;height:48px">${e[i[1]].rank}</div>` : ""}<div class="step s1" style="left:129px;top:198px;height:74px">1</div></div>\n    <div class="fdata"><div><span>局数</span><b>${t.hist.length} 局</b></div><div><span>时长</span><b>${Math.max(1, Math.round((Date.now() - (t.t0 || Date.now())) / 6e4))} 分钟</b></div><div><span>房费（房主付）</span><b>${It(16)}${t.fee}</b></div></div>\n    <div class="fhist"><h4>逐局得分<span>${1 === d.length ? `第 ${e[d[0]].rank} 名 ${e[d[0]].name} ${l(e[d[0]].score)}` : d.length ? `共 ${n} 人参与，第 4 名起见下表` : `共 ${s.hist.length} 局 · 点选看明细`}</span></h4>${ls(e, s.hist)}</div>\n    <div class="bbar">${0 === t.host ? '<button class="btn sec" data-a="home" style="left:24px;top:14px;width:92px">返回大厅</button><button class="btn sec" data-a="saveShot" style="left:124px;top:14px;width:132px">保存战绩截图</button><button class="btn" data-a="again" style="left:264px;top:14px;width:102px">再来一场</button>' : '<button class="btn sec" data-a="home" style="left:24px;top:14px;width:124px">返回大厅</button><button class="btn" data-a="saveShot" style="left:160px;top:14px;width:206px">保存战绩截图</button><p class="bnote">房主再来一场时，你会在这里收到新桌邀请</p>'}</div>${ts(1)}</div>`;
        var f;
      },
      recs() {
        const t = h.f || "all",
          s = h.tab || "list",
          e = u.recFail
            ? []
            : u.recs.filter(
                (s) =>
                  !s.pend &&
                  ("all" === t || s.game === t) &&
                  ((t) => {
                    const s = Ft[__ri()][0],
                      e = (t) => Math.floor((t + 288e5) / 864e5);
                    return (
                      !t.ts ||
                      (1 === s
                        ? e(t.ts) === e(Date.now())
                        : Date.now() - t.ts <= 864e5 * s)
                    );
                  })(s),
              ),
          n = e.filter((t) => t.done > 0 && 0 !== t.mineN),
          a = (t) => t.seats.find((t) => t.me),
          r = n.reduce((t, s) => t + a(s).score, 0),
          i = n.filter((t) => 1 === a(t).rank && !t.pend).length,
          d = n.length ? Math.max(...n.map((t) => a(t).score)) : 0,
          c = "host" === h.role ? e.filter((t) => t.host) : n,
          p = e.filter((t) => t.host);
        let f;
        if ("list" === s) {
          const t = g().slice(0, 5),
            s = (() => {
              const t = new Date(Date.now() - 864e5),
                s = (t) => String(t).padStart(2, "0");
              return s(t.getMonth() + 1) + "-" + s(t.getDate());
            })(),
            e = (e) =>
              (e === t ? "今天 · " : e === s ? "昨天 · " : "") +
              +e.slice(0, 2) +
              "月" +
              +e.slice(3, 5) +
              "日",
            A = n.slice(0, 7).reverse(),
            v = Math.max(1, ...A.map((t) => Math.abs(a(t).score))),
            m = A.length
              ? `<div class="l7"><div>${A.map((_q) => {
                  const _e = a(_q).score;
                  return `<i class="${_e < 0 ? "n" : _e > 0 ? "" : "z"}">${_e < 0 ? "负" : _e > 0 ? "胜" : "平"}</i>`;
                }).join(
                  "",
                )}</div><p>近 ${A.length} 场  ${A.filter((_q) => a(_q).score > 0).length} 胜 ${A.filter((_q) => a(_q).score < 0).length} 负${A.some((_q) => !a(_q).score) ? " " + A.filter((_q) => !a(_q).score).length + " 平" : ""}</p></div>`
              : "";
          let b = "";
          f =
            ("host" === h.role
              ? `<div class="card sum s1"><span>我创建的</span>${__rb(Pt("arrow", 12))}<h1>${p.length}<small> 场</small></h1><p>${Lt()} · 已开局的房间</p><div class="kpi"><div><span>总局数</span><b>${p.reduce((t, s) => t + s.done, 0)}</b></div><div><span>房费支出</span><b class="dm">${It(16)}${p.reduce((t, s) => t + s.fee, 0)}</b></div><div><span>已退还</span><b class="dm">${It(16)}${p.filter((t) => t.refund).reduce((t, s) => t + s.fee, 0)}</b></div></div></div>`
              : `<div class="card sum s1"><span>计分牌合计</span>${__rb(Pt("arrow", 12))}<h1 class="${o(r)} ${l(r).length > 8 ? "lg" : ""}">${l(r)}</h1><p>${Lt()} · ${n.length} 场</p>${m}<div class="kpi"><div><span>场次</span><b>${n.length}</b></div><div><span>胜场（胜率）</span><b>${i}${n.length ? `（${Math.round((i / n.length) * 100)}%）` : ""}</b></div><div><span>最佳单场</span><b class="${o(d)}">${l(d)}</b></div></div></div>`) +
            `<div class="sect"><h2>牌局记录</h2><div class="seg"><button class="${"host" !== h.role ? "on" : ""}" data-a="role" data-v="played">我参与的</button><button class="${"host" === h.role ? "on" : ""}" data-a="role" data-v="host">我创建的</button></div></div>\n      ${
              c.length
                ? c
                    .map((t) => {
                      const s = a(t),
                        n = u.recs.indexOf(t),
                        r = t.t.slice(0, 5),
                        i = r !== b ? `<p class="dgrp">${e(r)}</p>` : "";
                      return (
                        (b = r),
                        i +
                          `<button class="card rec" data-a="recDetail" data-i="${n}">${Bt(t.game)}<h4>${t.name}</h4><p>${t.t.slice(6)} · ${t.mineN && "host" !== h.role ? "参与 " + t.mineN + " 局" : t.done + "/" + t.total + " 局"} · ${("host" === h.role && !t.refund && "中途退出" !== t.reason && t.reason) || t.n + " 人"}</p><div class="avs">${t.seats.map((t) => kt(t.ava, 18)).join("")}<span>房号 ${t.code}</span></div>${"host" === h.role ? `<b class="d ${t.refund ? "zero" : ""}" style="${t.refund ? "font-size:16px" : ""}">${t.refund ? "已退还" : It(14) + "−" + t.fee}</b><span class="rkp">${t.refund ? "首局未完成" : "房费"}</span>` : `<b class="d ${o(s.score)} ${l(s.score).length > 8 ? "lg" : ""}">${l(s.score)}</b><span class="rkp ${1 !== s.rank || t.pend ? "" : "g"}">${t.pend ? "名次待定" : "第 " + s.rank + " 名"}</span>`}</button>`
                      );
                    })
                    .join("")
                : u.recFail
                  ? '<div class="empty"><i class="rec off"></i><b>战绩加载失败</b>请检查网络连接后重试<br><button class="rtry" data-a="recRetry">重新加载</button></div>'
                  : '<div class="empty"><i class="rec"></i><b>暂无牌局记录</b>和好友完成一场牌局后，战绩会显示在这里</div>'
            }`;
        } else if ("stat" === s) {
          const s = n.reduce((t, s) => t + (s.mineN || s.done), 0),
            e = n.reduce(
              (t, s) =>
                t +
                s.hist.filter((t) => t[s.seats.findIndex((t) => t.me)] > 0)
                  .length,
              0,
            ),
            i = n.reduce(
              (t, s) =>
                t +
                s.hist.filter((t) => t[s.seats.findIndex((t) => t.me)] < 0)
                  .length,
              0,
            ),
            d = n.length ? Math.round(r / n.length) : 0,
            c = Math.max(
              1,
              ...[1, 2, 3, 4].map(
                (t) => n.filter((s) => !s.pend && a(s).rank === t).length,
              ),
            ),
            p = "all" === t ? 4 : Math.max(2, ...n.map((t) => t.n));
          f = `<div class="card stc"><h3>${"all" === t ? "全部玩法" : b[t]}总览</h3>${__rb(Pt("arrow", 12))}<div class="k4"><div><span>场次</span><b>${n.length}</b></div><div><span>局数</span><b>${s}</b></div><div><span>局胜率</span><b>${s ? Math.round((e / s) * 100) + "%" : "—"}</b></div><div><span>场均得分</span><b class="${o(d)}">${n.length ? l(d) : "—"}</b></div></div><div class="wl"><i style="flex:${e || (i ? 0 : 1)}"></i><i class="l" style="flex:${i || (e ? 0 : 1)}"></i></div><p class="wlt"><span>胜 ${e} 局</span><span>负 ${i} 局</span></p></div>\n      <div class="card stc" style="margin-top:12px"><h3>名次分布</h3><em>共 ${n.length} 场</em>${
            [...Array(p).keys()]
              .map((t) => {
                const s = n.filter((s) => a(s).rank === t + 1).length;
                return `<div class="rb"><span>第 ${t + 1} 名</span><u><i class="${t ? "x" : ""}" style="width:${(s / c) * 100}%"></i></u><b>${s} 次</b></div>`;
              })
              .join("") +
            (() => {
              const more = n.filter((s) => !s.pend && a(s).rank > p).length;
              return more
                ? `<div class="rb"><span>第 ${p + 1} 名起</span><u><i class="x" style="width:${Math.min(100, (more / c) * 100)}%"></i></u><b>${more} 次</b></div>`
                : "";
            })()
          }</div>${
            "all" !== t
              ? (() => {
                  const s = {};
                  n.forEach((t) =>
                    Object.keys(t.stat || {}).forEach(
                      (e) =>
                        (s[e] = /^(maxMul|maxFan|maxHorse|best)$/.test(e)
                          ? Math.max(s[e] || 0, t.stat[e])
                          : (s[e] || 0) + t.stat[e]),
                    ),
                  );
                  const e = n.some((t) => t.stat),
                    a = (t, n) => (e ? (s[t] || 0) + n : "—"),
                    o = (t, e) =>
                      s[e] ? Math.round(((s[t] || 0) / s[e]) * 100) + "%" : "—",
                    r = {
                      ddz: [
                        ["当地主", a("lord", " 次")],
                        ["地主胜率", o("lordWin", "lord")],
                        ["农民胜率", o("farmWin", "farm")],
                        ["春天", a("spring", " 次")],
                        ["打出炸弹", a("bombs", " 个")],
                        ["单局最大倍数", e && s.maxMul ? "×" + s.maxMul : "—"],
                      ],
                      mj: [
                        ["胡牌", a("hu", " 次")],
                        ["自摸", a("zimo", " 次")],
                        ["点炮", a("pao", " 次")],
                        ["杠", a("gang", " 次")],
                        [
                          "单局最高番",
                          e && void 0 !== s.maxFan ? s.maxFan + " 番" : "—",
                        ],
                        [
                          "单局最多中马",
                          e && void 0 !== s.maxHorse ? s.maxHorse + " 马" : "—",
                        ],
                      ],
                      dle: [
                        ["先出完", a("first", " 次")],
                        ["一张未出被关", a("shut", " 次")],
                        ["单局最高得分", e && s.best ? l(s.best) : "—"],
                      ],
                      sss: [
                        ["打枪", a("shoot", " 次")],
                        ["被打枪", a("shot", " 次")],
                        ["全垒打", a("sweep", " 次")],
                        ["特殊牌型", a("special", " 次")],
                      ],
                    }[t];
                  return `<div class="card stc sp6" style="margin-top:12px"><h3>${b[t]}专项</h3><div class="g6">${r.map((t) => `<div><span>${t[0]}</span><b>${t[1]}</b></div>`).join("")}</div></div>`;
                })()
              : ""
          }`;
        } else {
          const t = {};
          n.forEach((s) =>
            s.seats
              .filter((t) => !t.me)
              .forEach((e) => {
                const n = (t[e.name] = t[e.name] || {
                  ava: e.ava,
                  n: 0,
                  w: 0,
                  sc: 0,
                });
                (n.n++, (n.sc += a(s).score), a(s).score > e.score && n.w++);
              }),
          );
          const s = Object.keys(t).sort((s, e) =>
            h.ps
              ? t[e].sc - t[s].sc || t[e].n - t[s].n
              : t[e].n - t[s].n || t[e].sc - t[s].sc,
          );
          f =
            `<div class="card stc"><h3>牌友总览</h3>${__rb(Pt("arrow", 12))}<div class="k4 k3"><div><span>牌友</span><b>${s.length} 人</b></div><div><span>同桌场次</span><b>${n.length} 场</b></div><div><span>最常同桌</span><b>${s[0] || "—"}</b></div></div></div><div class="sect" style="margin:14px 0 9px;justify-content:flex-start"><h2>全部牌友</h2><span style="font-size:12px;color:#9C9284;margin-left:8px;flex:1">分数为我与该牌友同桌时的输赢</span><button class="mon" data-a="palSort" style="height:30px;font-size:12px;font-family:inherit">${h.ps ? "按我的得分" : "按同桌场次"}${Pt("arrow", 12)}</button></div>` +
            (s.length
              ? `<div class="card" style="padding:0 16px">${s.map((s) => `<div class="frow">${kt(t[s].ava, 40)}<b>${s}<small>同桌 ${t[s].n} 场 · ${t[s].w} 胜 ${t[s].n - t[s].w} 负</small></b><em class="${o(t[s].sc)}">${l(t[s].sc)}</em></div>`).join("")}</div>`
              : '<div class="empty"><i></i><b>暂无牌友</b>与好友同桌完成一局后显示</div>');
        }
        return `<div class="page">${jt()}<h1 class="ptitle big">战绩</h1><div class="tabs">${[
          ["list", "牌局"],
          ["stat", "统计"],
          ["pal", "牌友"],
        ]
          .map(
            (t) =>
              `<button class="${s === t[0] ? "on" : ""}" data-a="rtab" data-v="${t[0]}">${t[1]}</button>`,
          )
          .join("")}</div>${
          "pal" === s
            ? ""
            : `<div class="fchips">${[
                ["all", "全部"],
                ["ddz", "斗地主"],
                ["mj", "麻将"],
                ["dle", "大老二"],
                ["sss", "十三支"],
              ]
                .map(
                  (s) =>
                    `<button class="${t === s[0] ? "on" : ""}" data-a="rf" data-v="${s[0]}">${s[1]}</button>`,
                )
                .join("")}</div>`
        }<div class="scroll" style="top:${"pal" === s ? 144 : 182}px;bottom:0;padding-bottom:110px">${f}</div>${_t("recs")}${ts(1)}</div>`;
      },
      rec() {
        const t = u.recs[h.i],
          s = t.seats.findIndex((t) => t.me),
          e = t.seats[s],
          n = t.seats
            .map((t, s) => s)
            .sort((s, e) => (t.seats[s].rank || 9) - (t.seats[e].rank || 9)),
          a = (s) => t.hist.filter((t) => t[s] > 0).length,
          r = t.hist.length ? Math.max(...t.hist.map((t) => t[s] || 0)) : 0,
          i = t.rules || {},
          d = t.tpl && Nt[Gt(t.game, t.tpl)],
          c = ["底分 " + (i.base || 1)]
            .concat(
              "ddz" === t.game
                ? [i.cap ? "封顶 " + i.cap + " 倍" : "不封顶"]
                : [],
              d ? d.sw.filter((t) => !t[4] && i[t[0]]).map((t) => t[1]) : [],
            )
            .join(" · ");
        return `<div class="page"><button class="back" data-a="recsBack">${Pt("back", 20)}</button><h1 class="ptitle big">牌局详情</h1>${jt()}<div class="scroll" style="top:96px;bottom:0;padding-bottom:40px">\n    <div class="card rinfo">${Bt(t.game, 52)}<h3>${t.name}</h3><div class="tg"><span>${t.reason && "中途退出" !== t.reason ? t.reason : "已结束"}</span>${((__h) => (__h ? `<span class="o"><i>房主</i><s>${__h}</s>${t.host ? "<u>（我）</u>" : ""}</span>` : ""))(t.hn || (t.seats.find((__s) => (t.host ? __s.me : !__s.me)) || {}).name)}</div><em>房号 ${t.code}</em><hr><div class="g4"><div><span>开始时间</span><b>${t.t}</b></div><div><span>时长</span><b>${t.dur || 1} 分钟</b></div><div><span>局数</span><b>${t.done}/${t.total} 局</b></div><div><span>人数</span><b>${t.n} 人</b></div></div><p>规则：${c}</p></div>\n    ${
          t.done
            ? `<div class="mysc ${e.score < 0 ? "l" : ""}"><span>我的得分</span><p>${t.pend ? "名次待定" : "第 " + e.rank + " 名"} · ${t.mineN ? "参与 " + t.mineN + " 局 · " : ""}赢 ${a(s)} 局${t.pend ? "" : " · 单局最高 " + l(r)}</p><b class="${o(e.score)} ${l(e.score).length > 6 ? "lg" : ""}">${l(e.score)}</b></div>\n    <div class="sect2"><h2>玩家得分</h2><span>按得分从高到低</span></div><div class="card ptab"><div class="th"><span>名次</span><span>玩家</span><span>赢局</span><span>得分</span></div>${n
                .map((s) => {
                  const e = t.seats[s];
                  return `<div class="tr ${e.me ? "me" : ""}"><i class="rk ${1 !== e.rank || t.pend ? "" : "g"}">${t.pend ? "—" : e.rank}</i>${kt(e.ava, 32)}<b><s>${e.name}</s>${e.me ? "<u>我</u>" : ""}${e.left ? '<u class="g">已退出</u>' : e.from > 1 ? '<u class="g">第 ' + e.from + " 局加入</u>" : ""}</b><span>${a(s)}</span><em class="${o(e.score)}">${l(e.score)}</em></div>`;
                })
                .join(
                  "",
                )}</div>\n    <div class="sect2"><h2>逐局得分</h2></div><div class="card" style="padding:4px 16px 12px;border-radius:16px">${ls(t.seats, t.hist)}</div>`
            : `<div class="empty"><i></i><b>首局未完成</b>${t.host ? "房费 " + t.fee + " 钻石已退还" : "本场已结束，不计分"}</div>`
        }</div>${ts(1)}</div>`;
      },
      redeem: () =>
        `<div class="page"><button class="back" data-a="redeemBack">${Pt("back", 20)}</button><h1 class="ptitle">储值卡兑换</h1>${jt()}\n    <div class="scard"><h3>钻石储值卡</h3><p>输入 16 位卡密兑换钻石</p><span>XXXX XXXX XXXX XXXX</span>${Pt("diamond", 80)}</div>\n    <b class="abs" style="left:16px;top:274px;font-size:15px;line-height:18px">卡密</b><span class="ccnt">${Math.min(16, (h.code || "").replace(/\s/g, "").length)} / 16</span><input class="inp cinp ${h.err ? "err" : ""}" data-m="code" maxlength="19" placeholder="请输入 16 位卡密" value="${h.code || ""}" autocomplete="off">${h.err ? `<p class="cerr">${h.err}</p>` : ""}<p class="chint ${h.err ? "low" : ""}">每个卡密限兑换 1 次，钻石按面额即时到账，与充值钻石合并使用。</p>\n    <div class="bbar"><button class="btn ${(h.code || "").replace(/\s/g, "").length < 16 ? "off" : ""}" data-a="redeemGo" style="left:24px;top:14px;width:342px">兑换</button></div>${ts(1)}</div>`,
      me: () =>
        `<div class="page">${jt()}<div class="prof"><button class="ring" data-a="profile">${kt(u.ava, 48)}</button><div><h2>${u.name}<button data-a="profile">${Pt("edit", 16)}</button></h2><button class="uid" data-a="copyId">ID ${u.uid.replace(" ", "")} ${Pt("copy", 13)}</button></div></div>\n    <div class="wallet"><span>钻石余额</span><h1>${a(u.dia)}</h1><p>用于房费和快捷语音，不可提现</p><button class="wb1" data-a="recharge">充值</button><button class="wb2" data-a="redeem">储值卡兑换</button></div>\n    <div class="card menu"><button data-a="ledger">${Pt("record", 20)}钻石明细<span>查看全部收支</span>${Pt("arrow", 16, "ar")}</button><button data-a="kf">${Pt("service", 20)}联系客服${Pt("arrow", 16, "ar")}</button><button data-a="share">${Pt("share", 20)}分享给好友${Pt("arrow", 16, "ar")}</button><button data-a="agree">${Pt("agreement", 20)}用户协议${Pt("arrow", 16, "ar")}</button><div>${Pt("version", 20)}当前版本<span>v1.0.0</span></div></div>${_t("me")}${ts(1)}</div>`,
      ledger() {
        const t = h.f || "all",
          s = u.ledger.filter(
            (s) => "all" === t || ("in" === t ? s.amt > 0 : s.amt < 0),
          ),
          e = u.ledger.filter((t) => t.amt > 0).reduce((t, s) => t + s.amt, 0),
          n = u.ledger.filter((t) => t.amt < 0).reduce((t, s) => t + s.amt, 0),
          o = new Date();
        return `<div class="page"><button class="back" data-a="meBack">${Pt("back", 20)}</button><h1 class="ptitle big">钻石明细</h1>${jt()}<div class="scroll" style="top:96px;bottom:0;padding-bottom:30px"><div class="lhead"><u></u><div><span>当前余额</span><b>${a(u.dia)}</b></div><div><span>本月收入</span><b>+${a(e)}</b></div><div><span>本月支出</span><b>${n ? "−" + a(-n) : "0"}</b></div></div>\n    <div style="display:flex;justify-content:space-between;margin-top:16px"><div class="seg lg">${[
          ["all", "全部"],
          ["in", "收入"],
          ["out", "支出"],
        ]
          .map(
            (s) =>
              `<button class="${t === s[0] ? "on" : ""}" data-a="lf" data-v="${s[0]}">${s[1]}</button>`,
          )
          .join(
            "",
          )}</div><button class="mon">${o.getFullYear()}-${String(o.getMonth() + 1).padStart(2, "0")}${Pt("arrow", 12)}</button></div>\n    ${s.length ? `<div class="card llist">${s.map((t) => `<div class="lrow"><div><h4>${t.type}</h4><p>${t.t} · ${t.desc}</p></div><div class="rr"><b class="${t.amt > 0 ? "win" : "lose"}">${l(t.amt)}</b><span>余额 ${a(t.bal)}</span></div></div>`).join("")}</div><p class="tip" style="margin-top:14px">仅显示最近 90 天的记录</p>` : '<div class="empty"><i></i><b>暂无钻石变动</b>开房或发送快捷语音后在此显示</div>'}</div>${ts(1)}</div>`;
      },
    };
  function ls(t, s) {
    const e = t.findIndex((t) => t.me),
      n = t.length > 4;
    return `<table class="ht ${n ? "many" : ""}"><tr><th>局</th>${t.map((t, s) => `<th class="${s === e ? "me" : ""} ${t.left ? "lf" : ""}"><span class="nm">${kt(t.ava, n ? 16 : 18)}<b>${t.name}</b></span>${t.left ? '<i class="lf">已退出</i>' : t.from > 1 ? '<i class="jn">后加入</i>' : ""}</th>`).join("")}</tr>${s.map((t, s) => `<tr><td>第 ${s + 1} 局</td>${t.map((t, s) => (null == t ? `<td class="na ${s === e ? "me" : ""}">—</td>` : `<td class="${o(t)} ${s === e ? "me" : ""}">${l(t)}</td>`)).join("")}</tr>`).join("")}<tr class="sum"><td>合计</td>${t.map((t, s) => `<td class="${o(t.score)} ${s === e ? "me" : ""} ${l(t.score).length > 7 ? "lg" : ""}">${l(t.score)}</td>`).join("")}</tr></table>`;
  }
  const os = { left: [12, 254], right: [314, 254], top: [163, 88] };
  function rs(t, s, e, n = {}) {
    const l = t.seats[s],
      o = n.xy || os[e];
    return l.vac
      ? `<div class="seat p-${e} vac" data-s="${s}" style="left:${o[0]}px;top:${o[1]}px"><div class="hole">+</div><b>空位</b></div>`
      : `<div class="seat p-${e} ${n.on ? "on" + (__otr(t, s, n) ? " tmr" : "") : ""} ${l.gone ? "gone" : ""}" data-s="${s}" style="left:${o[0]}px;top:${o[1]}px">${kt(l.ava, 52)}${__otr(t, s, n)}${l.gone ? '<em class="gtag">已退出·代打</em>' : ""}${n.tag ? `<em class="role ${n.tagc || ""}" style="${Mt("lord", "dropIn", 320, 0, St)}">${n.tag}</em>` : ""}<b>${l.name}</b><span class="sc">${l.score > 0 ? "+" : l.score < 0 ? "−" : ""}${__sc(l.score)}</span>${void 0 !== n.cnt ? `<i class="cnt ${n.cnt <= 1 ? "c1" : 2 === n.cnt ? "c2" : ""}" style="${Mt("al" + s, "cntb", 180, 0, "ease-out", 1)}"><u>${n.cnt}</u></i>` : ""}${n.below ? `<div class="wrow">${(n.warns || []).map((t) => `<u class="warn ${t[1] || ""}">${t[0]}</u>`).join("")}</div>` : (n.warns || []).map((t, s) => `<u class="warn ${t[1] || ""}" style="top:${"top" === e ? 20 + 24 * s : 106 + 20 * s}px">${t[0]}</u>`).join("")}</div>`;
  }
  function is(t, s, e, n, a = 0, B = 0) {
    if (!t) return "";
    const l = "center" !== s,
      o = (u.room && u.room.g && u.room.g.eff) || {},
      r = (t) => (void 0 !== o[t] ? X[o[t]] : "");
    if ("pass" === t)
      return `<div class="pz ${s}" style="${"left" === s ? `left:${B ? e - 6 : e + 4}px` : "right" === s ? `right:${B ? 390 - e - 6 : 390 - e + 2}px` : ""};top:${B && B < 3 && !(!l && !a && u.room && u.room.auto) ? (l ? n + 98 : 551) : n + (l ? 10 : 14)}px"><span class="pass" style="${Mt("p" + a, "bpop", 160, 0, St)}">不出</span></div>`;
    const i = t.length,
      d =
        0 === a
          ? ""
          : "left" === s
            ? "fromL"
            : "right" === s
              ? "fromR"
              : "fromT";
    let c = 0;
    if (l) {
      const l = Math.ceil(i / 5),
        o = Math.ceil(i / l),
        p = B > 1 ? 26 : Math.min(22, 49 / Math.max(1, o - 1));
      return [...Array(l).keys()]
        .map((l) => {
          const i = t.slice(l * o, l * o + o),
            f = (i.length - 1) * p + (B > 1 ? 43 : 36),
            u = "left" === s ? e : e - f;
          return i
            .map((t, s) =>
              wt(t, {
                sm: 1,
                w: B > 1 ? 43 : 36,
                tag: r(t),
                st: `position:absolute;left:${u + s * p}px;top:${B > 1 ? n + 9 + 31 * l : n + 25 * l}px;z-index:1;${Mt("p" + a, d, 180, 14 * c++)}`,
              }),
            )
            .join("");
        })
        .join("");
    }
    const p = i > 10,
      f = p ? Math.ceil(i / 2) : i,
      h = B === 3 ? 22 : Math.min(26.5, 257 / Math.max(1, f - 1));
    return (p ? [t.slice(0, f), t.slice(f)] : [t])
      .map((t, s) =>
        ((t, s) => {
          const e = (390 - ((t.length - 1) * h + (B === 3 ? 36 : 43))) / 2;
          return t
            .map((t, n) =>
              wt(t, {
                sm: 1,
                w: B === 3 ? 36 : 43,
                pc: 0 === a,
                tag: r(t),
                st: `position:absolute;left:${e + n * h}px;top:${s}px;z-index:1;${d ? Mt("p" + a, d, 180, 14 * c++) : ""}`,
              }),
            )
            .join("");
        })(t, B === 3 ? n + 20 + 25 * s : n + 30 * s),
      )
      .join("");
  }
  function ds(t, s, e, n, a) {
    const l = t.length,
      o = l > 20 ? Math.ceil(l / 2) : 10,
      r = Math.max(0, l - o),
      i = l - r,
      d = l > 20 ? 306 / (o - 1) : i >= 9 ? 34 : 38,
      c = Math.round((390 - ((i - 1) * d + 68)) / 2);
    let p = null,
      f = 0;
    const h =
        u.room && "ddz" === u.room.game && u.room.g && u.room.g.lz >= 0
          ? u.room.g.lz
          : -1,
      PU =
        u.room &&
        "ddz" === u.room.game &&
        u.room.g &&
        u.room.g.hands &&
        4 === u.room.g.hands.length,
      A = (t, n, l) =>
        t
          .map((t, o, K) => {
            const r = l + o * d,
              i = s.includes(t);
            return (
              (p = [r, n - (i ? 16 : 0)]),
              wt(t, {
                a: e,
                sel: i,
                cls:
                  t % 54 > 51
                    ? "j" +
                      ((t % 54) - 52) +
                      (n < 60 || o < K.length - 1 ? " nbj" : "")
                    : n < 60 || o < K.length - 1
                      ? "nb"
                      : "",
                cn:
                  t % 54 > 51
                    ? n < 60
                      ? 1
                      : 0
                    : d < 26
                      ? 2
                      : n < 60 && n > 0
                        ? 1
                        : 0,
                cw: o < K.length - 1 ? d : 28,
                tag: h >= 0 && T(t) === h ? "癞" : "",
                st: `left:${r}px;top:${n}px;${Mt("deal", "dealIn", 260, 45 * f++)}${a && a.includes(t) ? Mt("lord", "cardDrop", 300, 640) : ""}${i ? Mt("shake", "shake", 240, 0, "linear") : ""}`,
              })
            );
          })
          .join(""),
      v =
        (r ? A(t.slice(0, r), PU || l > 20 ? -12 : 16, c) : "") +
        A(t.slice(r), 60, c);
    return `<div class="hand ${u.room && u.room.auto ? "dimh" : ""}${PU || l > 20 ? " dense" : ""}">${/*design-1214ag*/ n && p ? v.slice(0, -6) + `<span class="lordtag" style="left:38px;top:4px;${Mt("deal", "fadeIn", 200, 800)}">地主</span></div>` : v}</div>`;
  }
  const cs = (t, s, e = "") =>
      `<div class="mei" style="top:${s}px">${kt(t.seats[0].ava, 28)}<b>${t.seats[0].name}</b>${e}<span class="sc">${t.seats[0].score > 0 ? "+" : t.seats[0].score < 0 ? "−" : ""}${__sc(t.seats[0].score)}</span></div><button class="pill ${t.auto ? "on" : ""}" data-a="auto" style="left:${t.auto ? 258 : 264}px;top:${s}px">${t.auto ? "托管中" : Pt("auto", 16) + "托管"}</button>${"dle" === t.game ? `<button class="pill lp ${window.__lipai ? "on" : ""}" data-a="lipai" style="left:${t.auto ? 176 : 182}px;top:${s}px"><svg class="lpi" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2.5 4H13.5M2.5 8H10M2.5 12H6.5" stroke-width="1.5" stroke-linecap="round" stroke="#fff"/></svg>${window.__lipai ? "按点数排" : "按花色排"}</button>` : ""}${"mj" === t.game && t.g ? __mjtb(t, mt, k.mj.opt(t, 0), s) : ""}<button class="pill" data-a="chat" style="left:322px;top:${s}px">${Pt("chat", 16)}聊天</button>${t.auto && t.g && "over" !== t.g.ph && "horse" !== t.g.ph && "show" !== t.g.ph ? `${("ddz" === t.game || "dle" === t.game) && t.g.plays && t.g.plays[0] ? "" : `<div class="tipbar autot" style="top:${s - 116}px">系统正在代你出牌</div>`}<button class="tbtn or" data-a="auto" style="left:115px;top:${s - 72}px;width:160px">取消托管</button>` : ""}`,
    ps = (t, s = 544, e) => {
      e = e || 2 === t.length;
      const n = t.length,
        a = e ? 116 : n >= 4 ? 72 : 3 === n ? 96 : 160,
        l = e ? 12 : 8,
        o = e ? 112 : n >= 3 ? 63 : 115;
      return t
        .map(
          (t, e) =>
            `<button class="tbtn ${t[1]}" data-a="${t[2]}" ${void 0 !== t[3] ? `data-v="${t[3]}"` : ""} style="left:${o + e * (a + l)}px;top:${s}px;width:${a}px">${t[0]}</button>`,
        )
        .join("");
    },
    fs = {
      ddz(t) {
        const s = t.g,
          e = s.hands.length,
          n = s.dk || 1,
          a = void 0 === s.lz ? -1 : s.lz,
          l = 4 === e,
          o = 0 === s.turn && !t.auto,
          r = s.lord >= 0,
          i =
            2 === e
              ? ["me", "top"]
              : l
                ? ["me", "right", "top", "left"]
                : ["me", "right", "left"],
          d = Array(15).fill(0);
        if (r) {
          const t = new Set(s.out.concat(s.hands[0], 2 === e ? s.bottom : []));
          for (let s = 0; s < 54 * n; s++) t.has(s) || d[14 - T(s)]++;
        }
        let c = "";
        if ("bid" === s.ph)
          c = o
            ? Zt() +
              ps([
                ["不叫", "blue", "bid", 0],
                ...[1, 2, 3].map((t) => [
                  t + " 分",
                  t <= s.best ? "gray" : "or",
                  "bid",
                  t,
                ]),
              ])
            : `<div class="waitp"><span>等待${__n6(t.seats[s.turn].name)}叫分…</span></div>`;
        else if ("double" === s.ph)
          c = s.dblDone[0]
            ? '<div class="waitp"><span>等待其他玩家选择…</span></div>'
            : Zt("left:59px") +
              ps([
                ["不加倍", "blue", "dbl", 0],
                ["加倍", "or", "dbl", 1],
              ]);
        else if ("play" === s.ph && o) {
          const t =
            !s.last ||
            lt(s.hands[0], s.last, { lz: a, dk: n, wild: !0 }).length > 0;
          c =
            Zt() +
            ps(
              t
                ? [
                    ["不出", s.last ? "blue" : "gray", "pass"],
                    ["提示", "green", "hint"],
                    [
                      s.choose && s.choose.length
                        ? "出 " + __wl(s.choose[s.chooseI || 0], X, it)
                        : s.__sw && s.__sw.lab
                          ? "出 " + s.__sw.lab
                          : "出牌",
                      "or",
                      "play",
                    ],
                  ]
                : [["要不起", "cant", "pass"]],
            );
        }
        const p = r ? 254 : 236,
          f = s.eff || {},
          u = s.bottom.length,
          h = u > 3 ? 28 : 36;
        return `<div class="botc ${u > 3 ? "b8" : ""}">${s.bottom.map((t, s) => (r ? wt(t, { sm: 1, w: h, tag: a >= 0 && T(t) === a ? "癞" : "", st: Mt("lord", "flipIn", 300, s * (u > 3 ? 40 : 80)) }) : `<i class="pkb" style="${u > 3 ? "width:28px;height:39px;" : ""}${Mt("deal", "bpop", 200, 700 + 60 * s, St)}"></i>`)).join("")}</div>\n    ${a >= 0 ? `<div class="lzb" style="${u > 3 ? "left:322px;top:107px" : "left:263px;top:109px"};${Mt("lord", "bpop", 260, 420, St)}">癞子<b>${X[a]}</b></div>` : ""}\n    <div class="info"><span>底分<b>${t.rules.base}</b></span>${r ? `<span>叫分<b>${s.best}</b></span>` : ""}<span>倍数<b class="g" style="${Mt("mul", "pulse", 320)}">×${s.mul}</b></span></div>\n    ${r ? `<div class="counter ${2 === s.hands.length ? "c2" : ""}">${2 === s.hands.length ? `<div class="unk"><span>未知牌<i class="q" tabindex="0">?</i><em class="unkp"><b>含未发出的 17 张牌</b>已扣除自己的手牌、已出牌和公开底牌</em></span><b>${d.reduce((a, b) => a + b, 0)} 张</b></div>` : ""}${["大", "小", "2", "A", "K", "Q", "J", "10", "9", "8", "7", "6", "5", "4", "3"].map((t, s) => `<div class="${14 - s === a ? "lz" : ""}"><span>${14 - s === a ? "癞" : t}</span><b class="${d[s] ? "" : "z"}">${d[s]}</b></div>`).join("")}</div>` : ""}\n    ${i
          .slice(1)
          .map((e, n) =>
            ((e, n) => {
              const a = s.hands[e].length,
                o = [];
              s.dbl[e] > 1 && o.push(["加倍", "dk"]);
              const i =
                  r || null === s.bids[e]
                    ? ""
                    : s.bids[e]
                      ? s.bids[e] + " 分"
                      : "不叫",
                d = rs(t, e, n, {
                  xy: "top" === n ? [163, p - 8] : ["left" === n ? 12 : 314, p],
                  on: s.turn === e && "over" !== s.ph,
                  tag: r ? (e === s.lord ? "地主" : "农民") : "",
                  tagc: e === s.lord ? "lord" : "",
                  cnt: a,
                  warns: o,
                });
              return l || 2 === s.hands.length
                ? d +
                    ((t, s, e) => {
                      if (!t) return "";
                      const n = p + 109;
                      if ("string" == typeof t)
                        return `<div class="pz" style="${"left" === s ? "left:16px" : "right" === s ? "right:16px" : "left:0;right:0;justify-content:center"};top:${n + 9}px"><span class="pass ${"不出" !== t && "不叫" !== t ? "g" : ""}" style="${Mt(("不出" === t ? "p" : "b") + e, "bpop", 160, 0, St)}">${t}</span></div>`;
                      const a = t.length,
                        l = a > 5 ? 2 : 1,
                        o = Math.ceil(a / l),
                        r = Math.min(19.5, 78 / Math.max(1, o - 1)),
                        i =
                          "left" === s
                            ? "fromL"
                            : "right" === s
                              ? "fromR"
                              : "fromT";
                      let d = 0;
                      return [...Array(l).keys()]
                        .map((a) => {
                          const l = t.slice(a * o, a * o + o),
                            c = (l.length - 1) * r + 36,
                            p =
                              "left" === s
                                ? 16
                                : "right" === s
                                  ? 374 - c
                                  : 195 - c / 2;
                          return l
                            .map((t, s) =>
                              wt(t, {
                                sm: 1,
                                tag: void 0 !== f[t] ? X[f[t]] : "",
                                st: `position:absolute;left:${p + s * r}px;top:${n + 25 * a}px;z-index:1;${Mt("p" + e, i, 180, 14 * d++)}`,
                              }),
                            )
                            .join("");
                        })
                        .join("");
                    })(i || ("pass" === s.plays[e] ? "不出" : s.plays[e]), n, e)
                : d +
                    (i
                      ? `<div class="pz ${n}" style="${"left" === n ? "left:112px" : "right:110px"};top:262px"><span class="pass ${s.bids[e] ? "g" : ""}" style="${Mt("b" + e, "bpop", 160, 0, St)}">${i}</span></div>`
                      : "") +
                    ("left" === n
                      ? is(
                          s.plays[e],
                          "left",
                          108,
                          p + 16,
                          e,
                          s.last && s.lastSeat === e ? 2 : 1,
                        )
                      : is(
                          s.plays[e],
                          "right",
                          282,
                          p + 16,
                          e,
                          s.last && s.lastSeat === e ? 2 : 1,
                        ));
            })(n + 1, e),
          )
          .join(
            "",
          )}${0 === s.turn && !t.auto && "play" === s.ph ? "" : is(s.plays[0], "center", 0, 454, 0, 1)}\n    ${
          s.choose && o
            ? `<div class="choose"><span>选择打法</span>${s.choose
                .map((t, s) => {
                  const e = ((t) => {
                    const s = (t.as || []).filter((t) => t !== a),
                      e = [...new Set(s)].map((t) => X[t]).join("、");
                    return [
                      e ? "癞子当 " + e : "癞子不变",
                      `${"st" === t.t || "ps" === t.t ? `${X[t.r - ("st" === t.t ? t.n : t.n / 2) + 1]} 到 ${X[t.r]}` : "p" === t.t[0] && "l" === t.t[1] ? `${X[t.r - t.m + 1]} 到 ${X[t.r]}` : X[t.r] || ""} ${it(t)}`.trim(),
                    ];
                  })(t);
                  return `<button class="${s === (window.__chI || 0) ? "on" : ""}" data-a="way" data-i="${s}"><b>${e[0]}</b><i>${e[1]}</i></button>`;
                })
                .join("")}</div>`
            : ""
        }${c}${__swh(s)}\n    ${cs(t, 616, r ? `<em class="role ${0 === s.lord ? "lord" : ""}">${0 === s.lord ? "地主" : "农民"}</em>` : "")}${ds(s.hands[0], s.sel, "sel", 0 === s.lord, 0 === s.lord ? s.bottom : null)}`;
      },
      dle(t) {
        const s = t.g,
          e = s.hands.length,
          n = 0 === s.turn && !t.auto && "play" === s.ph,
          a = t.rules.lastMax && 1 === s.hands[1 % e].length && n,
          l =
            a &&
            s.last &&
            1 === s.last.n &&
            O(s.hands[0], s.last, t.rules.flush).length > 0,
          o =
            4 === e
              ? {
                  1: ["right", [314, 300], "right", 282, 316],
                  2: ["top", [163, 139], "center", 0, 250],
                  3: ["left", [12, 300], "left", 108, 316],
                }
              : 3 === e
                ? {
                    1: ["right", [314, 254], "right", 282, 270],
                    2: ["left", [12, 254], "left", 108, 270],
                  }
                : { 1: ["top", [163, 139], "center", 0, 250] };
        return `<div class="info" style="top:97px"><span>底分<b>${t.rules.base}</b></span><span>${"ladder" === t.rules.scoring ? "阶梯计分" : "按张计分"}</span>${t.rules.lastMax ? "<span>报单顶大</span>" : ""}</div>\n    ${Object.keys(
          o,
        )
          .map((e) => {
            const n = +e,
              a = o[e],
              l = s.hands[n].length;
            return (
              rs(t, n, a[0], {
                xy: a[1],
                on: s.turn === n && "over" !== s.ph,
                cnt: l,
                warns: [],
              }) +
              is(s.plays[n], a[2], a[3], a[4], n, "center" === a[2] ? 3 : 0)
            );
          })
          .join(
            "",
          )}\n    ${0 === s.turn && !t.auto && "play" === s.ph ? "" : is(s.plays[0], "center", 0, 468, 0, 3)}${s.first && n ? `<div class="tipbar fp" style="top:492px">你先出，首手须带${K(s.must)}</div>` : a ? `<div class="tipbar red" style="top:492px">${__n6(t.seats[1 % e].name)}只剩 1 张，${s.last ? "跟单须出" + K(Math.max(...s.hands[0])) : "出单张须出" + K(Math.max(...s.hands[0])) + "，也可出对子等组合"}</div>` : n && s.last && 5 === s.sel.length ? __dlx(U(s.sel, t.rules.flush), s.last, C, J) : ""}\n    ${
          n
            ? Zt() +
              ps(
                [
                  ["不出", s.last && !l ? "blue" : "gray", "pass"],
                  ["提示", "green", "hint"],
                  [
                    5 === s.sel.length && !k.dle.legal(t, 0, s.sel)
                      ? ((c) =>
                          c && 5 === c.n && C[c.cat]
                            ? "出" + C[c.cat]
                            : "出牌")(U(s.sel, t.rules.flush))
                      : "出牌",
                    "or",
                    "play",
                  ],
                ],
                544,
              )
            : ""
        }\n    ${cs(t, 616)}${ds(window.__lipai ? __bys(s.hands[0]) : s.hands[0], s.sel, "sel")}`;
      },
      sss(t) {
        const s = t.g,
          e = s.hands.length;
        if ("arrange" !== s.ph) {
          const e = s.score,
            n = [
              [16, 146],
              [199, 146],
              [16, 420],
              [199, 420],
            ];
          if (
            "show" === s.ph &&
            s.__t29 &&
            Date.now() - s.__t29 < __s29T &&
            !(e.sp && e.sp.some((x) => x))
          )
            return __s29a(t, s, e, l, Mt, St, kt, wt, G);
          return 2 === s.arrs.length && e.sp && e.sp[0] && e.sp[1]
            ? __sp2(t, s, e, l, Mt, St, kt, wt)
            : `<h1 class="cmp-t">比牌${t.spec ? "" : `<b class="cmy" style="${Mt("show", "bpop", 300, 3e3, St)}">我  ${e.delta[0] ? l(e.delta[0]) : "本局持平"}</b>`}</h1>${s.arrs.map((a, o) => `<div class="cpanel ${e.delta[o] > 0 ? "w" : ""}${0 === o && !t.spec ? " me" : ""}" ${o ? `data-a="pair" data-i="${o}"` : ""} style="left:${n[o][0]}px;top:${n[o][1]}px;${"show" === s.ph && s.__t29 && !(e.sp && e.sp.some((x) => x)) ? Mt("show", "fadeIn", 350, __s29T) : ""}">${kt((("show" === s.ph ? 0 : t.res && t.res.who) || t.seats)[o].ava, 28)}<h5><s>${(("show" === s.ph ? 0 : t.res && t.res.who) || t.seats)[o].name}</s>${0 !== o || t.spec ? "" : "（我）"}</h5><span class="tot ${e.delta[o] < 0 ? "lose" : ""}" style="${Mt("show", "bpop", 300, 3e3, St)}">${0 === o && !e.delta[o] ? "本局持平" : l(e.delta[o])}</span>${e.shots[o].length ? `<em class="shot" style="${Mt("show", "bpop", 300, 3e3, St)}">打枪 ${e.shots[o].length} 人</em>` : ""}${e.sp && e.sp[o] ? `<div class="spx" style="${Mt("show", "bpop", 320, 300, St)}"><em>特殊牌型</em><b>${e.sp[o].name}</b><span>${e.sp[o].pts} 分 × 底分 ${t.rules.base}</span></div><div class="cl sp13" style="top:176px">${s.hands[o].map((t, s) => wt(t, { sm: 1, st: `left:${9.6 * s}px;${Mt("show", "flipIn", 400, 60 * s)}` })).join("")}</div>` : ["head", "mid", "tail"].map((t, s) => `<div class="cl" style="top:${56 + 66 * s}px">${a[t].map((t, e) => wt(t, { sm: 1, st: `left:${20 * e}px;${Mt("show", "flipIn", 400, 1e3 * s + 40 * e)}` })).join("")}<span style="${Mt("show", "fadeIn", 300, 1e3 * s + 420)}">${G[e.ev[o][s][0]]}</span><b class="${e.lane[o][s] > 0 ? "win" : "lose"}" style="${Mt("show", "fadeIn", 300, 1e3 * s + 420)}">${l(e.lane[o][s])}</b></div>`).join("")}${hs(e.shots.filter((t) => t.includes(o)).length, o)}</div>`).join("")}\n      ${t.spec ? "" : __sbar(t.seats, e, t.rules.base, l, Mt("show", "fadeIn", 300, 3300))}`;
        }
        if (!t.spec)
          return __ssa(t, s, {
            gt: kt,
            mt: wt,
            ct: Zt,
            q: G,
            Z: q,
            K: N,
            R: R,
            Qt: Mt,
            Dt: Vt,
            Ut: Rt,
          });
        const n = s.arr,
          a = n.head.concat(n.mid, n.tail),
          o = s.hands[0].filter((t) => !a.includes(t)),
          r = (function (t) {
            return 3 !== t.head.length ||
              5 !== t.mid.length ||
              5 !== t.tail.length
              ? null
              : R(q(t.tail), q(t.mid)) < 0
                ? ["tail", "mid"]
                : R(q(t.mid), N(t.head)) < 0
                  ? ["mid", "head"]
                  : null;
          })(n),
          i = 13 === a.length && !r,
          d = s.done[0],
          c = (t, s, e, a) => {
            const l =
              n[t].length === e ? G[(3 === e ? N(n[t]) : q(n[t]))[0]] : "待摆";
            return `<div class="lane ${r && r.includes(t) ? "bad" : ""}" data-a="lane" data-k="${t}" style="top:${a}px"><span>${s}</span><b class="${"待摆" === l ? "w" : ""}">${l}</b>${[...Array(e).keys()].map((s) => (void 0 !== n[t][s] ? wt(n[t][s], { w: 52, a: d ? "" : "unplace", st: `position:absolute;left:${76 + 56 * s}px;top:8px` }) : `<i class="slot" style="left:${76 + 56 * s}px"></i>`)).join("")}</div>`;
          },
          p = { head: "头道", mid: "中道", tail: "尾道" },
          f = (t) => G[("head" === t ? N(n[t]) : q(n[t]))[0]],
          u = Math.max(0, o.length - 7);
        return t.spec
          ? `<div class="others" style="top:150px">${t.seats
              .slice(0, 3)
              .map(
                (t, e) =>
                  `<div>${kt(t.ava, 32)}<b>${t.name}</b><span class="${s.done[e] ? "d" : "ing"}">${s.done[e] ? "已摆好" : "摆牌中"}</span></div>`,
              )
              .join("")}</div>${
              e > 3
                ? `<div class="others" style="top:208px">${t.seats
                    .slice(3)
                    .map(
                      (t, e) =>
                        `<div>${kt(t.ava, 32)}<b>${t.name}</b><span class="${s.done[e + 3] ? "d" : "ing"}">${s.done[e + 3] ? "已摆好" : "摆牌中"}</span></div>`,
                    )
                    .join("")}</div>`
                : ""
            }<h2 class="voidt" style="top:330px">等待所有人摆牌</h2><p class="swn">全员摆牌完成后比牌</p>`
          : `<div class="others">${t.seats
              .slice(1)
              .map(
                (t, e) =>
                  `<div>${kt(t.ava, 32)}<b>${t.name}</b><span class="${s.done[e + 1] ? "d" : "ing"}">${s.done[e + 1] ? "已摆好" : "摆牌中"}</span></div>`,
              )
              .join(
                "",
              )}</div>\n    <h2 class="arr-t">摆牌</h2><span class="arr-s">尾道 ≥ 中道 ≥ 头道</span>${d ? "" : Zt("left:330px;top:156px")}\n    ${c("head", "头道", 3, 216)}${c("mid", "中道", 5, 312)}${c("tail", "尾道", 5, 408)}\n    ${d ? "" : `<div class="recs"><span>推荐 头·中·尾</span>${s.recs ? s.recs.map((t, e) => `<button class="${s.recPick === e ? "on" : ""}" data-a="rec" data-i="${e}">${G[N(t.head)[0]]} ${G[q(t.mid)[0]]} ${G[q(t.tail)[0]]}</button>`).join("") : "<span>计算中…</span>"}</div>`}\n    ${r ? `<div class="tipbar" style="top:604px;height:38px;line-height:38px;border-radius:19px;font-size:14px;font-weight:500;padding:0 20px;background:rgba(0,0,0,.55)">${__fdiff(p, r, s.arr, q, N) || p[r[0]] + f(r[0]) + "小于" + p[r[1]] + f(r[1])}，请调整</div>` : !d && o.length ? `<p class="pool-t">待摆 ${o.length} 张 · 点选或拖到牌槽</p>` : ""}\n    <div class="pool">${o.map((t, e) => wt(t, { w: 52, a: "pick", sel: s.pick === t, st: `left:${16 + 50 * (e < u ? e : e - u)}px;top:${e < u ? 0 : 44}px;${Mt("deal", "dealIn", 260, 40 * e)}` })).join("")}</div>\n    ${!d && s.sp && s.sp[0] ? `<button class="tbtn gold" data-a="sssSp" style="left:52px;top:704px;width:286px;height:40px;line-height:40px;font-size:15px">按${s.sp[0].name}提交<small class="spn2">基值 ${s.sp[0].pts}，按对手分别结算</small></button>` : ""}${
              d
                ? `<button class="tbtn wait" style="left:52px;top:752px;width:286px">已提交，等待${
                    t.seats
                      .filter((t, e) => !s.done[e])
                      .map((t) => t.name)
                      .join("、") || "比牌"
                  }</button>`
                : `<button class="tbtn ${a.length ? "blue" : "gray"}" data-a="reset" style="left:52px;top:752px;width:132px">重摆</button><button class="tbtn ${i ? "or" : "gray"}" data-a="sssOk" style="left:196px;top:752px;width:156px">确认</button>`
            }`;
      },
      mj(t) {
        const s = t.g,
          e = s.hands.length,
          n = 0 === s.turn && !t.auto && "play" === s.ph,
          a =
            4 === e
              ? {
                  1: ["right", [316, 300]],
                  2: ["top", [163, 88]],
                  3: ["left", [10, 300]],
                }
              : 3 === e
                ? { 1: ["right", [316, 300]], 2: ["left", [10, 300]] }
                : { 1: ["top", [163, 88]] },
          o = (e) => {
            const n = a[e],
              l = [];
            ("void" === s.ph &&
              l.push([s.void[e] >= 0 ? "已定缺" : "选择中", "bk"]),
              "swap" === s.ph &&
                l.push([s.swap.pick[e] ? "已选定" : "选择中", "bk"]),
              s.won[e] && l.push(["已胡", "gd"]),
              s.sc &&
                s.void[e] >= 0 &&
                "void" !== s.ph &&
                l.push(["缺" + pt[s.void[e]], "bk"]),
              e === s.dealer && "void" !== s.ph && l.push(["庄", "dk"]));
            const o = s.melds[e].length
              ? `<div class="abs" style="${__mlp(n, l)}">${s.melds[e]
                  .map((t, n) =>
                    ((t, s) => {
                      const e = "a" === s && !0,
                        n = (n) =>
                          xt(t, {
                            r: 1,
                            w: 14,
                            back: e || ("a" === s && n < 3),
                          });
                      return `<span class="meld">${n(0)}${n(1)}${n(2)}${s && "p" !== s ? xt(t, { r: 1, w: 14, back: e, cls: "m4" }) : ""}</span>`;
                    })(t, ((s.mk && s.mk[e]) || [])[n]),
                  )
                  .join("")}</div>`
              : "";
            return (
              rs(t, e, n[0], {
                xy: n[1],
                on: s.turn === e && "play" === s.ph,
                below: "top" !== n[0],
                warns: l,
              }) +
              o +
              __mjo(s, e, n, l) +
              (s.fx && s.fx.seat === e && "horse" !== s.ph
                ? `<div class="fx" style="left:${n[1][0] - 68}px;right:auto;width:200px;top:${n[1][1] + 14}px;${Mt("fx", "pop", 380, 0, St)}">${s.fx.t}</div>`
                : "")
            );
          },
          r = (t) => {
            const e = 0 === t ? ["me"] : a[t],
              n = s.river[t],
              l =
                s.last && s.last.seat === t && "play" === s.ph
                  ? n.length - 1
                  : -1,
              o = n.slice(-21),
              r = n.length - o.length;
            return `<div class="river">${o
              .map((t, s) => {
                let n, a;
                return (
                  "me" === e[0]
                    ? ((n = 112 + (s % 7) * 24),
                      (a = 499 + 26 * Math.floor(s / 7)))
                    : "top" === e[0]
                      ? ((n = 256 - (s % 7) * 24),
                        (a = 271 - 26 * Math.floor(s / 7)))
                      : "left" === e[0]
                        ? ((n = 82 + (s % 3) * 24),
                          (a = 307 + 26 * Math.floor(s / 3)))
                        : ((n = 237 + (s % 3) * 24),
                          (a = 307 + 26 * Math.floor(s / 3))),
                  xt(t, {
                    r: 1,
                    cls: s + r === l ? "lastd" : "",
                    st: `left:${n}px;top:${a}px;${s + r === l ? __lg(Mt("disc", "tileIn", 520), Mt("disc", "lastGlow", 1600)) : ""}`,
                  })
                );
              })
              .join("")}</div>`;
          },
          i = ["东", "南", "西", "北"],
          d = {
            0: [30.5, 59, "b"],
            1: [60, 29.5, "r"],
            2: [30.5, 0, "t"],
            3: [1, 29.5, "l"],
          },
          c = 4 === e ? [0, 1, 2, 3] : 3 === e ? [0, 1, 3] : [0, 2],
          p = `<i class="mjf"></i><div class="compass">${s.hands
            .map((t, n) => {
              const a = d[c[n]],
                l = s.turn === n && "play" === s.ph;
              return `<span class="${l ? "on" : ""}" style="left:${a[0]}px;top:${a[1]}px">${((t) => i[(t - s.dealer + e) % e])(n)}</span>${l ? `<i class="w${a[2]}" style="${"b" === a[2] ? "left:24px;top:68px;width:24px;height:3px" : "t" === a[2] ? "left:24px;top:1px;width:24px;height:3px" : "l" === a[2] ? "left:1px;top:24px;width:3px;height:24px" : "left:68px;top:24px;width:3px;height:24px"}"></i>` : ""}`;
            })
            .join(
              "",
            )}<b id="cd" ${n || (s.ask && s.ask.pending) ? "" : "data-keep"}>${(n || (s.ask && s.ask.pending), "")}</b></div><div class="wallc">剩 ${s.wall.length} 张</div>${s.horses.length ? '<div class="wallh">马 ' + s.horses.length + " 张</div>" : ""}`;
        if ("swap" === s.ph || "swapped" === s.ph) {
          const e = s.swap,
            n = e.pick[0],
            l = e.sel.length;
          return `${Object.keys(a)
            .map((t) => o(+t))
            .join(
              "",
            )}<h2 class="voidt" style="top:330px">${"swapped" === s.ph ? "换三张 · " + e.dir : n ? "已选定，等待其他玩家" : "选择 3 张同门牌"}</h2><p class="swn ${"swap" === s.ph && !a ? "pill" : ""}">${"swapped" === s.ph ? "换入的牌已加入手牌" : n ? "全员选定后统一交换" : `已选  ${l} / 3${l ? "  ·  " + pt[ut(s.hands[0][e.sel[0]])] + "子" : ""}`}</p>${"swap" !== s.ph || n ? "" : Zt("left:175px;top:400px") + `<button class="tbtn ${3 === l ? "or" : "gray"}" data-a="swOk" style="left:115px;top:568px;width:160px">确定</button>`}${cs(t, 652)}${us(t)}`;
        }
        if ("void" === s.ph) {
          const e = k.mj.leastSuit(s.hands[0]);
          return `${Object.keys(a)
            .map((t) => o(+t))
            .join(
              "",
            )}<h2 class="voidt">请选择缺门</h2>${pt.map((t, S) => `<button class="vcard ${S === e ? "vrec" : ""}" data-a="void" data-v="${S}" style="left:${73 + 88 * S}px"><b class="v${S}">${t}</b><span>${s.hands[0].filter((x) => ut(x) === S).length} 张</span>${S === e ? "<em>推荐</em>" : ""}</button>`).join("")}${Zt("left:171px;top:570px")}${cs(t, 652)}${us(t)}`;
        }
        let f = "";
        if ("horse" === s.ph && s.hit) {
          const n = s.horses.length,
            a = n > 6 ? 2 : 1,
            o = Math.ceil(n / a),
            r = 195 - (52 * o - 13) / 2,
            i = s.delta[0],
            d = n ? 78 * (a - 1) : -70;
          f = `<div class="mask" style="z-index:5;background:rgba(0,0,0,.45)"></div><div class="hfx">自摸</div>${
            n
              ? `<p class="hsub">${"allin" === t.rules.horse ? "一马全中 · 翻 " + n + " 张" : "庄家买马 · " + __n6(t.seats[s.dealer].name) + "买 " + n + " 马"}</p>${s.horses
                  .map(
                    (n, a) =>
                      `<div class="hz ${s.hit.marks[a] ? "hit" : "miss"}" style="left:${r + (a % o) * 52}px;top:${343 + 78 * Math.floor(a / o)}px;${Mt("horse", "flipIn", 300, 200 * a)}">${xt(n)}<em>${
                        "allin" === t.rules.horse
                          ? '<span class="al">' +
                            ft(n) +
                            " = " +
                            (n < 27 ? (n % 9) + 1 : 10) +
                            " 马</span>"
                          : ((n) => {
                              const a =
                                n < 27
                                  ? (n % 9) % 4
                                  : [0, 1, 2, 3, 1, 2, 3][n - 27];
                              return (
                                s.dealer,
                                a < e
                                  ? t.seats[(s.dealer + a) % e].name
                                  : "空位"
                              );
                            })(n)
                      }</em></div>`,
                  )
                  .join(
                    "",
                  )}<p class="hsum" style="top:${434 + 78 * (a - 1)}px;${Mt("horse", "fadeIn", 300, 200 * n + 150)}">${__hz(t, s)}</p>`
              : `<p class="hsub">${__n6(t.seats[s.hit.w].name)} 自摸，每家付 ${s.hit.amt} 分</p>`
          }<b class="hnum ${i < 0 ? "lose" : ""}" style="top:${468 + d - (n ? 0 : 60)}px;${Mt("horse", "bpop", 320, 200 * n + 300, St)}">${l(i)}</b>${n && i > 0 && s.hit.amt && i % s.hit.amt === 0 ? '<p class="hsum hs2" style="top:' + (526 + d) + "px;" + Mt("horse", "fadeIn", 300, 200 * n + 420) + '">' + i / s.hit.amt + " 家 × " + s.hit.amt + " 分</p>" : ""}`;
        }
        const u = (s.ask && s.ask.gang) || [],
          h =
            s.ask && (s.ask.hu || s.ask.pong || u.length) && !t.auto
              ? ps(
                  [
                    ...(s.ask.pending ? [["过", "blue", "mjPass"]] : []),
                    ...(s.ask.pong ? [["碰", "green", "mjPong"]] : []),
                    ...u
                      .slice(0, s.ask.hu || s.ask.pong ? 1 : 2)
                      .map((t, s) => [
                        u.length > 1 ? "杠" + ft(t.k) : "杠",
                        "green",
                        "mjGang",
                        s,
                      ]),
                    ...(s.ask.hu ? [["胡", "or", "mjHu"]] : []),
                  ].concat(Array(0)),
                  s.river[0].length > 14 ? 590 : 556,
                ).replace(
                  /style="/g,
                  ((A = 0),
                  () => 'style="' + Mt("ask", "btnUp", 220, 40 * A++, St)),
                )
              : "";
        var A;
        let v = "";
        if (n && null !== s.sel && !s.ask) {
          const e = s.hands[0].slice(),
            n = s.selK;
          e.splice(e.lastIndexOf(n), 1);
          const a = [];
          for (let n = 0; n < (s.sc ? 27 : 34); n++)
            mt(e.concat([n]), s.melds[0], k.mj.opt(t, 0)) && a.push(n);
          v = __mjbar(t, s, e, n, a, {
            ut: mt,
            opt: k.mj.opt(t, 0),
            bt: xt,
            nm: ft,
            fan: s.sc ? (q) => k.mj.fanOf(t, q, !1, null)[1] : null,
          });
        } else
          n &&
            0 === s.need &&
            null === s.drawn &&
            !s.ask &&
            (v = '<div class="tingp need">已碰牌，<em>请打出一张牌</em></div>');
        return `${Object.keys(a)
          .map((t) => o(+t) + r(+t))
          .join(
            "",
          )}${r(0)}${"horse" === s.ph ? "" : p}${s.fx && 0 === s.fx.seat && "horse" !== s.ph ? `<div class="fx" style="top:540px;${Mt("fx", "pop", 380, 0, St)}">${s.fx.t}</div>` : ""}${f}${h}${v || __mjtp(t, mt, k.mj.opt(t, 0), xt, s.sc ? (q) => k.mj.fanOf(t, q, !1, null)[1] : null)}${"over" === s.ph && s.flow ? `<div class="mask" style="z-index:5;background:rgba(0,0,0,.35)"></div><div class="flowb" style="${Mt("flow", "fadeIn", 260)}"><b>流局</b><span>${s.sc ? (s.order.length ? "牌墙已摸完，未胡玩家查花猪、查大叫" : "牌墙已摸完，查花猪、查大叫") : s.delta.some((t) => t) ? "无人胡牌，杠分照常结算" : "牌墙已摸完，无人胡牌"}</span></div>` : ""}${s.won[0] && "play" === s.ph ? '<div class="tipbar hub" style="top:597px"><b>已胡</b>其他玩家还在继续打牌</div>' : ""}\n    ${cs(t, 652, (s.sc && s.void[0] >= 0 ? `<span class="vd">缺${pt[s.void[0]]}</span>` : "") + (0 === s.dealer ? '<span class="vd">庄</span>' : ""))}${us(t)}`;
      },
    };
  function us(t) {
    const TG = __mjtg(t, mt, k.mj.opt(t, 0)),
      s = t.g,
      e = s.hands[0].slice(),
      n = 0 === s.turn && null !== s.drawn && "play" === s.ph && !s.won[0],
      a = void 0 === s.wild ? -1 : s.wild;
    let l = null;
    (n && ((l = s.drawn), e.splice(e.lastIndexOf(l), 1)),
      e.sort((t, s) => (t === a ? -1 : t) - (s === a ? -1 : s)));
    const o = "swap" !== s.ph || s.swap.pick[0] ? null : s.swap,
      r = [0, 1, 2].map((t) => e.filter((s) => ut(s) === t).length),
      i = o && o.sel.length ? ut(e[o.sel[0]]) : -1,
      d = "swapped" === s.ph && s.swap.got[0] ? s.swap.got[0].slice() : [],
      c =
        "play" === s.ph &&
        s.sc &&
        s.void[0] >= 0 &&
        s.hands[0].some((t) => ut(t) === s.void[0]),
      p = __mjk(e, s.melds[0].length),
      f = s.won[0] ? "" : o ? "swSel" : "play" === s.ph ? "mjSel" : "",
      u = (t, e, n, l, p = "") => {
        const u = d.indexOf(t),
          h = u >= 0;
        h && d.splice(u, 1);
        const A = o ? r[ut(t)] < 3 : c && ut(t) !== s.void[0];
        return xt(t, {
          a: f,
          i: e,
          tag: t === a ? "癞" : "",
          cls:
            ((o ? o.sel.includes(e) : s.sel === e)
              ? o
                ? "sel ssel "
                : "sel "
              : "") +
            (A ? "dim " : "") +
            (h ? "got" : "") +
            __mjtc(TG, t),
          st: `left:${n}px;top:${l}px;${p}`,
        });
      },
      h = s.mk ? s.mk[0] : [];
    return `<div class="mjhand ${t.auto ? "dimh" : 0 === s.turn && 0 === s.need && "play" === s.ph && null === s.drawn && !s.ask ? "need" : ""}">${e
      .slice(0, p)
      .map((t, s) =>
        u(
          t,
          s,
          8 + 40 * s,
          6,
          Mt("deal", "dealIn", 220, 80 * Math.floor(s / 4)),
        ),
      )
      .join("")}${s.melds[0]
      .map((t, s) => {
        const e = h[s] || "p",
          n = 305 - 82 * s;
        return (
          [0, 1, 2]
            .map((s) =>
              xt(t, {
                w: 26,
                back: "a" === e,
                st: `left:${n + 25 * s}px;top:6px`,
              }),
            )
            .join("") +
          ("p" !== e
            ? xt(t, { w: 26, st: `left:${n + 25}px;top:-3px;z-index:2` })
            : "")
        );
      })
      .join("")}${e
      .slice(p)
      .map((t, s) =>
        u(
          t,
          p + s,
          8 + 40 * s,
          62,
          Mt("deal", "dealIn", 220, 80 * Math.floor((p + s) / 4)),
        ),
      )
      .join(
        "",
      )}${null !== l ? u(l, 99, 343, 62, Mt("draw", "drawIn", 180)) : ""}</div>`;
  }
  const hs = (t, s) =>
      t
        ? [...Array(Math.min(9, 3 * t)).keys()]
            .map(
              (t) =>
                `<i class="bh" style="left:${18 + ((53 * t + 31 * s) % 120)}px;top:${64 + ((71 * t + 17 * s) % 170)}px;${Mt("show", "bpop", 140, 3e3 + 140 * t, St)}"></i>`,
            )
            .join("")
        : "",
    As = (t, s, e, n = "") =>
      `<div class="mask ${A.fresh ? "in" : ""}" data-a="closeO"></div><div class="sheet ${n} ${A.fresh ? "in" : ""}" style="height:${e}px"><h3 class="sht">${t}</h3><button class="shx" data-a="closeO">${Pt("close", 24)}</button>${s}<div class="hbar dk" style="top:${e - 13}px"></div></div>`,
    vs = (t, s, e, n = "warn") =>
      `<div class="mask d6 ${A.fresh ? "in" : ""}"></div><div class="dialog ${A.fresh ? "in" : ""}">${n ? `<i class="dic ${n}">${"ok" === n ? "✓" : "info" === n ? "i" : "!"}</i>` : ""}<h3>${t}</h3><p>${s}</p><div class="dbtns">${e}</div></div>`,
    ms = [
      [10, 1e3],
      [30, 3100],
      [50, 5500],
      [100, 11e3],
    ],
    bs = [
      "打那么重啊？",
      "算你厉害",
      "别偷鸡了",
      "这么嚣张的吗？",
      "演技不错呀",
      "稳一点",
      "抓紧时间",
      "家里有矿？",
      "漂亮",
      "有点东西",
      "有点慌",
      "我看你表演",
      "来点刺激的",
      "看不懂",
      "送你了",
    ],
    gs = [
      "干得漂亮",
      "等到花都谢了",
      "这谁顶得住",
      "枪法真好",
      "被老表帅到",
      "爱拼才会赢",
      "大哥来了",
      "我要验牌",
      "牛B有操作",
      "杀成这样",
      "玩颗辣椒",
      "给我擦皮鞋",
      "不可能打工",
      "小儿科",
      "我很大你忍一下",
      "小瘪三",
      "让我看看",
      "得得得得得得",
      "奥利给",
      "太难了",
      "阿西巴",
      "开炮！",
      "幺幺零，有人偷鸡",
      "一刀穷一刀富",
      "上刺刀准备进攻",
      "你不要过来呀",
      "干他一炮",
      "不演了",
      "你干嘛哎哟",
      "赌你枪里没子弹",
      "还有谁",
      "老板没虾啊",
      "害怕了是不是",
      "谁不接谁是…",
      "谢谢老板",
      "送你了兄弟",
      "牌好腰杆硬",
      "来了啊兄弟们",
      "你想偷我的鸡",
      "投降输一半",
      "牌没有问题",
      "Good idea",
    ],
    ys =
      '<svg class="mi" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3l4.5-3.8v12.6L7 14.5H4z"/><path d="M15 9a4.2 4.2 0 0 1 0 6M17.6 6.4a8 8 0 0 1 0 11.2"/></svg>',
    ws =
      '<svg class="mi" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="4" width="7" height="16" rx="2"/><path d="M5 9v6M2.5 10.5v3M19 9v6M21.5 10.5v3"/></svg>',
    xs =
      '<svg class="mi" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M9 9l6 6M15 9l-6 6"/></svg>',
    ks = {
      cmp() {
        const t = u.room;
        return `<div class="page tb cmpv"><button class="mbtn" data-a="backRound">${Pt("back", 20)}</button><span class="rnd">第 ${t.round}/${t.rules.rounds} 局 · 只读</span>${jt(1)}${fs.sss(t)}<p class="tip abs" style="left:0;right:0;top:774px;color:#CFE6D8">点击对手面板查看逐道明细</p>${ts()}</div>`;
      },
      pair() {
        const t = u.room,
          s = t.g.score,
          e = A.i,
          n = s.pairs.find((t) => 0 === t.i && t.j === e),
          a = n.p.reduce((t, s) => t + s, 0),
          r = a * (n.m || 1) * t.rules.base,
          i = n.mul > 1,
          d = "cmp" === A.from ? "pairBack" : "closeO",
          c = (t, a) =>
            `<div><span>${t}　${G[s.ev[0][a][0]]} 对 ${G[s.ev[e][a][0]]}</span><b class="${o(n.p[a])}">${n.p[a] ? l(n.p[a]) : "平"}</b></div>`;
        if (n.spec) {
          const a = (t) =>
              s.sp[t] ? `${s.sp[t].name} ${s.sp[t].pts} 分` : "普通牌",
            r = n.sp * t.rules.base;
          return `<div class="mask ${A.fresh ? "in" : ""}" data-a="${d}" style="z-index:25"></div><div class="sheet dsheet ${A.fresh ? "in" : ""}" style="z-index:26;height:330px"><h3 class="sht">我对${__n6(t.seats[e].name)}的明细</h3><button class="shx" data-a="${d}">${Pt("close", 24)}</button><div class="dscroll"><div class="dg"><div><span>我</span><b>${a(0)}</b></div><div><span>${t.seats[e].name}</span><b>${a(e)}</b></div></div><div class="dg"><div><span>含特殊牌型的对局不比三道，不计牌型加分与打枪</span></div>${t.rules.base > 1 ? `<div><span>底分</span><b>×${t.rules.base}</b></div>` : ""}<div><span>我的净额</span><b class="${o(r)}">${r ? l(r) : "同值打平"}</b></div></div></div><div class="hbar dk" style="top:317px"></div></div>`;
        }
        return `<div class="mask ${A.fresh ? "in" : ""}" data-a="${d}" style="z-index:25"></div><div class="sheet dsheet ${A.fresh ? "in" : ""}" style="z-index:26;height:404px"><h3 class="sht">我对${__n6(t.seats[e].name)}的明细</h3><button class="shx" data-a="${d}">${Pt("close", 24)}</button><div class="dscroll"><div class="dg">${c("头道", 0)}${c("中道", 1)}${c("尾道", 2)}</div><div class="dg"><div><span>我的三道净分</span><b>${l(a)}</b></div>${i ? `<div><span>${a > 0 ? "我打枪" : "被打枪"}</span><b>×2</b></div>` : ""}${n.sweep ? "<div><span>全垒打</span><b>×2</b></div>" : ""}${t.rules.base > 1 ? `<div><span>底分</span><b>×${t.rules.base}</b></div>` : ""}<div><span>我的净额${i || n.sweep ? `　${Math.abs(a)} × ${n.m}` : ""}</span><b class="${o(r)}">${r ? l(r) : "打平"}</b></div></div></div><div class="hbar dk" style="top:391px"></div></div>`;
      },
      round() {
        const t = u.room,
          s = t.res,
          e = t.round >= t.rules.rounds,
          n = (t.seats[0], s.who || t.seats),
          a = t.seats.filter((t) => t.vac).length,
          r = !(!n[0] || !n[0].me);
        t.resK !== t.round &&
          ((t.resK = t.round),
          (t.resAt = Date.now()),
          t.seats.slice(1).forEach((s, e) =>
            setTimeout(
              () => {
                u.room === t && A && "round" === A.n && Vt();
              },
              950 + 1300 * e,
            ),
          ));
        const i =
          "流局" !== s.title && r
            ? s.win
              ? "w"
              : s.delta[0] < 0
                ? "l"
                : "d"
            : "d";
        return `<div class="mask ${A.fresh ? "in" : ""}"></div><div class="rpanel ${A.fresh ? "in" : ""} ${"l" === i ? "lose" : ""}"><div class="rhead ${i}"><h1>${"流局" === s.title ? "流局" : r ? (s.win ? "胜利" : s.delta[0] < 0 ? "失败" : "平局") : "本局结算"}${"流局" !== s.title && r && s.delta[0] ? '<b class="hsc">' + l(s.delta[0]) + "</b>" : ""}</h1><span class="rp">${"mj" === t.game ? ("流局" === s.title ? (s.sub ? "流局 · " + s.sub : "流局") : t.g && t.g.sc ? "血战到底" : t.g && t.g.order.length ? __n6(n[t.g.order[0]].name) + " 自摸" : s.title) : "sss" === t.game ? "三道比牌" : s.title}  ·  第 ${t.round}/${t.rules.rounds} 局${r && n[0] ? "  ·  累计 " + l(n[0].score) : ""}</span><p>${s.detail
          .filter((t) => "阶梯倍率" !== t[0])
          .slice(0, 3)
          .map((t) =>
            "计分方式" === t[0]
              ? t[1]
              : t[0].replace(/（.*）/, "") + " " + t[1],
          )
          .join(
            "  ·  ",
          )}</p></div>\n    <div class="rth"><span>玩家</span><span>本局 / 累计</span></div><div class="rlist">${t.seats
          .map((e, a) =>
            ((e) => {
              const a = n[e],
                r = s.delta[e],
                i =
                  s.left && s.left[e] && s.left[e].length
                    ? `<div class="left"><span>剩 ${s.left[e].length} 张</span>${__lefts(s.left[e], (t) => wt(t, { sm: 1, w: 20 }))}</div>`
                    : e &&
                        s.left &&
                        s.left[e] &&
                        ("ddz" === t.game || "dle" === t.game)
                      ? '<div class="left"><span>已出完</span></div>'
                      : "";
              return `<div class="rrow ${a.me ? "me" : ""}">${kt(a.ava, a.me ? 44 : 40)}<h5><i class="rnm">${a.name}</i>${((s) => ("ddz" === t.game && t.g ? `<em class="role ${s === t.g.lord ? "lord" : ""}">${s === t.g.lord ? "地主" : "农民"}</em>` : ""))(e)}${a.left || a.gone ? '<em class="gonem">已退出</em>' : ""}</h5><p>${s.rows[e] ? s.rows[e].desc : ""}</p><b class="d ${o(r)}" data-cu="${r}">${l(r)}</b><span class="t ${o(a.score)}">累计 ${l(a.score)}</span>${i}</div>`;
            })(a),
          )
          .join(
            "",
          )}</div>\n    <button class="rent" data-a="detail">${__rsum(n, s, l)}<span>${__rsum.p}${
          n
            .map((t, e) =>
              e && s.rows[e] && "—" !== s.rows[e].calc
                ? __n6(t.name) + " " + s.rows[e].calc
                : "",
            )
            .filter(Boolean)
            .join("，") || s.detail.map((t) => t[0] + " " + t[1]).join("，")
        }</span>${Pt("arrow", 16)}</button>\n    <div class="rchips">${
          ((c = Ae(t)),
          t.seats
            .map((s, e) => {
              if (s.vac)
                return t.spec
                  ? `<button class="vac" data-a="sit" data-i="${e}">＋ 入座</button>`
                  : '<button class="vac" data-a="invite">＋ 邀请补位</button>';
              if (s.me) return "";
              const n = !c.includes(e);
              return `<div class="${n ? "" : "w"}" style="${Mt("in" + e, "bpop", 260, 0, St)}">${kt(s.ava, 20)}${n ? "已准备" : s.joinT ? "已入座" : "未准备"}</div>`;
            })
            .join("") +
            t.seats
              .filter((s) => s.joinT && !s.me && !s.vac)
              .map(
                (s) =>
                  `<span class="jnp">${__n6(s.name)}入座  ·  从 0 分起</span>`,
              )
              .join(""))
        }${a && !e && !t.spec ? `<span class="vacp">缺 ${a} 人  ·  <span id="rcd">${Ot()}</span></span>` : ""}</div>\n    ${t.spec ? `<button class="btn off">${e ? "牌局结束" : a ? `等待补位  ·  <span id="rcd">${Ot()}</span>` : "下一局即将开始"}</button>` : t.endAfter && !e ? '<button class="btn" data-a="ready">查看战绩</button>' : t.meReady ? `<button class="btn off">已准备，等${((d = Ae(t).map((s) => (t.seats[s].vac ? "新玩家入座" : __n6(t.seats[s].name)))), d.length > 2 ? d.slice(0, 2).join("、") + " 等准备" : d.length ? d.join("、") + "准备" : "开局")}</button>` : `<button class="btn" data-a="ready">${e ? "查看全场结算" : a ? "准备" : '准备<span id="rcd">' + Ot() + "</span>"}</button>`}<p class="rnote">${t.spec ? (a && !e ? `围观中 · 确认入座后从下一局参与` : "围观中 · 确认入座后从下一局参与") : t.endAfter && !e ? "已全员同意解散，本场结束" : e ? "已打满 " + t.rules.rounds + " 局" : a ? `补齐并全员准备后开第 ${t.round + 1} 局，超时本场结束` : `${t.meReady ? `<span id="rcd">${Ot()}</span> 内全员准备开第 ${t.round + 1} 局，超时本场结束` : `全员准备后开始第 ${t.round + 1} 局，倒计时结束仍未准备则本场结束`}`}</p></div>${t.spec ? "" : '<div class="dlink abs"><button data-a="askLeave">退出房间</button><i></i><button data-a="askDissolve">申请解散房间</button></div>'}`;
        var d, c;
      },
      detail() {
        const t = u.room,
          s = t.res,
          e = A.fresh;
        A.fresh = !1;
        const n = ks.round();
        A.fresh = e;
        const a = "ddz" === t.game && t.g ? t.g.lord : -1,
          r = t.seats
            .map((t, s) => s)
            .filter((t) => t)
            .concat([0]),
          i = s.who || t.seats;
        return (
          n +
          `<div class="mask ${e ? "in" : ""}" data-a="backRound" style="z-index:22"></div><div class="sheet dsheet ${e ? "in" : ""}" style="z-index:23"><h3 class="sht">计分明细</h3><button class="shx" data-a="backRound">${Pt("close", 24)}</button><div class="dscroll"><div class="dg">${s.detail.map((t) => `<div><span>${t[0]}</span><b class="${String(t[1]).length > 14 ? "s" : ""}">${t[1]}</b></div>`).join("")}</div><div class="dg">${r
            .map((t) =>
              s.rows[t]
                ? `<div class="${0 === t ? "me" : ""}"><span>${i[t].name}${t === a ? "（地主）" : "先出完" === s.rows[t].calc ? "（先出完）" : ""}${
                    (t === a && "地主" === s.rows[t].calc) ||
                    "先出完" === s.rows[t].calc
                      ? "　" +
                        r
                          .filter((x) => x !== t && s.delta[x])
                          .map((x) => Math.abs(s.delta[x]))
                          .join(" + ")
                      : s.rows[t].calc &&
                          "—" !== s.rows[t].calc &&
                          "地主" !== s.rows[t].calc
                        ? "　" + s.rows[t].calc
                        : ""
                  }</span><b class="${o(s.delta[t])}">${l(s.delta[t])}</b></div>`
                : "",
            )
            .join(
              "",
            )}</div>${((q) => (q ? '<p class="dnote">' + q + "</p>" : ""))([...new Set(r.filter((x) => s.rows[x] && /^剩 \d+ 张 × \d+$/.test(s.rows[x].desc)).map((x) => s.rows[x].desc.replace(/^剩 (\d+) 张 × (\d+)$/, "$1 张按 $2 倍")))].join("，") || __pcnote(s))}</div><div class="hbar dk" style="top:439px"></div></div>`
        );
      },
      menu() {
        const t = u.room,
          s = t.started,
          e = 0 === t.host;
        return `<div class="mask ${A.fresh ? "in" : ""}" data-a="closeO" style="background:rgba(0,0,0,.6)"></div><div class="pop" style="${s ? "height:" + ("mj" === t.game ? 478 : 378) + "px" : ""}"><button data-a="rules">${Pt("rule", 24)}本桌规则</button>${s ? '<button data-a="scores"><svg class="mi" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20V10M10 20V4M15 20v-8M20 20V8"/></svg>本场得分</button>' : ""}<button data-a="snd">${ys}音效<span class="sw ${u.sound ? "on" : ""}"><i></i></span></button><button data-a="vib">${ws}震动<span class="sw ${u.vib ? "on" : ""}"><i></i></span></button>${__mvrow(t)}${s ? `<button data-a="home">${Pt("home", 24)}返回大厅</button><hr><button class="red" data-a="askLeave"><svg class="mi" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4M15 8l4 4-4 4M19 12H10"/></svg>退出房间</button><button class="red" data-a="askDissolve">${xs}申请解散房间</button>` : `<hr><button class="red" data-a="askDissolve">${xs}${e ? "解散房间" : "离开房间"}</button>`}</div>`;
      },
      rules() {
        const t = $t("preview" === h.n ? h.room : u.room),
          s = 32 + 50 * Math.ceil(t.length / 2) - 14;
        return As(
          "本桌规则",
          `<div class="card pcard" style="left:16px;top:66px;width:358px;height:${s}px;border-radius:20px"><div class="rules2 s">${t.map((t) => `<div><span>${t[0]}</span><b>${t[1]}</b></div>`).join("")}</div></div>`,
          66 + s + 68,
        );
      },
      scores() {
        const t = u.room,
          s = t.hist.length,
          e = s ? Math.min(44 + 34 * (s + 1) + 12, 420) : 120;
        return As(
          "本场得分",
          `<div class="card schist" style="left:16px;top:66px;width:358px;height:${e}px">${s ? ((n = je(t)), ls(n.seats, n.hist)) : '<p class="tip" style="padding-top:50px">首局尚未结算</p>'}</div>${s ? `<p class="schn" style="top:${66 + e + 10}px">${n.hist.some((r) => r.some((v) => null == v)) ? "— 表示该局未参与，0 表示得分为零" : "合计为本场已结算局的累计分"}</p>` : ""}`,
          66 + e + (s ? 72 : 50),
        );
        var n;
      },
      chat() {
        const t = "v" === A.tab,
          s = t ? 462 : 416,
          L = t ? gs : bs,
          c = [14, 135, 256, 377],
          sd = t && A.sending >= 0 ? A.sending : -1,
          R = Math.ceil(L.length / 3);
        let g = "";
        for (let r = 0; r < R; r++) {
          r < R - 1 &&
            (g += `<i class="rsep" style="top:${116 + 46 * r}px"></i>`);
          g += `<i class="csep" style="left:${c[1]}px;top:${85 + 46 * r}px"></i><i class="csep" style="left:${c[2]}px;top:${85 + 46 * r}px"></i>`;
        }
        const a = L.map(
          (s, a) =>
            `<button class="phr g ${sd === a ? "sending" : ""}" data-a="${t ? "voice" : "say"}" data-i="${a}" style="left:${c[a % 3]}px;top:${71 + 46 * Math.floor(a / 3)}px;width:${c[(a % 3) + 1] - c[a % 3]}px${t && (s.length > 7 || /[a-z]/i.test(s)) ? ";font-size:13px" : ""}">${sd === a ? "发送中…" : s}</button>`,
        ).join("");
        return `<div class="mask ${A.fresh ? "in" : ""}" data-a="closeO" style="background:rgba(0,0,0,.25)"></div><div class="sheet chatp ${A.fresh ? "in" : ""}" style="height:${s}px"><h3 class="sht">${t ? "快捷语音" : "快捷文字"}</h3><button class="shx" data-a="closeO">${Pt("close", 24)}</button><hr>${t ? `<div class="qvs scroll"><div class="qvi" style="height:${46 * R + 75}px">` : ""}<div class="plist" style="height:${46 * R + 8}px"></div>${g}${a}${t ? "</div></div>" : ""}<div class="ctabs" style="top:${s - 97}px"><button class="${t ? "" : "on"}" data-a="ctab" data-v="t" style="left:83px">快捷文字</button><button class="vt ${t ? "on" : ""}" data-a="ctab" data-v="v" style="left:195px;width:156px"><svg class="vic" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="#FF7A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="8.6"/><path d="M5.6 8.6h1.7l2.3-1.9v6.6l-2.3-1.9H5.6z" fill="#FF7A1A" stroke="none"/><path d="M11.6 8.2a2.6 2.6 0 0 1 0 3.6M13.2 6.6a4.9 4.9 0 0 1 0 6.8"/></svg>快捷语音<small>10${It(16)}<em>/次</em></small></button></div><div class="hbar dk" style="top:${s - 13}px"></div></div>`;
      },
      voiceAsk: () =>
        vs(
          "发送快捷语音？",
          "每次消耗 10 钻石，确认后不再提示",
          `<button class="btn gry" data-a="closeO">取消</button><button class="btn" data-a="voiceYes" data-i="${A.i}">发送</button>`,
        ),
      join() {
        const t = A.code || "";
        return As(
          "加入房间",
          `<div class="codebox ${A.err ? "err" : ""}">${[0, 1, 2, 3, 4, 5].map((s) => `<i class="${s === t.length ? "cur" : ""}">${t[s] || ""}</i>`).join("")}</div><p class="tip abs" style="left:0;right:0;top:144px;color:${A.err ? "#BD342B;font-weight:700" : "#6B6155"}">${A.err || "输满 6 位查看房间"}</p><div class="keys">${["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "⌫"].map((t) => `<button class="${"C" === t ? "kc" : "⌫" === t ? "kd" : ""}" data-a="key" data-k="${t}">${"⌫" === t ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-10L3.5 12z"/><path d="M11.5 10l4 4M15.5 10l-4 4"/></svg>' : "C" === t ? "清空" : t}</button>`).join("")}</div>`,
          456,
        );
      },
      recharge() {
        const t = void 0 === A.tier ? 1 : A.tier;
        return As(
          "钻石充值",
          `<div class="abs" style="left:0;right:0;top:58px;border-top:1px solid #EEE4D5"></div><p class="tip abs" style="left:0;right:0;top:71px;font-size:13px;line-height:17px;color:#6B6155">钻石用于房费和快捷语音，与牌局输赢无关</p><div class="balc">${It(44)}<span>当前余额</span><b>${a(u.dia)}</b></div><b class="pickt">选择档位</b>${ms.map((s, e) => `<button class="tier ${t === e ? "on" : ""}" data-a="tier" data-i="${e}" style="left:${16 + 91.3 * e}px">${e > 1 ? "<em>推荐</em>" : ""}${t === e ? '<i class="tck">✓</i>' : ""}<i class="tg">${It(28)}</i><b>${a(s[1])}</b><span>${s[0]} U</span></button>`).join("")}<p class="tip abs" style="left:0;right:0;top:372px">向客服提供玩家 ID 和档位，付款后由客服充值</p><button class="btn" data-a="contact" data-i="${t}" style="left:16px;top:398px;width:358px">联系客服充值</button><button class="link c" data-a="redeem" style="left:0;right:0;top:454px">使用储值卡兑换</button>`,
          534,
          "rch",
        );
      },
      contact() {
        const t = ms[A.i],
          s = A.fresh;
        ((A.fresh = !1), (A.tier = A.i));
        const e = ks.recharge();
        return (
          (A.fresh = s),
          e +
            `<div class="mask d6 ${s ? "in" : ""}" style="z-index:22"></div><div class="dialog cdlg ${s ? "in" : ""}" style="z-index:23"><h3>联系客服充值</h3><div class="kv"><div><span>玩家 ID</span><b>${u.uid.replace(" ", "")}</b><button data-a="copyId">复制</button></div><div><span>充值档位</span><b>${t[0]} U · ${a(t[1])} 钻石</b></div><div><span>客服号</span><b>qipai_kf01</b><button data-a="kf">复制</button></div></div><p>把 ID 和档位发给客服，付款后到账</p><div class="dbtns"><button class="btn gry" data-a="recharge" style="flex:0 0 96px">取消</button><button class="btn" data-a="copyKf" data-i="${A.i}">复制并联系客服</button></div></div>`
        );
      },
      redeemOk: () =>
        vs(
          "兑换成功",
          `${a(A.amt)} 钻石已到账，当前余额 ${a(u.dia)}。`,
          '<button class="btn" data-a="closeO">知道了</button>',
          "ok",
        ),
      nodia: () =>
        vs(
          A.voice
            ? "钻石余额不足，请先充值"
            : "还差 " + a(A.fee - u.dia) + " 钻石",
          A.voice
            ? `发送快捷语音需 10 钻石，当前余额 ${a(u.dia)} 钻石`
            : `本场房费 ${A.fee} 钻石，当前余额 ${a(u.dia)} 钻石`,
          '<button class="btn gry" data-a="closeO">取消</button><button class="btn" data-a="recharge">去充值</button>',
        ),
      refund: () =>
        vs(
          "房费已退还",
          `首局未完成，${A.fee} 钻石已退还`,
          '<button class="btn" data-a="closeO">知道了</button>',
          "ok",
        ),
      askDissolve() {
        const t = u.room,
          s = t.started;
        return vs(
          s ? "申请解散房间？" : 0 === t.host ? "解散房间？" : "离开房间？",
          s
            ? t.hist.length
              ? (t.res
                  ? "需全员同意，通过后立即结束"
                  : "需全员同意，通过后打完本局再结束") +
                "；每人每局限申请 1 次"
              : "首局未完成，解散后本场不计分" +
                (0 === t.host ? "，房费退还" : "")
            : 0 === t.host
              ? "所有人将离开，房间关闭"
              : "离开后座位释放，可凭房号重新加入",
          `<button class="btn gry" data-a="closeO">取消</button><button class="btn" data-a="dissolve">${s ? "发起投票" : "确认解散"}</button>`,
        );
      },
      profile() {
        const t = void 0 === A.ava ? u.ava : A.ava;
        return `<div class="mask ${A.fresh ? "in" : ""}" data-a="closeO"></div><div class="pdlg ${A.fresh ? "in" : ""}"><h3>玩家资料</h3><button class="shx" data-a="closeO">${Pt("close", 24)}</button><hr><b class="pl" style="top:70px">修改昵称</b><input class="inp ${A.err ? "err" : ""}" data-m="name" maxlength="10" placeholder="请输入新的昵称" value="${A.name || ""}"><p class="ph ${A.err ? "err" : ""}">${A.err || "1–10 字，限汉字、字母、数字"}</p><b class="pl" style="top:186px">性别</b><div class="seg lg psex">${[
          ["m", "男"],
          ["f", "女"],
        ]
          .map(
            (t) =>
              `<button class="${(A.sex || "m") === t[0] ? "on" : ""}" data-a="pickSex" data-v="${t[0]}">${t[1]}</button>`,
          )
          .join(
            "",
          )}</div><b class="pl" style="top:230px">系统头像</b>${[0, 1, 2, 3, 4, 5, 6, 7].map((s, e) => `<button class="pa ${t === s ? "on" : ""}" data-a="pickAva" data-i="${s}" style="left:${21 + (e % 4) * 85}px;top:${256 + 62 * Math.floor(e / 4)}px">${kt(s, 52)}</button>`).join("")}<b class="pl" style="top:386px">自定义头像</b>${((s = u.custom || []), s.length ? `<span class="pcnt ${s.length >= 5 ? "full" : ""}">${s.length >= 5 ? "5 / 5   再上传将替换最早的一张" : "已上传 " + s.length + " / 5"}</span>` + s.map((e, n) => `<button class="pa pc ${s.length >= 5 ? "sm" : ""} ${t === "c:" + n ? "on" : ""}" data-a="pickAva" data-i="c:${n}" style="left:${21 + n * (s.length >= 5 ? 53 : 66)}px;top:${s.length >= 5 ? 416 : 412}px">${kt("c:" + n, s.length >= 5 ? 44 : 52)}</button>`).join("") + `<button class="padd ${s.length >= 5 ? "sm" : ""}" data-a="upAva" style="left:${21 + s.length * (s.length >= 5 ? 53 : 66)}px">+</button>` : '<button class="padd" data-a="upAva" style="left:21px">+</button><span class="pupl" data-a="upAva">上传头像</span>')}<button class="btn ${A.name || t !== u.ava || (A.sex || u.sex) !== u.sex || A.err ? "" : "off"}" data-base="${t !== u.ava || (A.sex || u.sex) !== u.sex ? 0 : 1}" data-a="saveProfile" style="left:49px;top:486px;width:250px">确认</button></div>`;
        var s;
      },
    },
    zs = () => s && !i && !(u.room && u.room.leaving);
  let Ps = null,
    Is = null;
  function Bs() {
    if (!zs() || !u.sound) return null;
    try {
      if (!Ps) {
        const t = window.AudioContext || window.webkitAudioContext;
        if (!t) return null;
        Ps = new t();
      }
      return ("suspended" === Ps.state && Ps.resume(), Ps);
    } catch (t) {
      return null;
    }
  }
  function js(t, s, e = {}) {
    const n = Bs();
    if (!n) return;
    const a = n.currentTime + (e.at || 0),
      l = n.createOscillator(),
      o = n.createGain();
    ((l.type = e.type || "sine"),
      l.frequency.setValueAtTime(t, a),
      e.to && l.frequency.exponentialRampToValueAtTime(e.to, a + s),
      o.gain.setValueAtTime(1e-4, a),
      o.gain.exponentialRampToValueAtTime(e.v || 0.15, a + (e.a || 0.006)),
      o.gain.exponentialRampToValueAtTime(1e-4, a + s),
      l.connect(o),
      o.connect(n.destination),
      l.start(a),
      l.stop(a + s + 0.03));
  }
  function Qs(t, s = {}) {
    const e = Bs();
    if (!e) return;
    if (!Is) {
      Is = e.createBuffer(1, 2 * e.sampleRate, e.sampleRate);
      const t = Is.getChannelData(0);
      for (let s = 0; s < t.length; s++) t[s] = 2 * Math.random() - 1;
    }
    const n = e.currentTime + (s.at || 0),
      a = e.createBufferSource(),
      l = e.createBiquadFilter(),
      o = e.createGain();
    ((a.buffer = Is),
      (l.type = s.ft || "bandpass"),
      l.frequency.setValueAtTime(s.f || 1500, n),
      s.fto && l.frequency.exponentialRampToValueAtTime(s.fto, n + t),
      (l.Q.value = s.q || 1),
      o.gain.setValueAtTime(s.v || 0.2, n),
      o.gain.exponentialRampToValueAtTime(1e-4, n + t),
      a.connect(l),
      l.connect(o),
      o.connect(e.destination),
      a.start(n, Math.random()),
      a.stop(n + t + 0.03));
  }
  const Ss = (t, s, e, n = {}) =>
      t.forEach((t, a) => js(t, e, { ...n, at: (n.at || 0) + a * s })),
    Xs = {
      tap: () => js(620, 0.05, { type: "triangle", v: 0.07 }),
      sel: () => {
        (js(980, 0.035, { type: "triangle", v: 0.06 }),
          Qs(0.02, { f: 3500, v: 0.05 }));
      },
      deal: (t, s = 0.045) => {
        for (let e = 0; e < t; e++)
          Qs(0.035, { f: 2600 + (e % 3) * 300, q: 1.2, v: 0.11, at: e * s });
        Qs(0.16, { f: 1800, fto: 4200, v: 0.1, at: t * s + 0.04 });
      },
      play: (t = 0) => {
        (Qs(0.1, { f: 1500, q: 0.7, v: 0.32, at: t }),
          js(190, 0.09, { to: 80, v: 0.22, at: t }));
      },
      land: (t = 0) => Qs(0.06, { f: 1200, q: 0.8, v: 0.2, at: t }),
      pass: () => js(330, 0.11, { to: 210, v: 0.1 }),
      bid: (t) =>
        Ss([523, 659, 784].slice(0, t), 0.07, 0.1, {
          type: "triangle",
          v: 0.12,
        }),
      err: () => {
        (js(210, 0.1, { type: "square", v: 0.05 }),
          js(160, 0.16, { type: "square", v: 0.05, at: 0.1 }));
      },
      tick: () => js(1250, 0.03, { type: "square", v: 0.04 }),
      alarm: (t = 0) =>
        [0, 0.16, 0.32].forEach((s) =>
          js(920, 0.09, { type: "square", v: 0.05, at: t + s }),
        ),
      flip: (t = 0) => Qs(0.05, { f: 2400, q: 1.5, v: 0.16, at: t }),
      prompt: () => Ss([784, 1047], 0.08, 0.1, { type: "triangle", v: 0.1 }),
      ready: () => Ss([1047, 1397], 0.07, 0.09, { v: 0.08 }),
      coin: (t = 0) => Ss([1319, 1760], 0.06, 0.12, { v: 0.09, at: t }),
      chain: () =>
        Ss([523, 587, 659, 784, 880, 1047], 0.055, 0.12, {
          type: "triangle",
          v: 0.11,
        }),
      plane: () => {
        (Qs(1.7, { f: 500, fto: 1400, q: 1.6, v: 0.3 }),
          js(160, 1.5, { to: 620, type: "sawtooth", v: 0.035 }),
          Qs(0.5, { ft: "highpass", f: 2500, v: 0.12, at: 1.45 }));
      },
      bomb: () => {
        (js(1500, 0.4, { to: 260, type: "sine", v: 0.09 }),
          js(110, 0.14, { to: 60, v: 0.3, at: 0.38 }));
        for (let t = 0; t < 6; t++)
          Qs(0.03, { f: 5200, q: 3, v: 0.08, at: 0.56 + 0.05 * t });
        (Qs(1.1, { ft: "lowpass", f: 900, fto: 90, v: 0.9, at: 0.86 }),
          js(95, 0.9, { to: 28, v: 0.7, at: 0.86 }),
          Qs(0.25, { ft: "highpass", f: 3e3, v: 0.2, at: 0.86 }));
      },
      rocket: () => {
        (Qs(0.9, { f: 600, fto: 3200, q: 1.2, v: 0.28 }),
          js(180, 0.9, { to: 1500, type: "sawtooth", v: 0.05 }),
          Qs(1.3, { ft: "lowpass", f: 1100, fto: 80, v: 0.9, at: 0.9 }),
          js(80, 1.1, { to: 26, v: 0.7, at: 0.9 }),
          Ss([1047, 1319, 1568, 2093], 0.07, 0.3, { v: 0.07, at: 1 }));
      },
      spring: () => {
        (Ss([1047, 1319, 1568, 1760, 2093, 2637], 0.11, 0.5, { v: 0.06 }),
          Ss([2093, 2637, 3136], 0.09, 0.12, { v: 0.03, at: 1.1 }),
          Ss([2637, 2093, 2637], 0.09, 0.12, { v: 0.03, at: 1.6 }));
      },
      win: () => {
        (Ss([523, 659, 784, 1047], 0.1, 0.28, { type: "triangle", v: 0.14 }),
          Ss([1047, 1319, 1568], 0.001, 0.7, { v: 0.07, at: 0.42 }));
      },
      lose: () => Ss([392, 349, 294, 262], 0.2, 0.4, { v: 0.1 }),
      draw: () => Qs(0.04, { f: 3e3, q: 2, v: 0.1 }),
      tile: (t = 0) => {
        (js(1700, 0.025, { type: "square", v: 0.05, at: t }),
          Qs(0.05, { f: 4200, q: 4, v: 0.22, at: t }),
          js(240, 0.05, { to: 150, v: 0.12, at: t }));
      },
      pong: () => {
        (Xs.tile(), Xs.tile(0.09));
      },
      hu: () => {
        (js(196, 1.1, { v: 0.26 }),
          js(392, 1, { v: 0.13 }),
          js(587, 0.9, { v: 0.07 }),
          Qs(0.3, { ft: "highpass", f: 5e3, v: 0.08 }));
      },
      gun: (t = 0) => {
        (Qs(0.12, { ft: "highpass", f: 1400, v: 0.45, at: t }),
          js(170, 0.1, { to: 50, v: 0.3, at: t }));
      },
    },
    Ds = (t) => {
      if (zs() && u.vib && navigator.vibrate)
        try {
          navigator.vibrate(t);
        } catch (t) {}
    };
  let Ms = 0;
  const Ts = (t) => {
    Ms = Math.max(Ms, Date.now() + t);
  };
  function Vs(t, s) {
    const e = zs() && document.getElementById("fx");
    if (!e) return null;
    const n = document.createElement("div");
    n.innerHTML = t;
    const a = n.firstElementChild;
    return (e.appendChild(a), setTimeout(() => a.remove(), s), a);
  }
  function Ys(t) {
    const s = document.getElementById("stage").getBoundingClientRect(),
      e = t.getBoundingClientRect(),
      n = s.width / 390 || 1;
    return {
      x: (e.left - s.left) / n,
      y: (e.top - s.top) / n,
      w: e.width / n,
      h: e.height / n,
    };
  }
  const Es = (t) => {
      const s = document.getElementById("app");
      (s.classList.remove("quake"),
        s.offsetWidth,
        s.classList.add("quake"),
        setTimeout(() => s.classList.remove("quake"), t));
    },
    Hs = (t, s) => {
      let e = "";
      for (let n = 0; n < t; n++) e += s(n);
      return e;
    };
  function Us(t) {
    setTimeout(() => {
      const t = document.querySelector(".info b.g");
      if (!t) return;
      const s = Ys(t);
      (Vs(
        `<em class="fx-x2" style="--tx:${s.x + s.w / 2 - 195}px;--ty:${s.y + s.h / 2 - 470}px">×2</em>`,
        700,
      ),
        Xs.coin(0.5));
    }, t);
  }
  const Cs = {
    chain(t, s = 392) {
      (Ts(700),
        Xs.chain(),
        Vs(
          `<div class="fx-ban" style="top:${s}px"><i></i><b>${t}</b></div>`,
          1e3,
        ));
    },
    plane() {
      (Ts(2200),
        Xs.plane(),
        Vs(
          '<div class="fx-plane"><u class="lb t"></u><u class="lb b"></u><div class="sky"><i class="sl"></i><i class="cld c1"></i><i class="cld c2"></i><i class="jet"></i></div><b class="fx-title sky-t" style="top:372px;animation-delay:1.25s">飞机</b></div>',
          2400,
        ));
    },
    bomb() {
      (Ts(2300),
        Xs.bomb(),
        setTimeout(() => {
          (Es(520), Ds(520));
        }, 860),
        Vs(
          `<div class="fx-bomb"><u class="dim"></u><i class="bm"></i><i class="flash"></i><i class="fb f1"></i><i class="fb f2"></i><i class="fb f3"></i><i class="ring r1"></i><i class="ring r2"></i>${Hs(12, (t) => `<i class="ray" style="--a:${30 * t}deg"></i>`)}${Hs(14, (t) => `<i class="deb" style="--x:${Math.round(Math.cos(1.9 * t) * (90 + 9 * t))}px;--y:${Math.round(-60 - 190 * Math.abs(Math.sin(2.3 * t)))}px"></i>`)}<b class="fx-title red" style="top:330px;animation-delay:1s">炸弹</b></div>`,
          2500,
        ),
        Us(1450));
    },
    rocket() {
      (Ts(2500),
        Xs.rocket(),
        setTimeout(() => {
          (Es(600), Ds(600));
        }, 900),
        Vs(
          `<div class="fx-rocket"><u class="dim"></u><i class="rk"></i><i class="gflash"></i><i class="rays"></i><i class="ring r1"></i><i class="ring r2"></i>${Hs(26, (t) => `<i class="gp" style="left:${(67 * t + 20) % 380}px;animation-delay:${1e3 + ((37 * t) % 600)}ms;--d:${1e3 + ((53 * t) % 700)}ms"></i>`)}<b class="fx-title gold" style="top:330px;animation-delay:1.05s">王炸</b></div>`,
          2700,
        ),
        Us(1650));
    },
    spring(t) {
      (Ts(2700),
        Xs.spring(),
        Vs(
          `<div class="fx-spring"><u class="warm"></u>${[
            [40, 660],
            [70, 590],
            [112, 540],
            [150, 486],
            [118, 430],
            [60, 400],
            [28, 470],
            [350, 200],
            [318, 262],
            [276, 316],
            [236, 362],
            [274, 420],
            [334, 446],
            [364, 372],
            [195, 250],
            [195, 610],
          ]
            .map(
              (t, s) =>
                `<i class="bl" style="left:${t[0] - 30}px;top:${t[1] - 30}px;width:${48 + (s % 3) * 14}px;height:${48 + (s % 3) * 14}px;--dl:${200 + 90 * s}ms"></i>`,
            )
            .join(
              "",
            )}${Hs(22, (t) => `<i class="pt" style="left:${(71 * t + 15) % 380}px;animation-delay:${900 + ((97 * t) % 900)}ms;--x:${(t % 5) * 24 - 48}px;--d:${1500 + ((61 * t) % 800)}ms"></i>`)}<b class="fx-title pink" style="top:350px;animation-delay:1.1s">${t}</b></div>`,
          2900,
        ),
        Us(1900));
    },
  };
  function Rs(t) {
    return document.querySelector(`.seat[data-s="${t}"]`);
  }
  function Js(t, s) {
    zs() &&
      s &&
      setTimeout(() => {
        const e = 0 === t ? document.querySelector(".mei") : Rs(t);
        if (!e) return;
        const n = Ys(e);
        Vs(
          `<b class="fx-float ${s < 0 ? "lose" : ""}" style="left:${0 === t ? n.x + 60 : n.x + n.w / 2 - 40}px;top:${n.y - (0 === t ? 30 : 6)}px">${l(s)}</b>`,
          900,
        );
      }, 40);
  }
  function Os(t, s, e) {
    zs() &&
      "table" === h.n &&
      setTimeout(() => {
        let n = "left:14px;top:574px",
          a = "l";
        if (t) {
          const s = Rs(t);
          if (!s) return;
          const e = Ys(s),
            l = e.x + e.w / 2;
          l > 260
            ? ((n = `left:auto;right:${390 - e.x - 4}px;top:${e.y + 18}px`),
              (a = "r"))
            : (n = `left:${e.x + e.w - 2}px;top:${e.y + (l < 130 ? 18 : 30)}px`);
        }
        (document
          .querySelectorAll(`#fx .bubble[data-s="${t}"]`)
          .forEach((t) => t.remove()),
          Vs(
            `<div class="bubble ${a}" data-s="${t}" style="${n}">${e ? '<i class="wv"><s></s><s></s><s></s></i>' : ""}${s}</div>`,
            2600,
          ),
          Xs.prompt());
      }, 40);
  }
  const Ks = (t, s, e, n, a = 0.5) => {
      zs() &&
        s > 0 &&
        Math.random() < a &&
        setTimeout(() => {
          u.room === t && t.g && "table" === h.n && !A && Os(s, bs[e]);
        }, n);
    },
    Zs = [
      "三",
      "四",
      "五",
      "六",
      "七",
      "八",
      "九",
      "十",
      "J",
      "Q",
      "K",
      "A",
      "二",
      "小王",
      "大王",
    ],
    qs = [
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "j",
      "q",
      "k",
      "a",
      "2",
      "sj",
      "bj",
    ],
    Ns = {
      不叫: "bid_0",
      一分: "bid_1",
      两分: "bid_2",
      三分: "bid_3",
      二分: "bid_2",
      四分: "bid_4",
      五分: "bid_5",
      加倍: "double",
      不要: "pass",
      要不起: "cant",
      我就剩两张牌了: "left2",
      我就剩一张牌了: "left1",
      三带一: "t1",
      三带一对: "t2",
      顺子: "straight",
      连对: "pairs",
      飞机: "plane",
      四带二: "f2",
      四带两对: "f4",
      炸弹: "bomb",
      王炸: "rocket",
    },
    Gs = { pair_sj: 1, pair_bj: 1 },
    Ws = {
      ok: !0,
      base:
        ("undefined" != typeof window && window.__MO ? "../../" : "../") +
        "audio/",
      gen: 0,
      cur: null,
      q: Promise.resolve(),
    };
  let Fs = [],
    Ls = !1;
  function $s() {
    try {
      Fs = speechSynthesis
        .getVoices()
        .filter((t) => /^zh/i.test(t.lang))
        .sort((t, s) => /zh[-_]CN/i.test(s.lang) - /zh[-_]CN/i.test(t.lang));
    } catch (t) {}
  }
  function _s(t, s, e, n) {
    if (!zs() || !u.sound || !s) return;
    const a = (function (t) {
        const s = u.room,
          e = s && s.seats[t];
        return !e || e.me || (0 === t && !s.spec)
          ? "f" === u.sex
            ? "f"
            : "m"
          : e.sex || "mfffmmmm"["number" == typeof e.ava ? e.ava % 8 : 0];
      })(t),
      l =
        n ||
        (function (t) {
          if (Ns[t]) return "vo_ddz_" + Ns[t];
          const s = /^(对|三个)?(.+)$/.exec(t),
            e = s ? Zs.indexOf(s[2]) : -1;
          return e < 0
            ? ""
            : "vo_ddz_" +
                ("对" === s[1]
                  ? "pair_"
                  : "三个" === s[1]
                    ? "triple_"
                    : "single_") +
                qs[e];
        })(s);
    if ("vo_mj_hu" === l && "cantonese" === __mjlang()) return;
    if (/^vo_ddz_bid_/.test(l) && !Ws.ok) return;
    if (
      Ws.ok &&
      l &&
      ((t, s) =>
        0 === s.indexOf("vo_ddz_")
          ? !Gs[s.slice(7)]
          : 0 === s.indexOf("vo_mj_"))(a, l)
    )
      return __dv(a, l, e);
    if ("undefined" != typeof speechSynthesis)
      try {
        const n = u.room,
          l = n && n.seats[t] ? n.seats[t].ava : 0,
          o = new SpeechSynthesisUtterance(s),
          r = (function (t) {
            const s = /female|Ting|Xiaoxiao|Xiaoyi|Yaoyao|Huihui|Mei|女/i,
              e = /male|Yunxi|Yunyang|Yunjian|Kangkang|Li-?mu|男/i;
            return (
              Fs.find((n) =>
                "f" === t ? s.test(n.name) : e.test(n.name) && !s.test(n.name),
              ) ||
              Fs[0] ||
              null
            );
          })(a);
        ((o.lang = "zh-CN"),
          r && (o.voice = r),
          (o.rate = 1.3),
          (o.pitch =
            ("f" === a ? 1.3 : 0.8) +
            0.06 * (("number" == typeof l ? l % 3 : 0) - 1)),
          speechSynthesis.speak(o));
      } catch (t) {}
  }
  const __r3 = () => Math.floor(3 * Math.random()),
    __bidv = (g, b) => {
      /* ddz-number-audio-v1 */ const v =
        typeof b === "string" && /^[0-5]$/.test(b) ? Number(b) : b;
      if (!Number.isInteger(v) || v < 0 || v > 5 || (v > 0 && v <= g.best))
        return ["", false, ""];
      return [
        ["不叫", "一分", "二分", "三分", "四分", "五分"][v],
        true,
        "vo_ddz_bid_" + v,
      ];
    },
    __playv = (g, o, x) => {
      if (g.last && /^(t1|t2|st|ps|pl\d|f2|f4)$/.test(o.t)) {
        const i = __r3();
        return [["大你", "管上", "压死"][i], !1, "vo_ddz_beat_" + (i + 1)];
      }
      return [x];
    },
    __passv = () =>
      [
        ["不要", !1, "vo_ddz_pass"],
        ["要不起", !1, "vo_ddz_cant"],
        ["不要", !1, "vo_ddz_pass_2"],
        ["不要", !1, "vo_ddz_pass_3"],
      ][Math.floor(4 * Math.random())];
  const __sb = {},
    __mjl = () => {
      const r = u.room;
      return r && "sc" === r.tpl ? "sichuan" : "cantonese";
    };
  let __act = "",
    __pl = null;
  let __lv = {},
    __mjdraw = !1;
  try {
    "undefined" != typeof fetch &&
      fetch(Ws.base + "levels.json")
        .then((t) => (t.ok ? t.json() : {}))
        .then((t) => {
          __lv = t || {};
        })
        .catch(() => {});
  } catch (t) {}
  const __mjLs = ["sichuan", "cantonese", "mandarin"],
    __mjlang = () => {
      const room = u.room;
      return __mjLs.indexOf(u.mjLang) >= 0
        ? u.mjLang
        : room && "sc" === room.tpl
          ? "sichuan"
          : "cantonese";
    },
    __mjsex = (seat) => {
      if ("m" === u.mjSex || "f" === u.mjSex) return u.mjSex;
      const room = u.room,
        st = room && room.seats[seat];
      return !st || st.me || (0 === seat && !room.spec)
        ? "f" === u.sex
          ? "f"
          : "m"
        : st.sex || "mfffmmmm"["number" == typeof st.ava ? st.ava % 8 : 0];
    },
    __mjurl = (seat, key) => {
      let lang = __mjlang();
      const word = key.slice(6);
      (("sichuan" === lang &&
        /^(east|south|west|north|red|green|white)$/.test(word)) ||
        ("cantonese" === lang && "hu" === word)) &&
        (lang = "mandarin");
      return (
        "mj/" +
        ("f" === __mjsex(seat) ? "female" : "male") +
        "/" +
        lang +
        "/" +
        key
      );
    },
    __mjq = { chain: Promise.resolve(), cur: [] },
    __ld = (url, ctx) => {
      if (!__sb[url]) {
        const task = fetch(url)
          .then((t) => {
            if (!t.ok) throw 0;
            return t.arrayBuffer();
          })
          .then((t) => new Promise((s, e) => ctx.decodeAudioData(t, s, e)));
        __sb[url] = task;
        task.catch(() => {
          delete __sb[url];
        });
      }
      return __sb[url];
    };
  function __mjv(seat, key, keep, at) {
    if (!zs() || !Ws.ok || !u.sound) return !1;
    let ctx = null;
    try {
      ctx = Bs();
    } catch (t) {}
    const path = __mjurl(seat, key),
      url = Ws.base + path + ".mp3";
    if (!ctx || "undefined" == typeof fetch)
      return (
        setTimeout(
          () => {
            try {
              const el = new Audio(url),
                pr = el.play();
              pr && pr.catch && pr.catch(() => {});
            } catch (t) {}
          },
          1e3 * (at || 0),
        ),
        !0
      );
    const load = __ld(url, ctx),
      due = ctx.currentTime + (at || 0);
    __mjq.chain = __mjq.chain
      .then(() => load)
      .then((buf) => {
        if (!u.sound) return;
        const lv = __lv[path] || [0, 0.7],
          now = ctx.currentTime,
          off = Math.min(lv[0] / 1e3, buf.duration / 2);
        if (now - due > 2.5) return;
        __mjq.cur = __mjq.cur.filter((item) => item.end > now);
        const hold = __mjq.cur.reduce(
            (acc, item) => (item.keep ? Math.max(acc, item.end) : acc),
            0,
          ),
          tail = __mjq.cur.reduce((acc, item) => Math.max(acc, item.end), 0),
          start = Math.max(now + 0.002, due, hold, tail - now > 1.6 ? 0 : tail),
          src = ctx.createBufferSource(),
          gn = ctx.createGain();
        gn.gain.value = lv[1];
        src.buffer = buf;
        src.connect(gn);
        gn.connect(ctx.destination);
        src.start(start, off);
        __mjq.cur.push({
          src: src,
          keep: !!keep,
          end: start + buf.duration - off + 0.045,
        });
        try {
          window.__mjlog &&
            window.__mjlog.push([
              path,
              Math.round(1e3 * start),
              Math.round(1e3 * (start + buf.duration - off)),
              keep ? 1 : 0,
            ]);
        } catch (t) {}
      })
      .catch(() => {});
    return !0;
  }
  const __mx = (name, at, gain) => __sx("mj/sfx/" + name, at, gain),
    __mjpre = () => {
      if (!Ws.ok || "undefined" == typeof fetch) return;
      let ctx = null;
      try {
        ctx = Bs();
      } catch (t) {}
      const room = u.room;
      if (!ctx || !room || "mj" !== room.game) return;
      const keys = ["pung", "kong", "selfdraw"];
      ["wan", "tong", "tiao"].forEach((su) => {
        for (let i = 1; i <= 9; i++) keys.push(su + "_" + i);
      });
      "sc" === room.tpl
        ? keys.push("hu")
        : keys.push("east", "south", "west", "north", "red", "green", "white");
      room.seats.forEach((st, seat) => {
        keys.forEach((k) => {
          const task = __ld(
            Ws.base + __mjurl(seat, "vo_mj_" + k) + ".mp3",
            ctx,
          );
          task && task.catch(() => {});
        });
      });
    },
    __mvrow = (room) =>
      room && "mj" === room.game
        ? `${room.started ? `<button data-a="tap1"><svg class="mi" width="24" height="24" viewBox="-1.5 -1.5 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M19.25 12.25a7 7 0 0 1-7 7"/><path d="M15.75 9.625V8.75a1.75 1.75 0 0 0-3.5 0"/><path d="M12.25 8.75v-.875a1.75 1.75 0 0 0-3.5 0v.875"/><path d="M8.75 8.3125V3.5a1.75 1.75 0 0 0-3.5 0v8.75"/><path d="M15.7501 9.625C15.7501 9.16087 15.9345 8.71575 16.2627 8.38756C16.5908 8.05937 17.036 7.875 17.5001 7.875C17.9642 7.875 18.4093 8.05937 18.7375 8.38756C19.0657 8.71575 19.2501 9.16087 19.2501 9.625V12.25C19.2501 14.1065 18.5126 15.887 17.1998 17.1997C15.8871 18.5125 14.1066 19.25 12.2501 19.25H10.5001C8.05009 19.25 6.56259 18.4975 5.25884 17.2025L2.10884 14.0525C1.80778 13.7191 1.64648 13.2826 1.65832 12.8336C1.67017 12.3845 1.85426 11.9572 2.17247 11.6401C2.49069 11.323 2.91865 11.1404 3.36777 11.1302C3.81688 11.1199 4.25273 11.2828 4.58509 11.585L6.12509 13.125"/></svg>单击出牌<span class="sw ${u.tap1 ? "on" : ""}"><i></i></span></button>` : ""}<button data-a="mjVoice"><svg class="mi" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6.5h14a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-6l-4 3v-3H5A1.5 1.5 0 0 1 3.5 15V8A1.5 1.5 0 0 1 5 6.5z"/><path d="M8.5 10.5v2M12 9.5v4M15.5 10.5v2"/></svg>报牌语音<em class="mv">${{ sichuan: "四川话", cantonese: "粤语", mandarin: "普通话" }[u.mjLang] || "跟随玩法"}<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 3.5L9 7l-3.5 3.5"/></svg></em></button>`
        : "";
  const __dq = { chain: Promise.resolve() },
    __sx0 = (seat) => {
      const room = u.room,
        st = room && room.seats[seat];
      return !st || st.me || (0 === seat && !room.spec)
        ? "f" === u.sex
          ? "f"
          : "m"
        : st.sex || "mfffmmmm"["number" == typeof st.ava ? st.ava % 8 : 0];
    },
    __DK = (() => {
      const ranks = "3 4 5 6 7 8 9 10 j q k a 2".split(" "),
        keys =
          "bid_0 bid_1 bid_2 bid_3 double pass cant pass_2 pass_3 beat_1 beat_2 beat_3 left1 left2 t1 t2 straight pairs plane f2 f4 bomb rocket single_sj single_bj".split(
            " ",
          );
      ranks.forEach((rk) =>
        keys.push("single_" + rk, "pair_" + rk, "triple_" + rk),
      );
      return keys;
    })(),
    __dpre = (room) => {
      if (!Ws.ok || "undefined" == typeof fetch || !room) return;
      let ctx = null;
      try {
        ctx = Bs();
      } catch (t) {}
      if (!ctx) return;
      const sexes = {};
      room.seats.forEach((st, seat) => {
        sexes[__sx0(seat)] = 1;
      });
      Object.keys(sexes).forEach((sex) => {
        __DK.forEach((key) => {
          const task = __ld(
            Ws.base +
              ("f" === sex ? "female/" : "male/") +
              "vo_ddz_" +
              key +
              ".mp3",
            ctx,
          );
          task && task.catch(() => {});
        });
      });
    };
  function __dv(sex, key, queued) {
    const url =
      Ws.base +
      (0 === key.indexOf("vo_mj_")
        ? "mj/" + ("f" === sex ? "female" : "male") + "/" + __mjlang() + "/"
        : "f" === sex
          ? "female/"
          : "male/") +
      key +
      ".mp3";
    let ctx = null;
    try {
      ctx = Bs();
    } catch (t) {}
    if (!ctx || "undefined" == typeof fetch) {
      try {
        const el = new Audio(url),
          pr = el.play();
        pr && pr.catch && pr.catch(() => {});
      } catch (t) {}
      return;
    }
    const load = __ld(url, ctx),
      asked = Date.now(),
      run = () =>
        load
          .then(
            (buf) =>
              new Promise((done) => {
                if (!u.sound || Date.now() - asked > 3e3) return done();
                const src = ctx.createBufferSource();
                src.buffer = buf;
                src.connect(ctx.destination);
                src.onended = () => done();
                src.start();
                setTimeout(done, 1e3 * buf.duration + 250);
              }),
          )
          .catch(() => {});
    __dq.chain = queued ? __dq.chain.then(run) : run();
  }
  function __qv(i) {
    return __sx("quick/v2/voice_v" + String(i + 1).padStart(2, "0"));
  }
  function __st(s, c, T0, d, off, dur, sync, gn) {
    const now = c.currentTime,
      at = T0 + d;
    if (at >= now) return s.start(at, off);
    if (!sync) return s.start(now, off);
    const L = now - at,
      k = off + (L <= 0.08 ? Math.min(L, 0.04) : L);
    if (k >= dur - 0.05) return;
    if (gn) {
      const g = gn.gain.value;
      gn.gain.setValueAtTime(0, now);
      gn.gain.linearRampToValueAtTime(g, now + 0.004);
    }
    s.start(now, k);
  }
  function __dealsnd(B) {
    window.__dealT = performance.now();
    let n = 0;
    const fb = () =>
        __mx("tiles_deal") ||
        [0, 1, 2, 3].forEach((t) => B.tile(0.08 * t + 0.07)),
      dl = () =>
        document.getAnimations
          ? document.getAnimations().filter((a) => "dealIn" === a.animationName)
          : [],
      go = () => {
        const as = dl();
        if (!as.length) return ++n < 8 ? requestAnimationFrame(go) : fb();
        as[0].ready.then(
          () => {
            const v = dl().filter((a) => null !== a.startTime);
            if (!v.length) return fb();
            const t0 = Math.min(
                ...v.map((a) => a.startTime + a.effect.getTiming().delay),
              ),
              d = (t0 - performance.now()) / 1e3;
            __mx("tiles_deal", d) ||
              [0, 1, 2, 3].forEach((t) =>
                B.tile(Math.max(0, 0.08 * t + 0.07 + d)),
              );
          },
          () => (++n < 8 ? requestAnimationFrame(go) : fb()),
        );
      };
    requestAnimationFrame(go);
  }
  function __prr() {
    try {
      const g = __gm();
      g && __SF[g] && __pre(g);
    } catch (e) {}
  }
  function __otk(G) {
    return function (orig, room, ...a) {
      const r = orig(room, ...a);
      try {
        const g = room && room.g;
        if (g) {
          g.__tt =
            "ddz" === G
              ? "bid" === g.ph
                ? 10
                : "play" === g.ph
                  ? 20
                  : 0
              : "dle" === G
                ? 20
                : (room.rules && room.rules.secs) || 15;
          g.__t0 = Date.now();
          g.__ph = g.ph;
          g.__seat = g.turn;
        }
      } catch (e) {}
      return r;
    };
  }
  function __otd(orig, room, ...a) {
    const g = room && room.g,
      b = g && g.__t0;
    const r = orig(room, ...a);
    try {
      g && g.__t0 === b && (g.__tt = 0);
    } catch (e) {}
    return r;
  }
  function __otr(t, s, o) {
    try {
      const g = t && t.g;
      if (!o || !o.on || !g || !g.__tt || g.__ph !== g.ph || g.__seat !== s)
        return "";
      const T = 1e3 * g.__tt,
        el = Math.max(0, Date.now() - g.__t0);
      if (el >= T) return "";
      return `<svg class="otr${T - el <= 5e3 ? " urg" : ""}" data-end="${g.__t0 + T}" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28.5"/><circle class="fg" cx="30" cy="30" r="28.5" style="animation:otr ${T}ms linear ${-el}ms both"/></svg><i class="ots" data-end="${g.__t0 + T}">${Math.ceil((T - el) / 1e3)}</i>`;
    } catch (e) {
      return "";
    }
  }
  function __otu() {
    window.__otL = null;
    document.querySelectorAll("#stage .ots").forEach((e) => {
      const L = Math.ceil((+e.dataset.end - Date.now()) / 1e3);
      e.textContent = Math.max(0, L);
      L <= 0 && (e.style.display = "none");
    });
    const r = document.querySelectorAll("#stage .otr");
    for (const e of r) {
      const L = Math.ceil((+e.dataset.end - Date.now()) / 1e3);
      e.classList.toggle("urg", L <= 5);
      L <= 0 && (e.style.display = "none");
      L > 0 && (window.__otL = L);
    }
  }
  function __sx(name, at, gain) {
    if (!zs() || !Ws.ok || !u.sound) return !1;
    const url =
        Ws.base +
        (name.indexOf("/") < 0 ? "sfx/" : "") +
        name +
        ".mp3" +
        (/tiles_(deal|sort)$/.test(name) ? "?v=1217" : ""),
      d = at || 0;
    let c = null;
    try {
      c = Bs();
    } catch (t) {}
    const T0 = c ? c.currentTime : 0;
    const el = () => {
      try {
        const a = new Audio(url),
          p = a.play();
        p && p.catch && p.catch(() => {});
      } catch (t) {}
    };
    if (!c || "undefined" == typeof fetch) return (setTimeout(el, 1e3 * d), !0);
    (
      __sb[url] ||
      (__sb[url] = fetch(url)
        .then((t) => {
          if (!t.ok) throw 0;
          return t.arrayBuffer();
        })
        .then((t) => new Promise((s, e) => c.decodeAudioData(t, s, e))))
    )
      .then((b) => {
        if (!u.sound) return;
        const s = c.createBufferSource();
        {
          const lv = __lv[(name.indexOf("/") < 0 ? "sfx/" : "") + name] || [
              0, 0.9,
            ],
            gn = c.createGain();
          gn.gain.value = lv[1] * (gain || 1);
          s.buffer = b;
          s.connect(gn);
          gn.connect(c.destination);
          __st(
            s,
            c,
            T0,
            d,
            Math.min(lv[0] / 1e3, b.duration / 2),
            b.duration,
            /tiles_deal$/.test(name),
            gn,
          );
        }
      })
      .catch(() => {
        (delete __sb[url], setTimeout(el, 1e3 * d));
      });
    return !0;
  }
  const __rn = (p, n) => p + "_" + (1 + Math.floor(n * Math.random())),
    __gm = () => {
      const r = u.room;
      return r ? r.game : "";
    },
    __SF = {
      mj: "mj/sfx/tiles_deal mj/sfx/tiles_sort mj/sfx/tiles_draw_1 mj/sfx/tiles_draw_2 mj/sfx/tiles_draw_3 mj/sfx/tiles_discard_1 mj/sfx/tiles_discard_2 mj/sfx/tiles_discard_3 mj/sfx/tiles_discard_4 mj/sfx/tiles_select_1 mj/sfx/tiles_select_2 mj/sfx/turn_start mj/sfx/turn_options mj/sfx/turn_pass mj/sfx/timer_tick mj/sfx/claim_pong_1 mj/sfx/claim_pong_2 mj/sfx/claim_kong_exposed mj/sfx/claim_kong_concealed mj/sfx/claim_kong_added mj/sfx/win_on_discard mj/sfx/win_self_draw mj/sfx/win_multi mj/sfx/phase_receive mj/sfx/phase_missing_locked mj/sfx/bonus_hit mj/sfx/bonus_miss mj/sfx/result_win mj/sfx/result_lose mj/sfx/round_end mj/desk/exchange mj/desk/choose_missing mj/desk/horses mj/desk/draw",
      dle: "deal_1 deal_2 deal_3 pick_1 pick_2 pick_3 hint invalid tick round_win round_lose dle_single_1 dle_single_2 dle_single_3 dle_pair dle_triple dle_five dle_straight dle_flush dle_fullhouse dle_four dle_sflush dle_pass_1 dle_pass_2 dle_last1 dle_turn dle_first dle_lead",
      sss: "deal_1 deal_2 deal_3 pick_1 pick_2 pick_3 hint invalid tick round_win round_lose sss_place_1 sss_place_2 sss_unplace sss_reset sss_confirm sss_open_1 sss_open_2 sss_open_3 sss_lane_win sss_lane_lose sss_lane_tie sss_special sss_gun_1 sss_gun_2 sss_sweep sss_draw",
    },
    __pre = (g) => {
      if (!Ws.ok || "undefined" == typeof fetch) return;
      let c = null;
      try {
        c = Bs();
      } catch (t) {}
      c &&
        (__SF[g] || "").split(" ").forEach((n) => {
          const url =
            Ws.base +
            (n.indexOf("/") < 0 ? "sfx/" : "") +
            n +
            ".mp3" +
            (/tiles_(deal|sort)$/.test(n) ? "?v=1217" : "");
          __sb[url] ||
            ((__sb[url] = fetch(url)
              .then((t) => {
                if (!t.ok) throw 0;
                return t.arrayBuffer();
              })
              .then((t) => new Promise((s, e) => c.decodeAudioData(t, s, e)))),
            __sb[url].catch(() => {
              delete __sb[url];
            }));
        });
    },
    __sshow = (g, seat) => {
      if (!__sx("sss_open_1", 0.25)) return !1;
      0 === seat && __sx("sss_confirm");
      const sc = g.score || {},
        me = !(u.room && u.room.spec),
        sp = sc.sp && sc.sp.some((t) => t);
      sp && __sx("sss_special", 0.05);
      [0, 1, 2].forEach((k) => {
        k && __sx("sss_open_" + (k + 1), 0.25 + k);
        if (me && sc.lane && sc.lane[0] && !(sc.sp && sc.sp[0])) {
          const v = sc.lane[0][k];
          __sx(
            v > 0 ? "sss_lane_win" : v < 0 ? "sss_lane_lose" : "sss_lane_tie",
            0.8 + k,
          );
        }
      });
      return !0;
    },
    __sgun = (g, t) => {
      if (!Ws.ok || !u.sound) return !1;
      const n = Math.min(4, t);
      for (let i = 0; i < n; i++)
        __sx("sss_gun_" + ((i % 2) + 1), 3.25 + 0.42 * i);
      const sc = g.score || {};
      n &&
        sc.pairs &&
        sc.pairs.some((t) => t && t.sweep) &&
        __sx("sss_sweep", 3.35 + 0.42 * n);
      return !0;
    };
  [
    [
      "sel",
      (g) =>
        "sss" === g && "lane" === __act
          ? Ws.ok && u.sound
          : "sss" === g && "unplace" === __act
            ? __sx("sss_unplace")
            : __sx(__rn("pick", 3)),
    ],
    [
      "tap",
      (g) =>
        ("dle" === g && "hint" === __act) || ("sss" === g && "rec" === __act)
          ? __sx("hint")
          : "sss" === g && "reset" === __act
            ? __sx("sss_reset")
            : "sss" === g && "sssOk" === __act && Ws.ok,
    ],
    [
      "deal",
      (g, n, sp = 0.045) => {
        if (!__sx("deal_1", 0)) return !1;
        for (let i = 1; i < n; i++) __sx("deal_" + ((i % 3) + 1), i * sp);
        return !0;
      },
    ],
    [
      "play",
      (g, at) => {
        if ("dle" !== g) return !1;
        const q = __pl || { n: 1 };
        return q.n >= 5
          ? Ws.ok && u.sound
          : __sx(
              1 === q.n
                ? __rn("dle_single", 3)
                : 2 === q.n
                  ? "dle_pair"
                  : "dle_triple",
              at,
            );
      },
    ],
    ["land", (g) => "dle" === g && Ws.ok],
    [
      "chain",
      (g) =>
        "dle" === g &&
        __sx(
          [
            "dle_five",
            "dle_straight",
            "dle_flush",
            "dle_fullhouse",
            "dle_four",
            "dle_sflush",
          ][(__pl && __pl.cat) || 0] || "dle_five",
        ),
    ],
    ["pass", (g) => "dle" === g && __sx(__rn("dle_pass", 2))],
    ["alarm", (g, at) => "dle" === g && __sx("dle_last1", at)],
    ["err", (g) => __sx("invalid")],
    ["tick", (g) => __sx("tick")],
  ].forEach(([k, fn]) => {
    const o = Xs[k];
    Xs[k] = (...a) => {
      const g = __gm();
      if (("dle" === g || "sss" === g) && fn(g, ...a)) return;
      return o(...a);
    };
  });
  [
    ["tick", () => __mx("timer_tick")],
    [
      "sel",
      () => {
        const room = u.room,
          game = room && room.g;
        return game && "swap" === game.ph
          ? __mx(__rn("tiles_select", 2))
          : Ws.ok && u.sound;
      },
    ],
    ["tap", () => "mjPass" === __act && __mx("turn_pass")],
  ].forEach(([k, fn]) => {
    const o = Xs[k];
    Xs[k] = (...a) => {
      if ("mj" === __gm() && fn(...a)) return;
      return o(...a);
    };
  });
  let __rh = null;
  function __rs(room, kind) {
    if (room && "mj" === room.game && __mjdraw) return !0;
    const pm =
        room &&
        {
          ddz: { win: "result/win", lose: "result/lose", end: "result/end" },
          mj: {
            win: "mj/sfx/result_win",
            lose: "mj/sfx/result_lose",
            end: "mj/sfx/round_end",
          },
          dle: { win: "sfx/round_win", lose: "sfx/round_lose" },
          sss: {
            win: "sfx/round_win",
            lose: "sfx/round_lose",
            end: "sfx/sss_draw",
          },
        }[room.game],
      pp = pm && pm[kind];
    if (!pp || !Ws.ok || !u.sound) return !1;
    try {
      __rh && __rh();
    } catch (t) {}
    const url = Ws.base + pp + ".mp3",
      g = room.g;
    let src = null,
      el = null,
      done = !1;
    const stop = () => {
      ((done = !0), clearInterval(iv));
      try {
        src && src.stop();
      } catch (t) {}
      try {
        el && el.pause();
      } catch (t) {}
      __rh === stop && (__rh = null);
    };
    __rh = stop;
    const iv = setInterval(() => {
        (u.room !== room || room.g !== g || !u.sound) && stop();
      }, 250),
      viaEl = () => {
        if (!done)
          try {
            ((el = new Audio(url)), (el.onended = stop));
            const t = el.play();
            t && t.catch && t.catch(() => {});
          } catch (t) {}
      };
    let c = null;
    try {
      c = Bs();
    } catch (t) {}
    if (!c || "undefined" == typeof fetch) return (viaEl(), !0);
    fetch(url)
      .then((t) => {
        if (!t.ok) throw 0;
        return t.arrayBuffer();
      })
      .then((t) => new Promise((s, e) => c.decodeAudioData(t, s, e)))
      .then((t) => {
        done ||
          ((src = c.createBufferSource()),
          (src.buffer = t),
          src.connect(c.destination),
          (src.onended = stop),
          src.start());
      })
      .catch(viaEl);
    return !0;
  }
  function te(t, s, e) {
    const n = t[s];
    t[s] = function (...t) {
      return e.call(this, (...t) => n.apply(this, t), ...t);
    };
  }
  const se = (t, s) => t.seats.map((t, s) => s).filter((t) => t && t !== s);
  function ee(t, s, n, a, l) {
    if (
      (Dt("p" + s),
      0 === s ? (Ds(10), Xs.play(), Xs.land(0.24)) : Xs.play(),
      a > 0 && a <= 2 && (Dt("al" + s, 200), Xs.alarm(0.35), 1 === a))
    ) {
      const n = se(t, s);
      Ks(t, n[e(n.length)], 5, 900, 0.35);
    }
    if (l) {
      const n = se(t, s);
      Ks(t, n[e(n.length)], [0, 3, 2][e(3)], 1900, 0.6);
    }
  }
  (te(k.ddz, "start", function (t, s) {
    return (
      zs() &&
        (__dpre(s),
        Object.keys(Xt).forEach((t) => delete Xt[t]),
        Dt("deal"),
        Xs.deal(4 === s.rules.players ? 25 : 17)),
      t(s)
    );
  }),
    te(k.ddz, "bid", function (t, s, e, n) {
      const a = s.g,
        l = zs() && "bid" === a.ph && a.turn === e;
      l && (Dt("b" + e), _s(e, ...__bidv(a, n)));
      const o = t(s, e, n);
      return (
        l &&
          s.g === a &&
          a.lord >= 0 &&
          (Dt("lord"),
          [0, 1, 2].forEach((t) => Xs.flip(0.08 * t)),
          Xs.prompt(),
          a.lz >= 0 &&
            setTimeout(() => {
              u.room === s &&
                s.g === a &&
                (Xs.coin(), Rt("本局癞子：" + X[a.lz]));
            }, 500)),
        o
      );
    }),
    te(k.ddz, "dbl", function (t, s, e, n) {
      return (
        zs() &&
          n &&
          "double" === s.g.ph &&
          !s.g.dblDone[e] &&
          (Xs.coin(), _s(e, "加倍", !0)),
        t(s, e, n)
      );
    }),
    te(k.ddz, "play", function (t, s, e, n, a) {
      const l = s.g;
      if (zs() && "play" === l.ph && l.turn === e) {
        const t = n ? k.ddz.options(s, n) : [],
          o = n && ((a && t.find((t) => t.t === a.t && t.r === a.r)) || t[0]);
        if (n ? o : l.last)
          if (n) {
            const t = "bomb" === o.t || "rocket" === o.t,
              a = l.hands[e].length - n.length;
            (ee(s, e, 0, a, t),
              _s(
                e,
                ...__playv(
                  l,
                  o,
                  ((t) => {
                    const s = Zs[t.r];
                    return (
                      {
                        single: s,
                        pair: "对" + s,
                        triple: "三个" + s,
                        t1: "三带一",
                        t2: "三带一对",
                        st: "顺子",
                        ps: "连对",
                        pl0: "飞机",
                        pl1: "飞机",
                        pl2: "飞机",
                        f2: "四带二",
                        f4: "四带两对",
                        bomb: "炸弹",
                        rocket: "王炸",
                      }[t.t] || ""
                    );
                  })(o),
                ),
              ),
              (2 !== a && 1 !== a) ||
                _s(e, 2 === a ? "我就剩两张牌了" : "我就剩一张牌了", !0),
              "bomb" === o.t
                ? (Cs.bomb(), Dt("mul", 1500))
                : "rocket" === o.t
                  ? (Cs.rocket(), Dt("mul", 1700))
                  : "st" === o.t
                    ? Cs.chain("顺子")
                    : "ps" === o.t
                      ? Cs.chain("连对")
                      : "p" === o.t[0] && "l" === o.t[1] && Cs.plane());
          } else (Dt("p" + e), Xs.pass(), _s(e, ...__passv()));
      }
      return t(s, e, n, a);
    }),
    te(k.ddz, "finish", function (t, s, e) {
      const n = s.g,
        a = s.rules;
      if (zs() && a.spring) {
        const t = e === n.lord;
        if (
          t
            ? n.cnt.every((t, s) => s === n.lord || 0 === t)
            : 1 === n.cnt[n.lord]
        ) {
          const e = Math.max(0, Ms - Date.now()) + 350;
          (Ts(e + 2700),
            setTimeout(() => {
              u.room === s && Cs.spring(t ? "春天" : "反春");
            }, e));
        }
      }
      return t(s, e);
    }),
    te(k.dle, "start", function (t, s) {
      return (
        zs() &&
          (Object.keys(Xt).forEach((t) => delete Xt[t]),
          Dt("deal"),
          __pre("dle"),
          Xs.deal(13)),
        t(s)
      );
    }),
    te(k.dle, "step", function (t, s) {
      const r = t(s),
        g = s.g;
      return (
        zs() &&
          g &&
          "play" === g.ph &&
          s.seats[g.turn] &&
          s.seats[g.turn].me &&
          !s.auto &&
          __sx(g.first ? "dle_first" : g.last ? "dle_turn" : "dle_lead"),
        r
      );
    }),
    te(k.dle, "play", function (t, s, e, n) {
      const a = s.g;
      if (zs() && "play" === a.ph && a.turn === e)
        if (n) {
          if (!this.legal(s, e, n)) {
            const t = U(n, s.rules.flush),
              l = t && t.cat >= 4;
            __pl = { n: n.length, cat: (t && t.cat) || 0 };
            (ee(s, e, 0, a.hands[e].length - n.length, l),
              t && t.cat && Cs.chain(C[t.cat], 0 === e ? 400 : 330));
          }
        } else
          !a.last ||
            (1 === a.last.n &&
              this.nextOne(s, e) &&
              O(a.hands[e], a.last, s.rules.flush).length &&
              0 === e &&
              !s.auto) ||
            (Dt("p" + e), Xs.pass());
      return t(s, e, n);
    }),
    te(k.ddz, "step", __otk("ddz")),
    te(k.dle, "step", __otk("dle")),
    te(k.mj, "draw", __otk("mj")),
    te(k.mj, "afterPong", __otk("mj")),
    te(k.mj, "discard", __otd),
    te(k.mj, "start", function (orig, room) {
      if (zs()) {
        Object.keys(Xt).forEach((t) => delete Xt[t]);
        __mjdraw = !1;
        __pre("mj");
        setTimeout(__mjpre, 700);
        Dt("deal");
        queueMicrotask(() => Dt("deal"));
        __dealsnd(Xs);
      }
      return orig(room);
    }),
    te(k.mj, "draw", function (orig, room, seat, arg) {
      const res = orig(room, seat, arg),
        game = room.g;
      return (
        zs() &&
          "play" === game.ph &&
          game.turn === seat &&
          null !== game.drawn &&
          0 === seat &&
          (Dt("draw"),
          performance.now() - (window.__dealT || 0) < 800 ||
            __mx(__rn("tiles_draw", 3)) ||
            Xs.draw(),
          game.ask &&
            (game.ask.hu || (game.ask.gang && game.ask.gang.length)) &&
            (Dt("ask"), __mx("turn_options", 0.18) || Xs.prompt())),
        res
      );
    }),
    te(k.mj, "discard", function (orig, room, seat, tile) {
      const game = room.g,
        res = orig(room, seat, tile);
      if (zs() && res) {
        const key =
          "vo_mj_" +
          (tile < 27
            ? ["wan", "tong", "tiao"][(tile / 9) | 0] + "_" + ((tile % 9) + 1)
            : ["east", "south", "west", "north", "red", "green", "white"][
                tile - 27
              ]);
        Dt("disc");
        __mx(__rn("tiles_discard", 4), 0, 0.53) || Xs.tile();
        __mjv(seat, key, !1, 0.038) ||
          _s(
            seat,
            18 === tile
              ? "幺鸡"
              : tile < 27
                ? ft(tile)
                : ["东风", "南风", "西风", "北风", "红中", "发财", "白板"][
                    tile - 27
                  ],
            !1,
            key,
          );
        game.ask &&
          game.ask.pending &&
          (Dt("ask"), __mx("turn_options", 0.3) || Xs.prompt(), Ds(30));
      }
      return res;
    }),
    te(k.mj, "resolve", function (orig, room, arg1, arg2, arg3) {
      const game = room.g,
        before = game.melds.map((t) => t.length),
        res = orig(room, arg1, arg2, arg3);
      if (zs() && game.melds.map((t) => t.length).join() !== before.join()) {
        Dt("fx");
        __mx(__rn("claim_pong", 2), 0, 0.53) || Xs.pong();
        const who = game.melds.findIndex((t, s) => t.length !== before[s]);
        who >= 0 &&
          (__mjv(who, "vo_mj_pung", !1, 0.056) ||
            _s(who, "碰", !1, "vo_mj_pung"));
      }
      return res;
    }),
    te(k.mj, "kongDone", function (orig, room, seat, tile, kind, from) {
      const game = room.g,
        before = game.delta.slice(),
        res = orig(room, seat, tile, kind, from);
      return (
        zs() &&
          (Dt("fx"),
          __mx(
            "claim_kong_" +
              ("b" === kind ? "added" : "z" === kind ? "exposed" : "concealed"),
            0,
            0.53,
          ) || (Xs.pong(), Xs.coin(0.2)),
          Ds(60),
          __mjv(seat, "vo_mj_kong", !1, 0.063) ||
            _s(seat, "杠", !1, "vo_mj_kong"),
          game.delta.forEach((t, s) => Js(s, t - before[s]))),
        res
      );
    }),
    te(k.mj, "swapPick", function (orig, room, seat, arg) {
      const game = room.g,
        res = orig(room, seat, arg);
      if (zs() && "swapped" === game.ph) {
        Dt("deal");
        if (__sx("mj/desk/exchange")) __mx("phase_receive", 0.75);
        else for (let t = 0; t < 3; t++) Xs.tile(0.12 * t);
      }
      return res;
    }),
    te(k.mj, "afterPong", function (orig, room, seat) {
      const res = orig(room, seat);
      return (
        zs() &&
          0 === seat &&
          !room.auto &&
          (__mx("turn_start") || Xs.prompt(), Ds(30)),
        res
      );
    }),
    te(k.mj, "toVoid", function (orig, room) {
      const res = orig(room);
      return (
        zs() &&
          room.g &&
          "void" === room.g.ph &&
          __sx("mj/desk/choose_missing"),
        res
      );
    }),
    (() => {
      const prev = qt.void;
      prev &&
        (qt.void = (arg) => {
          const room = u.room,
            was = room && room.g && "void" === room.g.ph;
          was && zs() && __mx("phase_missing_locked");
          return prev(arg);
        });
    })(),
    te(k.mj, "finish", function (orig, room, why) {
      return (
        zs() &&
          "流局" === why &&
          (Dt("flow"), (__mjdraw = __sx("mj/desk/draw"))),
        orig(room, why)
      );
    }),
    te(k.mj, "hu", function (orig, room, wins, from, arg1, arg2) {
      const self = null === from || from < 0,
        game = room.g,
        before = game.delta.slice(),
        res = orig(room, wins, from, arg1, arg2);
      if (zs()) {
        const list = wins || [],
          key = self ? "vo_mj_selfdraw" : "vo_mj_hu";
        Dt("fx");
        __mx(
          self
            ? "win_self_draw"
            : list.length > 1
              ? "win_multi"
              : "win_on_discard",
          0,
          0.53,
        ) || Xs.hu();
        Ds(200);
        list.forEach((who, idx) => {
          __mjv(who, key, !0, 0.014) ||
            _s(who, self ? "自摸" : "胡", idx > 0, key);
        });
        game.delta.forEach((t, s) => Js(s, t - before[s]));
        if ("horse" === game.ph) {
          Dt("horse", 450);
          if (__sx("mj/desk/horses", 0.45))
            game.horses.forEach((t, s) => {
              const hit = game.hit && game.hit.marks && game.hit.marks[s];
              __mx(
                hit ? "bonus_hit" : "bonus_miss",
                0.75 + 0.2 * s,
                hit ? 0.8 : 0.5,
              );
            });
          else
            (game.horses.forEach((t, s) => Xs.flip(0.45 + 0.2 * s)),
              game.hit &&
                game.hit.hit &&
                Xs.coin(0.45 + 0.2 * game.horses.length + 0.2));
        } else {
          const t = se(room, wins[0]);
          Ks(room, t[e(t.length)], [1, 8, 9][e(3)], 700, 0.4);
        }
      }
      return res;
    }),
    te(k.sss, "start", function (t, s) {
      return (
        zs() &&
          (Object.keys(Xt).forEach((t) => delete Xt[t]),
          Dt("deal"),
          __pre("sss"),
          Xs.deal(13, 0.04)),
        t(s)
      );
    }),
    te(k.sss, "submit", function (t, s, e, n) {
      const a = s.g,
        l = a.ph,
        o = t(s, e, n);
      if (zs() && o)
        if ("show" === a.ph && "show" !== l) {
          (Dt("show", 250),
            __sshow(a, e) ||
              [0, 1, 2].forEach((t) => {
                for (let s = 0; s < 4; s++) Xs.flip(0.25 + t + 0.05 * s);
              }));
          const t = a.score.shots.reduce((t, s) => t + s.length, 0);
          if (!__sgun(a, t))
            for (let s = 0; s < Math.min(9, 3 * t); s++)
              Xs.gun(3.25 + 0.14 * s);
          t && setTimeout(() => Ds([40, 100, 40, 100, 40]), 3250);
        } else (0 === e && __sx("sss_confirm")) || Xs.ready();
      return o;
    }));
  const ne = j;
  function ae(t) {
    t.seats.forEach((s, e) => {
      e &&
        c(() => {
          u.room === t &&
            ((s.in = !0),
            Dt("in" + e),
            Xs.tap(),
            Vt(),
            c(() => {
              ((s.ready = !0), Dt("rd" + e), Xs.ready(), Vt());
            }, 600));
        }, 700 * e);
    });
  }
  function le(t, s) {
    (Vt(), Os(0, t, s));
  }
  function oe() {
    const t = u.room,
      s = t && t.g;
    if (!s || !t.auto) return;
    v = null;
    const e = k[t.game];
    ("ddz" === t.game &&
      ("bid" === s.ph && 0 === s.turn
        ? e.bid(t, 0, 0)
        : "double" !== s.ph || s.dblDone[0]
          ? "play" === s.ph && 0 === s.turn && e.autoPlay(t, 0)
          : e.dbl(t, 0, !1)),
      "dle" === t.game && 0 === s.turn && e.autoPlay(t, 0),
      "sss" !== t.game ||
        "arrange" !== s.ph ||
        s.done[0] ||
        e.submit(t, 0, s.recs ? s.recs[0] : F(s.hands[0])),
      "mj" === t.game &&
        ("swap" === s.ph
          ? e.swapPick(t, 0, e.autoSwap(s.hands[0]))
          : "void" === s.ph
            ? qt.void({ v: e.leastSuit(s.hands[0]) })
            : s.ask && s.ask.pending
              ? (s.ask.hu ? qt.mjHu : qt.mjPass)()
              : "play" === s.ph &&
                0 === s.turn &&
                (s.ask && s.ask.hu
                  ? qt.mjHu()
                  : e.discard(t, 0, e.pick(t, 0)))));
  }
  if (
    ((j = function (t) {
      if (!zs()) return ne(t);
      const s = u.room,
        n = Math.max(
          Ms - Date.now(),
          "ddz" === s.game || "dle" === s.game ? 550 : 0,
        ),
        a = () => {
          (ne(t),
            t.win
              ? (__rs(s, s.spec ? "end" : "win") || Xs.win(),
                (function () {
                  const t = [
                    "#FFD25E",
                    "#FF7A1A",
                    "#5BE08F",
                    "#6DB6FF",
                    "#FF6B8B",
                    "#FFFFFF",
                  ];
                  Vs(
                    `<div class="fx-conf">${Hs(46, (s) => `<i style="left:${e(390)}px;background:${t[s % 6]};width:${5 + e(5)}px;height:${8 + e(8)}px;animation-delay:${e(700)}ms;animation-duration:${1500 + e(900)}ms;--r:${e(720) - 360}deg;--x:${e(120) - 60}px"></i>`)}</div>`,
                    3400,
                  );
                })(),
                Ds([30, 60, 30]))
              : t.delta[0] < 0
                ? __rs(s, s.spec ? "end" : "lose") || Xs.lose()
                : __rs(s, "end"),
            (function () {
              const t = Date.now() + 380,
                s = () => {
                  const e = Math.min(1, Math.max(0, (Date.now() - t) / 620)),
                    n = 1 - Math.pow(1 - e, 3);
                  (document.querySelectorAll("[data-cu]").forEach((t) => {
                    t.textContent = l(Math.round(+t.dataset.cu * n));
                  }),
                    e < 1 &&
                      A &&
                      ("round" === A.n || "detail" === A.n) &&
                      requestAnimationFrame(s));
                };
              requestAnimationFrame(s);
            })());
        };
      n > 0 ? c(a, n) : a();
    }),
    Object.assign(qt, {
      nav: (t) => Et(t.v),
      home: () => {
        const t = u.room;
        (t &&
          t.started &&
          !t.over &&
          "table" === h.n &&
          !t.auto &&
          ((t.auto = !0), c(oe, 300), Rt("已返回大厅，牌局由系统托管")),
          Et("home"));
      },
      na: () => Rt("演示版暂不支持该选项"),
      closeO: Ut,
      toCreate: (t) => {
        if (u.room && !u.room.over) return Rt("你有未结束的牌局，请先返回房间");
        const s = "mj" === t.g ? "gd" : "ddz" === t.g ? "classic" : t.g;
        Et("create", { game: t.g, tpl: s, rules: Wt(t.g, s) });
      },
      tpl: (t) => {
        const s = Gt(h.game, h.tpl) === Gt(h.game, t.v);
        ((h.tpl = t.v),
          s ||
            (h.rules = Object.assign(
              Wt(h.game, t.v),
              ["players", "rounds", "base", "secs"].reduce(
                (acc, key) => (
                  void 0 !== h.rules[key] && (acc[key] = h.rules[key]),
                  acc
                ),
                {},
              ),
            )),
          Vt());
      },
      opt: (t) => {
        const s = h.rules[t.k];
        ((h.rules[t.k] = "number" == typeof s ? +t.v : t.v),
          4 !== h.rules.players && (h.rules.sweep = !1),
          3 !== h.rules.players && (h.rules.noShuffle = !1),
          Vt());
      },
      sw: (t) =>
        "sweep" !== t.k || (4 === h.rules.players && h.rules.shoot)
          ? "noShuffle" === t.k && 3 !== h.rules.players
            ? Rt("不洗牌仅支持 3 人局")
            : ((h.rules[t.k] = !h.rules[t.k]),
              h.rules.shoot || (h.rules.sweep = !1),
              void Vt())
          : Rt("全垒打需 4 人局并开启打枪"),
      create: () => {
        const t = m[h.rules.rounds];
        if (u.dia < t) return Ht("nodia", { fee: t });
        ((u.room = z(h.game, h.tpl, { ...h.rules }, !0)),
          Et("wait"),
          ae(u.room));
      },
      join: () => {
        if (u.room && !u.room.over) return Rt("你有未结束的牌局，请先返回房间");
        Ht("join", { code: "" });
      },
      key: (t) => {
        let s = A.code || "";
        ("C" === t.k
          ? (s = "")
          : "⌫" === t.k
            ? (s = s.slice(0, -1))
            : s.length < 6 && (s += t.k),
          (A.code = s),
          Vt(),
          6 === s.length &&
            c(() => {
              const t = ["ddz", "mj", "dle", "sss"][e(4)],
                n =
                  "mj" === t ? ["gd", "sc"][e(2)] : "ddz" === t ? "classic" : t,
                a = z(t, n, Wt(t, n), !1);
              ((a.code = s), Et("preview", { room: a }));
            }, 350));
      },
      sit: () => {
        ((u.room = h.room), Et("wait"));
      },
      invite: () => Rt("已调起分享（演示版由电脑好友自动加入）"),
      copy: () => Rt("房号已复制"),
      start: () => {
        const t = u.room;
        if (!t.seats.every((s, e) => s.in && (e === t.host || s.ready)))
          return Rt("全员入座并准备后方可开始");
        I();
      },
      iReady: () => {
        const t = u.room;
        t.seats[0].ready ||
          ((t.seats[0].ready = !0),
          Vt(),
          c(() => {
            u.room === t && I();
          }, 1e3));
      },
      backRoom: () => {
        const t = u.room;
        (Et(t.over ? "final" : t.started ? "table" : "wait"),
          t.res && !t.over && ((A = { n: "round" }), Vt()));
      },
      menu: () => Ht("menu"),
      rules: () => Ht("rules"),
      scores: () => Ht("scores"),
      snd: () => {
        ((u.sound = !u.sound), Vt());
      },
      vib: () => {
        ((u.vib = !u.vib), Vt());
      },
      rng: () => {
        ((h.ro = !h.ro), Vt());
      },
      rngX: () => {
        ((h.ro = !1), Vt());
      },
      rngSet: (t) => {
        ((u.rng = +t.v), (h.ro = !1), Vt());
      },
      palSort: () => {
        ((h.ps = !h.ps), Vt());
      },
      askDissolve: () => Ht("askDissolve"),
      detail: () => Ht("sss" === u.room.game ? "cmp" : "detail"),
      pair: (t) => {
        A && "cmp" === A.n
          ? ((A = { n: "pair", fresh: !0, i: +t.i, from: "cmp" }), Vt())
          : Ht("pair", { i: +t.i });
      },
      pairBack: () => Ht("cmp"),
      naH: () => Rt("无马、一马全中无需设置马数"),
      backRound: () => Ht("round"),
      dissolve: () => {
        (u.room.started && ((A = null), Rt("全员同意，房间解散")), S());
      },
      ready: () => {
        const t = u.room;
        t && t.res && ((A = null), t.round >= t.rules.rounds ? Q("") : B());
      },
      again: () => {
        const t = u.room,
          s = t.fee;
        if (0 === t.host && u.dia < s) return Ht("nodia", { fee: s });
        const e = z(t.game, t.tpl, { ...t.rules }, 0 === t.host);
        ((u.room = e), Et("wait"), 0 === e.host && ae(e));
      },
      sel: (t) => {
        const s = u.room.g,
          e = +t.c,
          n = s.sel.indexOf(e);
        ((s.choose = null), n >= 0 ? s.sel.splice(n, 1) : s.sel.push(e), Vt());
      },
      hint: () => {
        const t = u.room,
          s = t.g;
        let e;
        if (
          ((s.choose = null),
          "ddz" === t.game
            ? (e = s.last
                ? lt(s.hands[0], s.last, { lz: s.lz, dk: s.dk, wild: !0 })
                : [ot(s.hands[0], { dk: s.dk })])
            : s.last
              ? ((e = O(s.hands[0], s.last, t.rules.flush)),
                1 === s.last.n &&
                  k.dle.nextOne(t, 0) &&
                  (e = e.filter((t) => t[0] === Math.max(...s.hands[0]))))
              : (e = [
                  [
                    s.first
                      ? s.must
                      : k.dle.nextOne(t, 0)
                        ? Math.max(...s.hands[0])
                        : Math.min(...s.hands[0]),
                  ],
                ]),
          !e.length)
        )
          return Rt("无可压过的牌");
        ((s.sel = e[s.hint % e.length].slice()), s.hint++, Vt());
      },
      play: () => {
        const t = u.room,
          s = t.g;
        if (0 !== s.turn || !s.sel.length) return Rt("请选择要出的牌");
        if ("ddz" === t.game) {
          if (s.choose && s.choose.length) {
            const w = s.choose[s.chooseI || 0];
            return ((s.choose = null), k.ddz.play(t, 0, s.sel.slice(), w));
          }
          const e = k.ddz.options(t, s.sel);
          if (!e.length) {
            const k = et(s.sel, k.ddz.opt(s));
            return Rt(
              k.length && s.last
                ? "你选的 " +
                    __wl(k[0], X, it) +
                    " 压不过 " +
                    __wl(s.last, X, it)
                : k.length
                  ? "所选牌无法压过上家"
                  : "牌型不合法",
            );
          }
          if (s.lz >= 0 && e.length > 1 && s.sel.some((t) => T(t) === s.lz))
            return (
              (s.choose = e
                .slice()
                .sort(
                  (t, s) =>
                    ("bomb" === t.t) - ("bomb" === s.t) ||
                    (t.t === s.t ? t.r - s.r : 0),
                )),
              (s.chooseI = window.__chI = 0),
              void Vt()
            );
          k.ddz.play(t, 0, s.sel.slice(), e[0]);
        } else {
          const e = k.dle.legal(t, 0, s.sel);
          if (e) return Rt(e);
          k.dle.play(t, 0, s.sel.slice());
        }
      },
      sssSp: () => {
        const t = u.room,
          s = t.g;
        "arrange" === s.ph &&
          !s.done[0] &&
          s.sp[0] &&
          (k.sss.submit(t, 0, null), Rt(`已按${s.sp[0].name}提交`));
      },
      tap1: () => {
        ((u.tap1 = !u.tap1), Vt());
      },
      mjTing: () => {
        ((window.__tingOpen = !window.__tingOpen), Vt());
      },
      qs: (t) => {
        const g = u.room.g;
        g && g.arr && !g.done[0] && (__qsc(g, +t.i), Vt());
      },
      qsx: () => Rt("手里组不成这种牌型"),
      lipai: () => {
        ((window.__lipai = !window.__lipai), Vt());
      },
      way: (t) => {
        const s = u.room,
          e = s.g,
          n = e.choose && e.choose[+t.i];
        n && 0 === e.turn && ((e.chooseI = window.__chI = +t.i), Vt());
      },
      pass: () => {
        const t = u.room,
          s = t.g;
        if (0 === s.turn)
          return s.last
            ? void (
                k[t.game].play(t, 0, null) ||
                Rt("下家仅剩 1 张，有牌可压时须出牌")
              )
            : Rt("本轮由您首出，须出牌");
      },
      bid: (t) => {
        const s = u.room,
          e = s.g,
          n = +t.v;
        if (0 === e.turn && "bid" === e.ph)
          return n && n <= e.best
            ? Rt("叫分须高于当前叫分")
            : void k.ddz.bid(s, 0, n);
      },
      dbl: (t) => k.ddz.dbl(u.room, 0, 1 === +t.v),
      auto: () => {
        const t = u.room;
        ((t.auto = !t.auto), Vt(), t.auto && c(oe, 300));
      },
      chat: () => Ht("chat", { tab: "t" }),
      ctab: (t) => {
        ((A.tab = t.v), Vt());
      },
      say: (t) => {
        ((A = null), le(bs[t.i]));
      },
      voice: (t) => {
        const o = A;
        if (o && o.sending >= 0) return;
        if (Date.now() - (window.__qvt || 0) < 3e3)
          return Rt("发送太快，稍后再试");
        if (u.dia < 10) return Ht("nodia", { voice: !0 });
        o && ((o.sending = +t.i), Vt());
        setTimeout(() => {
          if (A !== o) return;
          const s = u.room;
          if (!s) return;
          (y("快捷语音", `${P(s).replace(" · ", " ")} · 房号 ${s.code}`, -10),
            (A = null),
            le(gs[t.i], !0),
            (window.__qvt = Date.now()),
            __qv(+t.i),
            Vt());
        }, 650);
      },
      voiceYes: (t) => {
        ((u.voiceOk = !0), qt.voice(t));
      },
      recharge: () => Ht("recharge", { tier: 1 }),
      tier: (t) => {
        ((A.tier = +t.i), Vt());
      },
      contact: (t) => Ht("contact", { i: +t.i }),
      copyKf: (t) => {
        const s = ms[+t.i];
        ((A = null),
          Vt(),
          Rt("已复制，请前往平台内联系客服"),
          setTimeout(() => {
            (y("人工充值", `${s[0]} U`, s[1]),
              Vt(),
              Rt(`演示：客服已入账 ${a(s[1])} 钻石`));
          }, 2600));
      },
      fakeTopup: (t) => {
        const s = ms[+t.i];
        (y("人工充值", `${s[0]} U`, s[1]),
          (A = null),
          Vt(),
          Rt(`到账 ${a(s[1])} 钻石`));
      },
      redeem: () =>
        Et("redeem", { code: "", from: "me" === h.n ? "me" : "home" }),
      redeemBack: () => Et(h.from || "me"),
      redeemGo: () => {
        const t = (h.code || "").replace(/ /g, "");
        if (t.length < 16) return;
        if (
          ((u.used = u.used || []),
          !/^[2-9A-HJKMNP-Z]{16}$/.test(t) || u.used.includes(t))
        )
          return ((h.err = "卡密无效或已被使用"), Vt());
        (u.used.push(t),
          y("储值卡兑换", `卡密尾号 ${t.slice(-4)}`, 1e3),
          (h.code = ""),
          (h.err = ""),
          Ht("redeemOk", { amt: 1e3 }));
      },
      ledger: () => Et("ledger"),
      lf: (t) => {
        ((h.f = t.v), Vt());
      },
      meBack: () => Et("me"),
      rtab: (t) => {
        ((h.tab = t.v), Vt());
      },
      rf: (t) => {
        ((h.f = t.v), Vt());
      },
      role: (t) => {
        ((h.role = t.v), Vt());
      },
      recDetail: (t) => Et("rec", { i: +t.i }),
      recsBack: () => Et("recs"),
      profile: () => Ht("profile", { name: "", ava: u.ava, sex: u.sex }),
      pickSex: (t) => {
        ((A.sex = t.v), Vt());
      },
      pickAva: (t) => {
        ((A.ava = /^c:/.test(t.i) ? t.i : +t.i), Vt());
      },
      saveProfile: () => {
        const t = (A.name || "").trim();
        if (t) {
          if (!/^[一-龥A-Za-z0-9]+$/.test(t))
            return ((A.err = "昵称仅支持汉字、字母、数字"), Vt());
          if (t.length > 10) return ((A.err = "昵称最多 10 个字符"), Vt());
          if (f.some((s) => s[0] === t) && t !== u.name)
            return ((A.err = "昵称已被占用，请更换"), Vt());
          ((u.name = t), u.room && (u.room.seats[0].name = t));
        }
        ((u.ava = A.ava),
          (u.sex = "f" === A.sex ? "f" : "m"),
          u.room && (u.room.seats[0].ava = u.ava),
          (A = null),
          Vt(),
          Rt("已保存"));
      },
      copyId: () => Rt("已复制"),
      share: () => Rt("已调起分享"),
      agree: () => Ht("agree"),
      kf: () => Rt("已复制客服号 qipai_kf01"),
      lane: (t, s) => {
        const e = u.room.g,
          n = t.k,
          a = "head" === n ? 3 : 5;
        if (!e.done[0] && null !== e.pick) {
          if (e.arr[n].length >= a) return Rt("该道已摆满");
          (e.arr[n].push(e.pick),
            __sx(__rn("sss_place", 2)),
            e.arr[n].sort((t, s) => Z(s) - Z(t) || s - t),
            (e.pick = null),
            Vt());
        }
      },
      pick: (t) => {
        const s = u.room.g;
        s.done[0] || (__qsx(s), (s.pick = s.pick === +t.c ? null : +t.c), Vt());
      },
      unplace: (t) => {
        const s = u.room.g,
          e = +t.c;
        s.done[0] ||
          (["head", "mid", "tail"].forEach(
            (t) => (s.arr[t] = s.arr[t].filter((t) => t !== e)),
          ),
          (s.pick = null),
          Vt());
      },
      rec: (t) => {
        const s = u.room.g,
          e = s.recs[+t.i];
        ((s.arr = {
          head: e.head.slice(),
          mid: e.mid.slice(),
          tail: e.tail.slice(),
        }),
          (s.pick = null),
          Vt());
      },
      reset: () => {
        const t = u.room.g;
        ((t.arr = { head: [], mid: [], tail: [] }), (t.pick = null), Vt());
      },
      sssOk: () => {
        const t = u.room,
          s = t.g;
        if (s.arr.head.length + s.arr.mid.length + s.arr.tail.length < 13)
          return Rt("三道摆满后方可确认");
        k.sss.submit(t, 0, s.arr) ||
          (__sx("invalid"), Rt("牌型倒水，请调整后提交"));
      },
      sssDone: () => k.sss.finish(u.room),
      void: (t) => {
        const s = u.room,
          e = s.g;
        "void" === e.ph &&
          ((v = null),
          (e.void[0] = +t.v),
          (e.ph = "play"),
          k.mj.draw(s, e.turn));
      },
      mjSel: (t) => {
        const s = u.room,
          e = s.g,
          n = +t.k,
          a = +t.i;
        if (!(
          0 !== e.turn ||
          0 !== e.need ||
          "play" !== e.ph ||
          (e.ask && e.ask.pending)
        ))
          return e.sc &&
            ut(n) !== e.void[0] &&
            e.hands[0].some((t) => ut(t) === e.void[0])
            ? Rt(`须先打完缺门牌（${pt[e.void[0]]}）`)
            : __mjtap(e, n, a, t.f, u)
              ? void k.mj.discard(s, 0, n)
              : void Vt();
      },
      mjHu: () => {
        const t = u.room,
          s = t.g;
        s.ask &&
          s.ask.hu &&
          (s.ask.pending
            ? k.mj.resolve(t, s.ask.rons, -1)
            : k.mj.hu(t, [0], -1, null));
      },
      mjGang: (t) => {
        const s = u.room,
          e = s.g,
          n = e.ask && e.ask.gang && e.ask.gang[+t.i || 0];
        n &&
          ((v = null),
          e.ask.pending
            ? k.mj.resolve(s, [], 0, "kong")
            : k.mj.kong(s, 0, n.k, n.type));
      },
      swSel: (t) => {
        const s = u.room.g,
          e = s.swap,
          n = +t.i,
          a = +t.k;
        if ("swap" !== s.ph || e.pick[0]) return;
        const l = s.hands[0],
          o = e.sel.indexOf(n);
        if (o >= 0) e.sel.splice(o, 1);
        else {
          if (l.filter((t) => ut(t) === ut(a)).length < 3)
            return Rt(`${pt[ut(a)]}不足 3 张，不可选择该门`);
          if (e.sel.length && ut(l[e.sel[0]]) !== ut(a))
            return Rt(`已选${pt[ut(l[e.sel[0]])]}子，请选同门牌`);
          if (e.sel.length >= 3) return Rt("已选满 3 张，点击已选牌可取消");
          e.sel.push(n);
        }
        Vt();
      },
      swOk: () => {
        const t = u.room,
          s = t.g,
          e = s.swap;
        if ("swap" === s.ph && !e.pick[0])
          return 3 !== e.sel.length
            ? Rt("请选满 3 张同门牌")
            : void k.mj.swapPick(
                t,
                0,
                e.sel.map((t) => s.hands[0][t]),
              );
      },
      mjPong: () => {
        const t = u.room,
          s = t.g;
        s.ask && s.ask.pong && ((v = null), k.mj.resolve(t, [], 0, "me"));
      },
      mjPass: () => {
        const t = u.room,
          s = t.g;
        if (!s.ask || !s.ask.pending) return;
        v = null;
        const e = s.ask.rons.filter((t) => 0 !== t),
          n = s.ask.pongSeat;
        (s.ask.hu && (s.passHu[0] = !0),
          s.ask.pong && (s.passPong[0] = s.last.k),
          k.mj.resolve(t, e, 0 === n ? -1 : n, !0));
      },
    }),
    s)
  ) {
    !(function () {
      (document.addEventListener(
        "pointerdown",
        () => {
          (Bs(),
            (function () {
              if (!Ls && "undefined" != typeof speechSynthesis) {
                Ls = !0;
                try {
                  ($s(), (speechSynthesis.onvoiceschanged = $s));
                  const t = new SpeechSynthesisUtterance(" ");
                  ((t.volume = 0), speechSynthesis.speak(t));
                } catch (t) {}
              }
            })());
        },
        !0,
      ),
        document.addEventListener(
          "click",
          (t) => {
            const s = t.target.closest && t.target.closest("[data-a]");
            if (!s) return;
            const e = (__act = s.dataset.a);
            ["sel", "pick", "mjSel", "lane", "unplace"].includes(e)
              ? Xs.sel()
              : "play" !== e && "pass" !== e && "bid" !== e && Xs.tap();
          },
          !0,
        ));
      const t = qt.play;
      qt.play = () => {
        const s = u.room,
          e = s.g,
          n = e.hands[0].length,
          a = e.sel.length;
        (t(),
          u.room === s &&
            s.g === e &&
            a &&
            e.hands[0].length === n &&
            "play" === e.ph &&
            !e.choose &&
            (Dt("shake"), Xs.err(), Ds(40), Vt()));
      };
      const s = qt.iReady;
      s && (qt.iReady = (...t) => (Xs.ready(), s(...t)));
      let e = null,
        n = 0;
      (document.addEventListener("pointerdown", (t) => {
        const s =
          t.target.closest && t.target.closest(".mjhand .mj[data-a=mjSel]");
        s &&
          ((e = {
            t: s,
            y: t.clientY,
            id: t.pointerId,
            k: +s.dataset.k,
            i: +s.dataset.i,
          }),
          (e.lp = setTimeout(
            ((p) => () => {
              const g = u.room && u.room.g;
              e !== p ||
                p.go ||
                p.t.classList.contains("dim") ||
                !g ||
                0 !== g.turn ||
                0 !== g.need ||
                "play" !== g.ph ||
                (g.ask && g.ask.pending) ||
                ((p.held = !0),
                (g.__raise = !1),
                (g.sel = p.i),
                (g.selK = p.k),
                Vt());
            })(e),
            350,
          )));
      }),
        document.addEventListener(
          "pointermove",
          (t) => {
            if (!e || t.pointerId !== e.id) return;
            if (e.held) return;
            const s =
                document.getElementById("stage").getBoundingClientRect().width /
                  390 || 1,
              n = Math.min(0, (t.clientY - e.y) / s);
            n < -4 &&
              (clearTimeout(e.lp),
              (e.t.style.transition = "none"),
              (e.t.style.transform = `translateY(${Math.max(-60, n)}px)`),
              (e.t.style.zIndex = 5),
              (e.go = n < -24),
              e.t.classList.toggle("go", e.go),
              t.preventDefault());
          },
          { passive: !1 },
        ));
      const a = (t) => {
        if (!e || (t && t.pointerId !== e.id)) return;
        const s = e;
        if (
          ((e = null),
          clearTimeout(s.lp),
          s.t.style.transform && (n = Date.now() + 500),
          s.held)
        ) {
          n = Date.now() + 80;
          const g = u.room && u.room.g;
          g &&
            g.sel === s.i &&
            ((g.sel = null), (s.go && "pointerup" === t.type) || Vt());
        }
        if (s.go && "pointerup" === t.type) {
          const t = u.room && u.room.g;
          if (!t) return;
          qt.mjSel({ k: s.k, i: s.i, f: 1 });
        } else
          s.t.style.transform &&
            ((s.t.style.transition = ""),
            (s.t.style.transform = ""),
            (s.t.style.zIndex = ""),
            s.t.classList.remove("go"));
      };
      (document.addEventListener("pointerup", a),
        document.addEventListener("pointercancel", a),
        document.addEventListener(
          "click",
          (t) => {
            Date.now() < n &&
              t.target.closest &&
              t.target.closest(".mjhand .mj") &&
              ((n = 0), t.stopPropagation(), t.preventDefault());
          },
          !0,
        ));
    })();
    const s = document.documentElement.style;
    (Object.keys(t).forEach((e) => s.setProperty("--" + e, `url(${t[e]})`)),
      s.setProperty("--ic", `url(${t.icons})`));
    let e = null,
      n = 0;
    const a = ".hand .pk[data-a=sel]",
      l = (t) => parseFloat(t.style.left),
      o = (t) => parseFloat(t.style.top),
      r = (t, s) => {
        const e = document.elementFromPoint(t, s);
        return e && e.closest(a);
      },
      i = (t) => {
        const s = Math.min(l(t.a), l(t.b)),
          e = Math.max(l(t.a), l(t.b)),
          n = [o(t.a), o(t.b)];
        return [...document.querySelectorAll(a)].filter(
          (t) => n.includes(o(t)) && l(t) >= s && l(t) <= e,
        );
      },
      d = () =>
        document
          .querySelectorAll(".hand .pk.drag")
          .forEach((t) => t.classList.remove("drag"));
    (document.addEventListener("pointerdown", (t) => {
      const s = t.target.closest && t.target.closest(a);
      !s ||
        ("mouse" === t.pointerType && 0 !== t.button) ||
        ((e = { a: s, b: s, moved: !1, id: t.pointerId }),
        s.classList.add("drag"));
    }),
      document.addEventListener(
        "pointermove",
        (t) => {
          if (!e || t.pointerId !== e.id) return;
          const s = r(t.clientX, t.clientY);
          if (s && s !== e.b) {
            ((e.b = s), (e.moved = !0));
            const t = i(e);
            (document.querySelectorAll(".hand .pk.drag").forEach((s) => {
              t.includes(s) || s.classList.remove("drag");
            }),
              t.forEach((t) => t.classList.add("drag")));
          }
          e.moved && t.preventDefault();
        },
        { passive: !1 },
      ),
      document.addEventListener("pointerup", (t) => {
        if (!e || t.pointerId !== e.id) return;
        const s = e;
        e = null;
        const a = u.room && u.room.g;
        if (((n = Date.now() + 600), !a || !a.sel)) return d();
        ((s.moved ? i(s) : [s.a]).forEach((t) => {
          const s = +t.dataset.c,
            e = a.sel.indexOf(s);
          e >= 0 ? a.sel.splice(e, 1) : a.sel.push(s);
        }),
          Vt());
      }),
      document.addEventListener("pointercancel", () => {
        ((e = null), d());
      }),
      document.addEventListener(
        "click",
        (t) => {
          Date.now() < n &&
            t.target.closest &&
            t.target.closest(a) &&
            ((n = 0), t.stopPropagation(), t.preventDefault());
        },
        !0,
      ),
      document.addEventListener("click", (t) => {
        const s = t.target.closest("[data-a]");
        if (!s || !s.dataset.a) return void (__blank(t, u.room) && Vt());
        const e = qt[s.dataset.a];
        e && (t.stopPropagation(), e(s.dataset, s));
      }),
      document.addEventListener("input", (t) => {
        const s = t.target.dataset.m;
        s &&
          ("code" !== s ||
            A ||
            (t.target.value = t.target.value
              .toUpperCase()
              .replace(/[^0-9A-Z]/g, "")
              .slice(0, 16)
              .replace(/(.{4})(?=.)/g, "$1 ")),
          ("code" !== s || A || (h.err = ""), ((A || h)[s] = t.target.value)));
      }));
    const c = () => {
      const t = Math.min(innerWidth / 390, innerHeight / 844, 1.6),
        s = document.getElementById("stage");
      ((s.style.transform = `scale(${t})`),
        (s.style.left = (innerWidth - 390 * t) / 2 + "px"),
        (s.style.top = (innerHeight - 844 * t) / 2 + "px"));
    };
    (addEventListener("resize", c), c(), setInterval(Kt, 250), Vt());
  }
  const re = (t) =>
      f.filter((s) => s[0] !== u.name && !t.seats.some((t) => t.name === s[0])),
    ie = (t) => {
      try {
        s && void 0 !== Xs && t();
      } catch (t) {}
    },
    de = "qipai-demo-v2",
    ce = [
      "dia",
      "name",
      "ava",
      "sex",
      "uid",
      "ledger",
      "recs",
      "sound",
      "vib",
      "mjLang",
      "mjSex",
      "used",
      "kicked",
      "custom",
      "customAt",
      "rng",
    ];
  let pe = 0;
  function fe() {
    if (s && !ue)
      try {
        const t = {};
        (ce.forEach((s) => (t[s] = u[s])),
          (t.ledger = (u.ledger || []).slice(0, 200)),
          (t.recs = (u.recs || []).slice(0, 60)),
          localStorage.setItem(de, JSON.stringify(t)));
      } catch (t) {}
  }
  const ue = s && (/[?&]fresh\b/.test(location.search) || !!window.__MO);
  function he() {
    !s || i || ue || (clearTimeout(pe), (pe = setTimeout(fe, 400)));
  }
  const Ae = (t) =>
    t.seats
      .map((t, s) => s)
      .filter(
        (s) =>
          s &&
          (t.seats[s].vac ||
            (!i &&
              (t.seats[s].joinT
                ? Date.now() - t.seats[s].joinT < 900
                : Date.now() - (t.resAt || 0) <
                  ((t, s) => 900 + 1300 * (s - 1))(0, s)))),
      );
  ((qt.ready = () => {
    const t = u.room;
    if (!t || !t.res) return;
    const s = () => t.endAfter || t.round >= t.rules.rounds;
    function e() {
      if (u.room === t && t.res && !t.over && t.meReady) {
        if (Ae(t).length) return c(e, 300);
        (Vt(), c(n, 250));
      }
    }
    function n() {
      if (u.room === t && t.res && !t.over) {
        if (!s() && t.seats.some((t) => t.vac))
          return ((t.meReady = !0), c(e, 300));
        if (((A = null), (t.meReady = !1), t.endAfter)) return Q("提前结束");
        t.round >= t.rules.rounds ? Q("") : B();
      }
    }
    if (i || s()) return n();
    if (!t.meReady) {
      if (!Ae(t).length) return n();
      ((t.meReady = !0), ie(() => Xs.ready()), Vt(), c(e, 300));
    }
  }),
    (qt.earlyGo = () => {
      ((A = null), Q("提前结束"));
    }),
    (ks.early = () =>
      vs(
        "牌局结束",
        `${u.room.seats.some((t) => t.vac) ? "未补齐人数" : "有玩家未准备"}，按已完成的 ${u.room.hist.length} 局结算`,
        '<button class="btn" data-a="earlyGo">查看战绩</button>',
      )));
  let ve = 0;
  function me(t) {
    const s = u.room;
    if (!s || !s.started || s.over) return;
    const n = (A = {
      n: "vote",
      fresh: !0,
      by: t,
      votes: s.seats.map((s, e) => (e === t || s.gone || s.vac ? "yes" : "")),
      end: Date.now() + 6e4,
    });
    (Vt(),
      n.votes.every((t) => "yes" === t) &&
        setTimeout(() => {
          A === n &&
            (s.res
              ? ((A = null), Q("提前结束"))
              : ((s.endAfter = !0),
                (A = null),
                Vt(),
                Rt("全员同意，本局结束后解散")));
        }, 750),
      s.seats.forEach((s, a) => {
        a === t ||
          0 === a ||
          s.gone ||
          s.vac ||
          setTimeout(
            () => {
              A === n && be(a, Math.random() < 0.88);
            },
            900 + e(2200),
          );
      }),
      clearInterval(ve),
      (ve = setInterval(() => {
        if (A !== n) return clearInterval(ve);
        const s = document.getElementById("vcd"),
          e = Math.max(0, Math.ceil((n.end - Date.now()) / 1e3));
        (s && (s.textContent = e), e || 0 === t || n.votes[0] || be(0, !1));
      }, 500)));
  }
  function be(t, s) {
    const e = u.room,
      n = A;
    if (!e || !n || "vote" !== n.n || n.votes[t]) return;
    ((n.votes[t] = s ? "yes" : "no"),
      ie(() => (s ? Xs.ready() : Xs.pass())),
      Vt());
    const a = () => {
      ((A = e.res && !e.over ? { n: "round" } : null), Vt());
    };
    s
      ? n.votes.every((t) => "yes" === t) &&
        setTimeout(() => {
          A === n &&
            (e.res
              ? ((A = null), Q("提前结束"))
              : ((e.endAfter = !0), a(), Rt("全员同意，本局结束后解散")));
        }, 750)
      : setTimeout(() => {
          A === n &&
            (a(), Rt(`${0 === t ? "您" : e.seats[t].name}拒绝解散，牌局继续`));
        }, 650);
  }
  ((qt.dissolve = () => {
    const t = u.room;
    if (t) {
      if (!t.started) {
        const s = 0 === t.host;
        return (
          p(),
          (u.room = null),
          Et("home"),
          void Rt(s ? "房间已解散" : "已离开房间")
        );
      }
      if (((t.disBy = t.disBy || {}), t.disBy[t.round]))
        return (
          (A = t.res ? { n: "round" } : null),
          Vt(),
          Rt("本局已申请过解散")
        );
      if (t.endAfter)
        return (
          (A = t.res ? { n: "round" } : null),
          Vt(),
          Rt("已全员同意，本局结束后解散")
        );
      ((t.disBy[t.round] = !0), me(0));
    }
  }),
    (qt.voteYes = () => be(0, !0)),
    (qt.voteNo = () => be(0, !1)),
    (ks.vote = () => {
      const t = u.room,
        s = A,
        e = 0 === s.by,
        n = Math.max(0, Math.ceil((s.end - Date.now()) / 1e3)),
        a = !e && !s.votes[0];
      return (
        (t.res && !t.spec ? __rbg(ks.round, s) : "") +
        `<div class="mask d6 ${s.fresh ? "in" : ""}"></div><div class="dialog vdlg ${s.fresh ? "in" : ""}"><h3>${e ? "您" : __n6(t.seats[s.by].name)}申请解散房间</h3><p>${t.res ? "需全员同意，通过后立即结束" : t.hist.length ? "需全员同意，通过后打完本局结束" : "需全员同意，通过后取消本局并退房费"}</p><div class="vchips">${t.seats
          .map((t, e) => [t, e])
          .sort((a, b) => (b[1] === s.by) - (a[1] === s.by))
          .map(([t, e]) =>
            0 === e || t.vac
              ? ""
              : `<div class="${s.votes[e]}">${kt(t.ava, 24)}${t.gone ? "已退出" : "yes" === s.votes[e] ? "同意" : "no" === s.votes[e] ? "拒绝" : "未选择"}</div>`,
          )
          .join(
            "",
          )}</div>${a ? `<div class="dbtns"><button class="btn gry" data-a="voteNo">拒绝</button><button class="btn dng" data-a="voteYes">同意解散</button></div><p class="vtip">剩余 <em><span id="vcd">${n}</span> 秒</em>，超时视为拒绝</p>` : `<p class="vtip">${e ? "等待其他玩家表态" : "已表态，等待其他玩家"}，剩余 <em><span id="vcd">${n}</span> 秒</em></p>`}</div>`
      );
    }),
    (ks.askDissolve = () => {
      const t = u.room,
        s = t.started,
        e = 0 === t.host;
      return (
        (s && t.res && !t.spec ? __rbg(ks.round, A, 1) : "") +
        vs(
          s ? "申请解散房间？" : e ? "解散房间？" : "离开房间？",
          s
            ? t.hist.length
              ? t.res
                ? "需全员同意，通过后立即结束"
                : "需全员同意，通过后打完本局结束"
              : "需全员同意，通过后取消本局并退房费"
            : e
              ? "所有人将离开，房间关闭"
              : "离开后座位释放，可凭房号重新加入",
          `<button class="btn gry" data-a="closeO">取消</button><button class="btn dng" data-a="dissolve">${s ? "发起投票" : e ? "确认解散" : "离开"}</button>`,
        )
      );
    }),
    (ks.voidRound = () =>
      vs(
        "本局作废",
        "服务异常，本局不计分，牌局结束",
        `<button class="btn" data-a="voidGo">${u.room.hist.length ? "查看战绩" : "知道了"}</button>`,
      )),
    (qt.voidGo = () => {
      const t = u.room;
      ((A = null), t.hist.length ? Q("本局作废") : S());
    }));
  const ge = ks.menu;
  ((ks.menu = () => {
    const t = u.room;
    if (t.spec)
      return `<div class="mask ${A.fresh ? "in" : ""}" data-a="closeO" style="background:rgba(0,0,0,.6)"></div><div class="pop" style="height:140px"><button data-a="rules">${Pt("rule", 24)}本桌规则</button><hr><button data-a="specLeave">${Pt("home", 24)}返回大厅</button></div>`;
    if (t.started) return ge();
    const s = 0 === t.host,
      e = `<button data-a="snd">${ys}音效<span class="sw ${u.sound ? "on" : ""}"><i></i></span></button><button data-a="vib">${ws}震动<span class="sw ${u.vib ? "on" : ""}"><i></i></span></button>${__mvrow(t)}`;
    return `<div class="mask ${A.fresh ? "in" : ""}" data-a="closeO" style="background:rgba(0,0,0,.6)"></div><div class="pop" style="height:${(s ? 328 : 228) + ("mj" === t.game ? 50 : 0)}px"><button data-a="rules">${Pt("rule", 24)}本桌规则</button>${s ? '<button data-a="members" data-m="trans"><svg class="mi" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5l4.2 3.6L12 6l3.8 6.1L20 8.5 18.6 18H5.4z"/></svg>转让房主</button><button class="red" data-a="members" data-m="kick"><svg class="mi" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.5" cy="8.5" r="3.5"/><path d="M3.5 19.5c0-3.3 2.7-5.5 6-5.5 1.6 0 3 .5 4.1 1.3M16 17h5"/></svg>移出成员</button>' : ""}${e}<hr><button class="red" data-a="askDissolve">${s ? xs : '<svg class="mi" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H10M15 8l4 4-4 4M19 12H10"/></svg>'}${s ? "解散房间" : "离开房间"}</button></div>`;
  }),
    (qt.members = (t) => Ht("members", { mode: t.m })),
    (ks.members = () => {
      const t = u.room,
        s = "kick" === A.mode,
        e = t.seats
          .map((t, s) => ({ s: t, i: s }))
          .filter((t) => t.i && t.s.in);
      return As(
        s ? "移出成员" : "转让房主",
        e.length
          ? `<div class="card mlist" style="left:16px;top:66px;width:358px">${e.map((t) => `<div>${kt(t.s.ava, 40)}<b>${t.s.name}</b><button class="${s ? "red" : ""}" data-a="${s ? "kickGo" : "transGo"}" data-i="${t.i}">${s ? "移出房间" : "转让房主"}</button></div>`).join("")}</div><p class="mhint ${s ? "red" : ""}" style="top:${66 + 72 * e.length + 14}px">${s ? "请核对头像和昵称，避免移错好友" : "对方将接替你管理这个房间"}</p>`
          : '<p class="tip abs" style="left:0;right:0;top:130px">房间内暂无其他成员</p>',
        Math.max(300, 66 + 72 * e.length + 64),
      );
    }),
    (qt.transGo = (t) => {
      const s = u.room,
        e = +t.i,
        n = s.seats[e];
      n &&
        n.in &&
        ((s.host = e),
        (n.ready = !0),
        (s.seats[0].ready = !1),
        (A = null),
        Vt(),
        Rt(`房主已转让给${n.name}`));
    }),
    (qt.kickGo = (t) => {
      const s = u.room,
        n = +t.i,
        a = s.seats[n];
      if (!a || !a.in) return;
      const l = a.name;
      ((a.in = !1),
        (a.ready = !1),
        (a.off = 0),
        (A = null),
        Vt(),
        Rt(`已将${l}移出房间`),
        c(() => {
          if (u.room !== s || s.started || a.in) return;
          const t = re(s).filter((t) => t[0] !== l),
            o = t[e(t.length)] || [l, a.ava];
          ((a.name = o[0]),
            (a.ava = o[1]),
            (a.in = !0),
            ie(() => {
              (Dt("in" + n), Xs.tap());
            }),
            Vt(),
            c(() => {
              u.room !== s ||
                s.started ||
                ((a.ready = !0),
                ie(() => {
                  (Dt("rd" + n), Xs.ready());
                }),
                Vt());
            }, 700));
        }, 2600));
    }),
    (qt.iReady = () => {
      const t = u.room;
      if (!t || t.seats[0].ready) return;
      ((t.seats[0].ready = !0), ie(() => Xs.ready()), Vt());
      const s = () => {
        u.room !== t ||
          t.started ||
          (t.seats.every((s, e) => s.in && !s.off && (e === t.host || s.ready))
            ? I()
            : c(s, 800));
      };
      c(s, 1e3);
    }));
  const ye = () => u.room && !u.room.over;
  ks.inroom = () => {
    const t = u.room;
    return (
      (() => {
        if (!A || !A.kp) return "";
        const q = A.fresh;
        A.fresh = !1;
        const k = ks.join();
        A.fresh = q;
        return k;
      })() +
      vs(
        "你有未结束的牌局",
        `房间 <b class="or">${t.code}</b>  ·  ${b[t.game]}  ·  ${t.started ? `第 ${t.round}/${t.rules.rounds} 局` : "等候中"}`,
        '<button class="btn gry" data-a="closeO">取消</button><button class="btn" data-a="backRoom">返回房间</button>',
        "info",
      )
    );
  };
  const we = () =>
    u.room && u.room.leaving && (Rt("上一场代打尚未结束，请稍后重试", !0), !0);
  qt.join = () => {
    if (!we())
      return ye()
        ? Ht("inroom", { kp: 1, code: "" })
        : void Ht("join", { code: "" });
  };
  const xe = qt.toCreate;
  ((qt.toCreate = (t) => {
    if (!we()) return ye() ? Ht("inroom") : void xe(t);
  }),
    (qt.key = (t) => {
      let s = A.code || "";
      ((A.err = ""),
        "C" === t.k
          ? (s = "")
          : "⌫" === t.k
            ? (s = s.slice(0, -1))
            : s.length < 6 && (s += t.k),
        (A.code = s),
        Vt(),
        6 === s.length &&
          c(() => {
            if (!A || "join" !== A.n || A.code !== s) return;
            if (u.away && s === u.away.code)
              return Ht("jback", { code: s, kp: 1 });
            if ("100001" === s)
              return (
                (A.err = "房间不存在，请核对房号"),
                ie(() => Xs.err()),
                Vt()
              );
            if ("100002" === s) return Ht("jfail", { k: "full", code: s });
            if ("100003" === s) return Ht("jfail", { k: "ended" });
            if ("100004" === s || (u.kicked || []).includes(s))
              return Ht("jfail", { k: "kicked" });
            if ("100005" === s)
              return (
                (window.__jEnd = Date.now() + 18e4),
                Ht("jmid", { code: s, kp: 1 })
              );
            const t = ["ddz", "mj", "dle", "sss"][e(4)],
              n =
                "mj" === t
                  ? ["gd", "sc"][e(2)]
                  : "ddz" === t
                    ? ["classic", "laizi"][e(2)]
                    : t,
              a = z(t, n, Wt(t, n), !1);
            ((a.code = s), Et("preview", { room: a }));
          }, 350));
    }),
    (ks.jfail = () =>
      ({
        full: () =>
          vs(
            "房间已满",
            "可以进入围观，本局不参与计分",
            '<button class="btn sec" data-a="closeO">返回</button><button class="btn" data-a="spectate">进入围观</button>',
          ),
        ended: () =>
          vs(
            "牌局已结束",
            "房间已结束或解散，无法再加入",
            '<button class="btn" data-a="closeO">知道了</button>',
          ),
        kicked: () =>
          vs(
            "无法再次加入",
            "你已被房主移出这个房间",
            '<button class="btn" data-a="closeO">知道了</button>',
          ),
        out: () =>
          vs(
            "您已被移出房间",
            "可返回大厅创建或加入其他房间",
            '<button class="btn" data-a="closeO">返回大厅</button>',
          ),
        gone: () =>
          vs(
            "房间已解散",
            A.auto ? "超过 30 分钟未开局，房间已自动解散" : "房主已解散房间",
            '<button class="btn" data-a="closeO">返回大厅</button>',
          ),
      })[A.k]()));
  const ke = qt.create;
  function ze(t) {
    (!1 !== u.net) !== t && ((u.net = t), Vt(), t && Rt("网络已恢复"));
  }
  ((qt.create = () => {
    if (u.failCreate) return ((u.failCreate = !1), Rt("创建失败，请稍后重试"));
    ke();
  }),
    (qt.spectate = () => {
      const t = (A && A.code) || "100002",
        s = ["ddz", "dle", "mj", "sss"][e(4)],
        n = "mj" === s ? ["gd", "sc"][e(2)] : "ddz" === s ? "classic" : s,
        a = Wt(s, n);
      ((a.rounds = 8), (a.spectate = !0));
      const l = z(s, n, a, !1),
        o = re(l),
        r = o[e(o.length)] || f[1];
      ((l.seats[0] = {
        name: r[0],
        ava: r[1],
        me: !1,
        ready: !0,
        in: !0,
        score: 0,
      }),
        (l.code = t),
        (l.spec = !0),
        (l.auto = !0),
        (l.started = !0),
        (l.t0 = Date.now()),
        (l.round = 2));
      const i = l.seats.length;
      ((l.hist = [0, 1].map(() => {
        const t = Array(i)
            .fill(0)
            .map(() => e(13) - 6),
          s = t.reduce((t, s) => t + s, 0);
        return ((t[0] -= s), t);
      })),
        l.hist.forEach((t) => t.forEach((t, s) => (l.seats[s].score += t))),
        (function (t) {
          (t.seats.forEach((t, s) => (t.pid = s)),
            (t.people = t.seats.slice()),
            (t.pidN = t.seats.length),
            (t.histWho = t.hist.map(() => t.seats.map((t) => t.pid))));
        })(l),
        (u.room = l),
        (A = null),
        (h = { n: "table" }),
        B(),
        Rt("围观中，仅可查看公开信息"));
    }),
    (qt.specLeave = () => {
      (p(), (u.room = null), Et("home"));
    }));
  const Pe = () =>
      !1 === u.net
        ? "table" === h.n
          ? '<div class="mask netm"></div><div class="netp">正在重连，暂不可操作</div>'
          : '<div class="netp lo"><i class="spin"></i>网络已断开，正在重连</div>'
        : "",
    Ie = {
      net: () => {
        (ze(!1), setTimeout(() => ze(!0), 3200));
      },
      createFail: () => {
        ((u.failCreate = !0), Rt("下一次创建房间将失败一次"));
      },
      offline: () => {
        const t = u.room;
        if (!t || t.started || 0 !== t.host)
          return Rt("请先创建房间并停留在等候房");
        const s = t.seats.filter((t, s) => s && t.in);
        if (!s.length) return Rt("请等待成员加入后重试");
        const n = s[e(s.length)];
        ((n.off = Date.now() + 6e4), Vt());
        const a = setInterval(() => {
          if (u.room !== t || !n.off) return clearInterval(a);
          Vt();
        }, 1e3);
        setTimeout(() => {
          u.room === t &&
            n.off &&
            ((n.off = 0), Vt(), Rt(`${n.name}已重新连接`));
        }, 9e3);
      },
      kicked: () => {
        const t = u.room;
        if (!t || t.started || 0 === t.host)
          return Rt("请先加入他人房间并停留在等候房");
        ((u.kicked = (u.kicked || []).concat([t.code])),
          p(),
          (u.room = null),
          Et("home"),
          Ht("jfail", { k: "out" }));
      },
      gone: () => {
        const t = u.room;
        if (!t || t.started || 0 === t.host)
          return Rt("请先加入他人房间并停留在等候房");
        (p(), (u.room = null), Et("home"), Ht("jfail", { k: "gone" }));
      },
      botVote: () => {
        const t = u.room;
        if (!t || !t.started || t.over || t.spec)
          return Rt("请在牌局进行中触发");
        if (t.endAfter) return Rt("本场已同意解散");
        const s = t.seats
          .map((t, s) => s)
          .filter((s) => s && !t.seats[s].gone && !t.seats[s].vac);
        if (!s.length) return Rt("暂无可发起解散的玩家");
        (Et("table"), me(s[e(s.length)]));
      },
      voidRound: () => {
        const t = u.room;
        if (!t || !t.started || t.over || t.spec || t.res)
          return Rt("请在出牌阶段触发");
        (p(), Et("table"), Ht("voidRound"));
      },
      sssTie: () => {
        const room = u.room;
        if (
          !room ||
          "sss" !== room.game ||
          !room.started ||
          room.over ||
          room.spec ||
          !room.g ||
          "arrange" !== room.g.ph ||
          2 !== room.g.hands.length
        )
          return Rt("请在十三支两人局摆牌时触发");
        if (room.g.done[0]) return Rt("请在提交摆牌前触发");
        (Et("table"), __sssTie(room, k.sss, F, Vt, Rt));
      },
      mjMulti: () => {
        const room = u.room;
        if (!room || "mj" !== room.game || !room.started || room.over)
          return Rt("请在麻将牌桌里触发");
        Et("table");
        __pre("mj");
        __mx("win_multi", 0, 0.53);
        [1, 2, 3].forEach((seat) =>
          __mjv(seat % room.seats.length || 1, "vo_mj_hu", !0, 0.014),
        );
        setTimeout(() => __mjv(0, "vo_mj_wan_3", !1), 300);
        Rt("试听：三家依次报「胡」，之后的报牌排在后面");
      },
      recFail: () => {
        ((u.recFail = !0), Et("recs", { tab: "list" }));
      },
      reset: () => {
        try {
          localStorage.removeItem(de);
        } catch (t) {}
        location.reload();
      },
    };
  function Be(t) {
    const s = t.dataset.sl,
      e = +t.value,
      n = t.parentNode;
    ((h.rules[s] = e),
      t.style.setProperty("--p", ((e - t.min) / (t.max - t.min)) * 100 + "%"));
    const a = n.querySelector("b");
    (a && (a.textContent = e + (t.dataset.u || "")),
      n
        .querySelectorAll(".tk i")
        .forEach(
          (s, n) => (s.className = +t.min + n * +t.step <= e ? "on" : ""),
        ));
  }
  if (
    ((qt.guide = () => {
      const t = A && "guide" !== A.n ? A : null;
      ((A = { n: "guide", fresh: !0, prev: t }), Vt());
    }),
    (qt.guideX = () => {
      const t = A && A.prev;
      ((A = t && u.room ? Object.assign(t, { fresh: !1 }) : null), Vt());
    }),
    (qt.demo = (t) => {
      ((A = null), Vt(), Ie[t.k]());
    }),
    (qt.recRetry = () => {
      ((u.recFail = !1), Vt());
    }),
    (ks.guide = () => {
      const t = (t, s, e) =>
        `<button data-a="demo" data-k="${t}"><b>${s}</b><span>${e}</span>${Pt("arrow", 14)}</button>`;
      return `<div class="mask ${A.fresh ? "in" : ""}" data-a="guideX" style="z-index:40"></div><div class="sheet gsheet ${A.fresh ? "in" : ""}" style="height:640px;z-index:41"><h3 class="sht">演示指南</h3><button class="shx" data-a="guideX">${Pt("close", 24)}</button><div class="gscroll">\n  <p class="gt">对手由电脑扮演；钻石、战绩、资料保存在这台设备的浏览器里，进行中的牌局刷新后不保留。</p>\n  <h4>用房号进房</h4><div class="gk"><div><b>任意 6 位</b><span>进一个好友的房间</span></div><div><b>100001</b><span>房号不存在</span></div><div><b>100002</b><span>房间已满，可进入围观</span></div><div><b>100003</b><span>牌局已结束</span></div><div><b>100004</b><span>已被房主移出</span></div><div><b>100005</b><span>牌局中有空位，补位入座</span></div><div><b>原房号</b><span>中途退出后 60 秒内输入可返回牌局（首页亦有入口）</span></div></div>\n  <h4>储值卡</h4><div class="gk"><div><b>任意 16 位字母数字</b><span>兑换成功，同一卡密限用 1 次</span></div></div>\n  <h4>触发异常状态</h4><div class="gl">${t("net", "模拟断网 3 秒", "大厅和牌桌的重连提示")}${t("createFail", "下一次建房失败", "建房页轻提示，规则保留")}${t("offline", "好友掉线", "自己建房，在等候房触发")}${t("kicked", "我被房主移出", "加入他人房间后，在等候房触发")}${t("gone", "房主解散房间", "加入他人房间后，在等候房触发")}${t("botVote", "对手申请解散", "在牌桌里触发，弹出投票")}${t("botLeave", "好友中途退出", "牌桌里触发：本局代打，局间有人补位；围观时触发，可点击空位入座")}${t("noFill", "退出后无人补位", "同上，10 秒未补齐按已完成局数结算")}${t("voidRound", "本局作废", "在牌桌里触发，牌局到此结束")}${t("recFail", "战绩加载失败", "跳到战绩页并显示重试")}${t("sssTie", "十三支同值打平", "在十三支两人局摆牌时触发：双方改发六对半")}
${t("mjMulti", "一炮多响语音", "在麻将牌桌里触发：三家依次报「胡」，互不打断")}</div>\n  <h4>数据</h4><div class="gl">${t("reset", "重置演示数据", "清空钻石、战绩和资料，恢复初始状态")}</div></div><div class="hbar dk" style="top:627px"></div></div>`;
    }),
    (qt.upAva = () => {
      const t = document.createElement("input");
      ((t.type = "file"),
        (t.accept = "image/jpeg,image/png,image/webp"),
        (t.onchange = () => {
          const s = t.files && t.files[0];
          if (!s) return;
          if (!/^image\/(jpeg|png|webp)$/.test(s.type))
            return Rt("仅支持 JPG、PNG、WebP 格式");
          if (s.size > 2097152) return Rt("图片大小不可超过 2MB");
          const e = new Image(),
            n = URL.createObjectURL(s);
          ((e.onload = () => {
            const t = document.createElement("canvas"),
              s = Math.min(e.width, e.height);
            ((t.width = t.height = 160),
              t
                .getContext("2d")
                .drawImage(
                  e,
                  (e.width - s) / 2,
                  (e.height - s) / 2,
                  s,
                  s,
                  0,
                  0,
                  160,
                  160,
                ),
              URL.revokeObjectURL(n),
              (u.custom = u.custom || []));
            let a = u.custom.length;
            (a >= 5
              ? ((a = (u.customAt || 0) % 5),
                (u.customAt = a + 1),
                (u.custom[a] = t.toDataURL("image/jpeg", 0.86)))
              : u.custom.push(t.toDataURL("image/jpeg", 0.86)),
              A && "profile" === A.n && (A.ava = "c:" + a),
              Vt());
          }),
            (e.onerror = () => Rt("图片无法读取，请更换")),
            (e.src = n));
        }),
        t.click());
    }),
    (ks.agree = () =>
      As(
        "用户协议与隐私政策",
        '<div class="gscroll" style="top:62px"><p class="gt">演示版没有接入正式文本。上线前由运营方提供《用户协议》和《隐私政策》的地址，点这一行直接打开对应页面。</p><h4>需要包含的要点</h4><p class="gt">1. 钻石只用于房费和快捷语音，与牌局输赢无关，不能兑换现金或实物。<br>2. 计分牌只记录牌局得分，不代表任何财产权益。<br>3. 充值由客服人工处理，储值卡由运营方发放。<br>4. 头像、昵称需遵守社区规范。</p></div>',
        420,
        "gsheet",
      )),
    s)
  ) {
    (!(function () {
      if (s && !ue)
        try {
          const t = JSON.parse(localStorage.getItem(de) || "null");
          (t &&
            "number" == typeof t.dia &&
            ce.forEach((s) => {
              void 0 !== t[s] && (u[s] = t[s]);
            }),
            (u.recs || []).forEach((t) => {
              t.pend && Ve(t);
            }));
        } catch (t) {}
    })(),
      window.addEventListener("offline", () => ze(!1)),
      window.addEventListener("online", () => ze(!0)),
      window.addEventListener("pagehide", fe),
      document.addEventListener("input", (t) => {
        t.target.dataset &&
          t.target.dataset.sl &&
          "create" === h.n &&
          (Be(t.target), ie(() => Xs.tap()));
      }),
      document.addEventListener("change", (t) => {
        t.target.dataset &&
          t.target.dataset.sl &&
          "create" === h.n &&
          (Be(t.target), Vt());
      }));
    const t = document.getElementById("stage"),
      e = document.createElement("button");
    ((e.id = "demoTab"),
      (e.textContent = "演示"),
      e.addEventListener("click", (t) => {
        (t.stopPropagation(), qt.guide());
      }),
      t.appendChild(e),
      Vt());
  }
  function je(t) {
    const s = t.people;
    if (
      !s ||
      (s.length === t.seats.length && s.every((s, e) => s === t.seats[e]))
    )
      return { seats: t.seats, hist: t.hist };
    const e = t.histWho || [];
    return {
      seats: s,
      hist: t.hist.map((t, n) =>
        s.map((s) => {
          const a = e[n] ? e[n].indexOf(s.pid) : -1;
          return a < 0 ? null : t[a];
        }),
      ),
    };
  }
  function Qe(t) {
    const s = t.map((t, s) => s).sort((s, e) => t[e].score - t[s].score);
    let e = 1;
    (t.forEach((t) => (t.rank = 0)),
      s.forEach((n, a) => {
        (a > 0 && t[n].score < t[s[a - 1]].score && (e = a + 1),
          (t[n].rank = e));
      }));
  }
  const Se = (t) => ({
    name: t.name,
    ava: t.ava,
    me: !!t.me,
    score: t.score,
    rank: t.rank,
    left: t.left || 0,
    from: t.from || 0,
  });
  function Xe(t, n) {
    const a = t.seats[n],
      l = t.seats.length;
    if (
      ((a.left = t.hist.length),
      (a.gone = !1),
      (t.seats[n] = {
        name: "",
        ava: 0,
        me: !1,
        in: !1,
        ready: !1,
        score: 0,
        vac: !0,
        pid: -1,
      }),
      t.host === n)
    )
      for (let s = 1; s < l; s++) {
        const e = (n + s) % l;
        if (!t.seats[e].vac) {
          ((t.host = e),
            c(() => {
              u.room !== t ||
                t.over ||
                Rt(
                  0 === e
                    ? "原房主已退出，您成为新房主"
                    : `原房主已退出，${__n6(t.seats[e].name)}成为新房主`,
                );
            }, 2100));
          break;
        }
      }
    t.noFill
      ? ((t.readyEnd = Date.now() + 1e4),
        c(() => {
          u.room === t &&
            t.res &&
            !t.over &&
            t.seats.some((t) => t.vac) &&
            ((A = { n: "early", fresh: !0 }), Vt());
        }, 1e4))
      : c(
          () =>
            (function (t, n) {
              if (u.room !== t || t.over || !t.res || !t.seats[n].vac) return;
              const a = t.people.map((t) => t.name),
                l = f.filter((t) => t[0] !== u.name && !a.includes(t[0])),
                o = l[e(l.length)] || ["新朋友", 3],
                r = {
                  name: o[0],
                  ava: o[1],
                  me: !1,
                  in: !0,
                  ready: !0,
                  score: 0,
                  pid: t.pidN++,
                  from: t.round + 1,
                  joinT: Date.now(),
                };
              ((t.seats[n] = r),
                t.people.push(r),
                ie(() => {
                  (Dt("in" + n), Xs.tap());
                }),
                Rt(`${r.name}已加入，从 0 分起计`),
                Vt(),
                s &&
                  setTimeout(() => {
                    u.room === t && t.res && (ie(() => Xs.ready()), Vt());
                  }, 950));
            })(t, n),
          t.spec ? 12e3 : 2600 + e(1400),
        );
  }
  function De(t) {
    const s = t.round >= t.rules.rounds || t.endAfter;
    t.seats.forEach((e, n) => {
      (delete e.joinT,
        e.gone && (s ? ((e.gone = !1), (e.left = t.hist.length)) : Xe(t, n)));
    });
  }
  const Me = 6e4,
    Te = () => ({
      name: "",
      ava: 0,
      me: !1,
      in: !1,
      ready: !1,
      score: 0,
      vac: !0,
      pid: -1,
    });
  function Ve(t) {
    if (!t.pend) return 0;
    const s = t.seats,
      n = s.map((t) => t.name),
      a = s.map((t, s) => s).filter((t) => !s[t].left);
    for (; a.length < t.n;) {
      const l = f.filter((t) => t[0] !== u.name && !n.includes(t[0])),
        o = l[e(l.length)] || ["新朋友", 3];
      (n.push(o[0]),
        s.push({
          name: o[0],
          ava: o[1],
          me: !1,
          score: 0,
          rank: 0,
          left: 0,
          from: t.hist.length + 1,
        }),
        t.hist.forEach((t) => t.push(null)),
        a.push(s.length - 1));
    }
    const l = t.hist
      .map((t) => t.filter((t) => null != t))
      .filter((s) => s.length === t.n);
    for (let n = t.hist.length; n < t.total && l.length; n++) {
      const n = l[e(l.length)].slice().sort(() => Math.random() - 0.5),
        o = s.map(() => null);
      (a.forEach((t, e) => {
        ((o[t] = n[e]), (s[t].score += n[e]));
      }),
        t.hist.push(o));
    }
    return (
      Qe(s),
      (t.done = t.hist.length),
      (t.pend = !1),
      s.find((t) => t.me).rank
    );
  }
  function Ye() {
    const t = u.away;
    if (!t) return;
    (clearTimeout(t.t), (u.away = null), (t.r.over = !0));
    const s = u.recs.find((s) => s.rid === t.rid && s.pend);
    if (!s) return;
    const e = Ve(s);
    (he(), Rt(`房间 ${t.code} 牌局已结束，最终排名第 ${e}`, !0), Vt());
  }
  function Ee(t) {
    const e = t.seats[0],
      n = t.round >= t.rules.rounds || !!t.endAfter,
      a = t.seats.length;
    ((e.left = t.hist.length), (t.leaving = !1), p(), u.away && Ye());
    const o = je(t);
    Qe(o.seats);
    const r = t.code + "-" + (t.t0 || 0),
      i = o.seats.indexOf(e),
      d = !n && t.hist.length > 0;
    if (
      (t.hist.length &&
        u.recs.unshift({
          ts: Date.now(),
          game: t.game,
          name: P(t),
          code: t.code,
          t: t.t,
          done: t.hist.length,
          total: t.rules.rounds,
          n: t.rules.players,
          host: void 0 !== t.paid ? !!t.paid : 0 === t.host,
          hn: t.payN || (t.seats[t.host] || {}).name,
          fee: t.fee,
          reason: "中途退出",
          pend: d,
          rid: r,
          mineN: o.hist.filter((t) => null !== t[i] && void 0 !== t[i]).length,
          seats: o.seats.map(Se),
          hist: o.hist.map((t) => t.slice()),
          rules: t.rules,
          tpl: t.tpl,
          stat: t.stat || {},
          dur: Math.max(
            1,
            Math.round((Date.now() - (t.t0 || Date.now())) / 6e4),
          ),
        }),
      d)
    ) {
      if (((t.seats[0] = Te()), 0 === t.host))
        for (let s = 1; s < a; s++)
          if (!t.seats[s].vac) {
            t.host = s;
            break;
          }
      ((t.meReady = !1),
        (u.away = {
          r: t,
          rid: r,
          code: t.code,
          t: s ? setTimeout(Ye, Me) : 0,
        }));
    } else t.over = !0;
    ((u.room = null),
      ("table" !== h.n && "wait" !== h.n && "final" !== h.n) ||
        ((h = { n: "home" }), (A = null)),
      he(),
      Vt(),
      Rt(
        t.hist.length
          ? d
            ? `已退出，当前 ${l(e.score)} 分`
            : `已退出，${l(e.score)} 分已计入战绩`
          : "已退出房间",
      ));
  }
  ((qt.backAsk = () => {
    u.away && Ht("jback", { code: u.away.code });
  }),
    (ks.jback = () => {
      const t = u.away;
      if (!t) return "";
      const s = t.r.people.find((t) => t.me);
      return (
        (() => {
          if (!A || !A.kp) return "";
          const q = A.fresh;
          A.fresh = !1;
          const k = ks.join();
          A.fresh = q;
          return k;
        })() +
        vs(
          "重新入座？",
          `累计分 ${l(s.score)} 保留，入座后点「准备」`,
          '<button class="btn gry" data-a="closeO">取消</button><button class="btn" data-a="joinBack">重新入座</button>',
          "info",
        )
      );
    }),
    (qt.joinBack = () => {
      const t = u.away;
      if (!t) return ((A = null), Vt(), Rt("牌局已结束或座位已被占用", !0));
      if (u.room && !u.room.over) return Ht("inroom");
      (clearTimeout(t.t), (u.away = null));
      const s = t.r,
        e = s.people.find((t) => t.me),
        n = u.recs.findIndex((s) => s.rid === t.rid && s.pend);
      (n >= 0 && u.recs.splice(n, 1),
        (e.left = 0),
        (e.back = s.round + 1),
        (e.ready = !1),
        (e.in = !0),
        (s.seats[0] = e),
        (s.over = !1),
        (s.auto = !1),
        (s.started = !1),
        (s.mid = !0),
        (s.backIn = !0),
        (s.res = null),
        (s.g = null),
        (u.room = s),
        (A = null),
        he(),
        Et("wait"),
        Rt(`已返回牌局，准备后开始第 ${s.round + 1} 局`));
    }),
    (qt.mjVoice = () => Ht("mjVoice")),
    (qt.mjLang = (arg) => {
      u.mjLang = "auto" === arg.v ? "" : arg.v;
      Vt();
      __mjpre();
    }),
    (qt.mjSex = (arg) => {
      u.mjSex = "auto" === arg.v ? "" : arg.v;
      Vt();
      __mjpre();
    }),
    (ks.mjVoice = () => {
      const room = u.room,
        lang = __mjLs.indexOf(u.mjLang) >= 0 ? u.mjLang : "auto",
        sex = "m" === u.mjSex || "f" === u.mjSex ? u.mjSex : "auto",
        opt = (act, val, cur, title, sub) =>
          `<button class="${val === cur ? "on" : ""}" data-a="${act}" data-v="${val}"><b>${title}</b>${sub ? `<span>${sub}</span>` : ""}</button>`;
      return `<div class="mask ${A.fresh ? "in" : ""}" data-a="closeO"></div><div class="sheet ${A.fresh ? "in" : ""}" style="height:440px"><h3 class="sht">报牌语音</h3><button class="shx" data-a="closeO">${Pt("close", 24)}</button><div class="mvs"><h5>语言<small>选择后立即生效</small></h5><div class="mvg">${opt("mjLang", "auto", lang, "跟随玩法", "本桌 · " + (room && "sc" === room.tpl ? "四川话" : "粤语"))}${opt("mjLang", "sichuan", lang, "四川话")}${opt("mjLang", "cantonese", lang, "粤语")}${opt("mjLang", "mandarin", lang, "普通话")}</div><h5>声音</h5><div class="mvg g3">${opt("mjSex", "auto", sex, "跟随性别", "按各玩家资料")}${opt("mjSex", "m", sex, "男声")}${opt("mjSex", "f", sex, "女声")}</div><p>仅影响你听到的报牌，换房后保留设置。<br>四川话的字牌、粤语的「胡」用普通话播报。</p></div><div class="hbar dk" style="top:427px"></div></div>`;
    }),
    (qt.sit = (t) => {
      /*sitfix*/ if ("preview" === h.n && h.room && !u.room)
        return ((u.room = h.room), void Et("wait"));
      const s = u.room;
      if (!s || !s.spec || !s.res || s.over) return;
      const e = +t.i;
      if (!s.seats[e] || !s.seats[e].vac) return Rt("该座位已被占用");
      Ht("sit", { i: e });
    }),
    (ks.sit = () =>
      (u.room && u.room.res && !u.room.over ? __rbg(ks.round, A, 1) : "") +
      vs(
        "入座该空位？",
        "下一局开始参与，从 0 分起计",
        '<button class="btn gry" data-a="closeO">继续围观</button><button class="btn" data-a="sitGo">确认入座</button>',
        "ok",
      )),
    (qt.sitGo = () => {
      const t = u.room,
        s = A && A.i;
      if (!t || !t.spec || !t.res || void 0 === s) return;
      if (!t.seats[s].vac)
        return ((A = { n: "round" }), Vt(), Rt("该座位已被占用"));
      if (0 !== s)
        return ((A = { n: "round" }), Vt(), Rt("演示版仅支持入座下方座位"));
      const e = {
        name: u.name,
        ava: u.ava,
        me: !0,
        in: !0,
        ready: !1,
        score: 0,
        pid: t.pidN++,
        from: t.round + 1,
      };
      ((t.seats[0] = e),
        t.people.push(e),
        (t.spec = !1),
        (t.auto = !1),
        (t.meReady = !1),
        (t.readyEnd = t.readyEnd || (t.resAt || Date.now()) + 18e4),
        c(
          () => {
            u.room === t &&
              t.res &&
              !t.over &&
              ((A = { n: "early", fresh: !0 }), Vt());
          },
          Math.max(0, t.readyEnd - Date.now()),
        ),
        (A = { n: "round" }),
        ie(() => {
          (Dt("in0"), Xs.ready());
        }),
        Rt(`已入座，准备后开始第 ${t.round + 1} 局`),
        Vt());
    }),
    (qt.askLeave = () => {
      const t = u.room;
      t && t.started && !t.over && !t.spec && Ht("askLeave");
    }),
    (ks.askLeave = () => {
      const t = u.room,
        s = !t.res,
        e = t.seats.length;
      let n = "";
      if (0 === t.host)
        for (let s = 1; s < e; s++)
          if (!t.seats[s].vac && !t.seats[s].gone) {
            n = t.seats[s].name;
            break;
          }
      return vs(
        "退出房间？",
        s
          ? n
            ? `本局系统代打，结算后让出座位，房主移交给${__n6(n)}`
            : "本局系统代打，结算后让出座位"
          : n
            ? `房主移交给${__n6(n)}，座位空缺期间可返回`
            : "座位空缺期间可返回，分数继续累计",
        '<button class="btn gry" data-a="closeO">留在牌局</button><button class="btn dng" data-a="leaveGo">确认退出</button>',
      );
    }),
    (qt.leaveGo = () => {
      const t = u.room;
      if (t && t.started && !t.over && !t.spec) {
        if (((A = null), t.res)) return Ee(t);
        (Rt("已退出，本局由系统代打"),
          (t.auto = !0),
          (t.leaving = !0),
          Et("home"),
          c(() => {
            u.room === t &&
              t.leaving &&
              ("sss" === t.game && t.g && "show" === t.g.ph
                ? k.sss.finish(t)
                : oe());
          }, 30),
          s &&
            setTimeout(() => {
              u.room === t && t.leaving && Ee(t);
            }, 2e4));
      }
    }),
    (qt.closeO = () => {
      const t = u.room;
      if (
        t &&
        t.res &&
        !t.over &&
        "table" === h.n &&
        A &&
        ("askLeave" === A.n || "askDissolve" === A.n || "sit" === A.n)
      )
        return ((A = { n: "round" }), Vt());
      Ut();
    }),
    (ks.jmid = () =>
      (() => {
        if (!A || !A.kp) return "";
        const q = A.fresh;
        A.fresh = !1;
        const k = ks.join();
        A.fresh = q;
        return k;
      })() +
      vs(
        "第 3/8 局还差 1 人",
        '从 0 分起计，入座后点「准备」<br>还剩 <em class="jcd">' +
          __jLeft() +
          "</em>",
        '<button class="btn gry" data-a="closeO">取消</button><button class="btn" data-a="joinMid">确认入座</button>',
        "info",
      )),
    (qt.joinMid = () => {
      const t = (A && A.code) || "100005",
        s = ["ddz", "mj", "dle", "sss"][e(4)],
        n = "mj" === s ? ["gd", "sc"][e(2)] : "ddz" === s ? "classic" : s,
        a = Wt(s, n);
      a.rounds = 8;
      const l = z(s, n, a, !1),
        o = l.seats.length,
        r = re(l),
        i = r[e(r.length)] || f[1],
        d = {
          name: i[0],
          ava: i[1],
          me: !1,
          in: !1,
          score: 0,
          pid: 90,
          left: 2,
        };
      ((l.code = t),
        (l.round = 2),
        (l.mid = !0),
        (l.readyEnd = window.__jEnd || Date.now() + 18e4),
        (l.hist = [0, 1].map(() => {
          const t = Array(o)
              .fill(0)
              .map(() => e(13) - 6),
            s = t.reduce((t, s) => t + s, 0);
          return ((t[0] -= s), t);
        })),
        (l.histWho = l.hist.map(() => l.seats.map((t, s) => (s ? t.pid : 90)))),
        l.hist.forEach((t) =>
          t.forEach((t, s) => ((s ? l.seats[s] : d).score += t)),
        ),
        (l.seats[0].from = 3),
        (l.people = [d].concat(l.seats.slice(1), [l.seats[0]])),
        (l.pidN = 91),
        (u.room = l),
        (A = null),
        Et("wait"),
        Rt("已入座，准备后开始第 3 局"));
    }));
  const He = (t) => () => {
    const s = u.room;
    if (!s || !s.started || s.over) return Rt("请在牌局进行中触发");
    const n = s.spec
      ? t
        ? []
        : [0].filter((t) => !s.seats[t].vac && !s.seats[t].gone)
      : s.seats
          .map((t, s) => s)
          .filter(
            (t) => t && !s.seats[t].vac && !s.seats[t].gone && !s.seats[t].left,
          );
    if (!n.length)
      return Rt(
        s.spec
          ? "围观时只能触发「好友中途退出」，且同时只留一个空位"
          : "其他玩家均已退出",
      );
    ((s.noFill = t),
      Et("table"),
      s.res && (A = { n: "round" }),
      (function (t, s) {
        const e = t.seats[s];
        !e ||
          e.me ||
          e.vac ||
          e.gone ||
          e.left ||
          (t.res && !t.over
            ? t.round >= t.rules.rounds || t.endAfter
              ? ((e.left = t.hist.length), Rt(`${e.name}已退出房间`))
              : (Rt(`${e.name}已退出，等待新玩家补位`), Xe(t, s))
            : ((e.gone = !0), Rt(`${e.name}已退出，本局由系统代打`)),
          ie(() => Xs.pass()),
          Vt());
      })(s, n[e(n.length)]));
  };
  ((Ie.botLeave = He(!1)),
    (Ie.noFill = He(!0)),
    s &&
      (() => {
        let t = 1,
          s = Date.now(),
          e = s;
        const n = Date.now.bind(Date),
          a = window.setTimeout.bind(window),
          l = window.clearTimeout.bind(window),
          o = new Set();
        ((Date.now = () => Math.round(e + (n() - s) * t)),
          (window.setTimeout = (s, e, ...n) => {
            const l = a(
              () => {
                (o.delete(l), s(...n));
              },
              (e || 0) / t,
            );
            return (o.add(l), l);
          }),
          (window.clearTimeout = (t) => {
            (o.delete(t), l(t));
          }));
        const r = (a) => {
            ((e = Date.now()), (s = n()), (t = a));
          },
          d = () => {
            (document.getAnimations &&
              document.getAnimations().forEach((s) => {
                s.playbackRate !== t && (s.playbackRate = t);
              }),
              requestAnimationFrame(d));
          };
        requestAnimationFrame(d);
        const c = (t) =>
            "BJ" === t
              ? 53
              : "SJ" === t
                ? 52
                : 4 * X.indexOf(t.slice(0, -1)) + D.indexOf(t.slice(-1)),
          f = (t) => t.split(" ").filter(Boolean).map(c),
          m = (t) =>
            t
              .split(" ")
              .filter(Boolean)
              .map((t) => {
                const s = "万筒条".indexOf(t[1]);
                return s >= 0
                  ? 9 * s + +t[0] - 1
                  : 27 + "东南西北中发白".indexOf(t);
              }),
          b = (t, s) => {
            const e = [];
            for (let n = 0; n < 52 && e.length < t; n++)
              s.includes(n) || e.push(n);
            return e;
          },
          g = () => {},
          y = (t, s) => setTimeout(s, t),
          w = () => p(),
          x = (t) => document.getElementById(t);
        function P(t, s, e, n) {
          const a = z(t, s, Object.assign(Wt(t, s), e), !0);
          return (
            (a.code = "038271"),
            n.forEach((t, s) => {
              a.seats[s + 1] &&
                ((a.seats[s + 1].name = t[0]), (a.seats[s + 1].ava = t[1]));
            }),
            a.seats.forEach((t) => {
              ((t.in = !0), (t.ready = !0));
            }),
            (u.room = a),
            a
          );
        }
        function B(t, s) {
          return (
            (u.dia = 1280 + t.fee),
            (h = { n: "wait" }),
            (i = !0),
            I(),
            (i = !1),
            p(),
            (x("toast").className = ""),
            Object.keys(Xt).forEach((t) => delete Xt[t]),
            (t.round = s),
            t.g
          );
        }
        const j = [
            ["柚子", 2],
            ["小满", 1],
          ],
          S = [
            ["大鹏", 7],
            ["小琳", 3],
            ["阿凯", 6],
          ];
        function M(t, s, e, n) {
          const a = P(
              "ddz",
              "classic",
              Object.assign({ rounds: 8, double: !0 }, n),
              j,
            ),
            l = B(a, 3);
          ((l.ph = "play"),
            (l.lord = 0),
            (l.best = 3),
            (l.bids = [3, 0, 0]),
            (l.mul = 2),
            (l.bottom = f("A♥ 8♠ 3♥")),
            (l.dbl = [1, 2, 1]),
            (l.dblDone = [!0, !0, !0]),
            (l.hands[0] = st(f(t))),
            (l.hands[1] = st(s ? f(s) : [])),
            (l.hands[2] = st(e ? f(e) : [])));
          const o = () => l.hands[0].concat(l.hands[1], l.hands[2]);
          return (
            s || (l.hands[1] = st(b(11, o()))),
            e || (l.hands[2] = st(b(9, o()))),
            (l.plays = [null, null, null]),
            (l.last = null),
            (l.lastSeat = 0),
            (l.turn = 0),
            (l.out = []),
            (l.cnt = [2, 1, 1]),
            (l.sel = []),
            (a.seats[0].score = 2),
            (a.seats[1].score = -1),
            (a.seats[2].score = -1),
            Jt(15, g),
            Vt(),
            [a, l]
          );
        }
        const T = "2♠ A♥ K♠ Q♦ J♣ 10♥ 8♠ 8♥ 7♣ 6♦ 5♠ 3♥ 3♣",
          V = (t, s) => {
            ((t.sel = f(s)), Xs.sel(), Vt());
          },
          Y = (t, s, e) => {
            (k.ddz.play(t, s, e ? f(e) : null),
              w(),
              0 === t.g.turn && "play" === t.g.ph && Jt(15, g));
          };
        function E(t, s, e, n = {}) {
          const a = P("mj", t, Object.assign({ rounds: 8 }, s), S),
            l = B(a, 2),
            o = "sc" === t ? 27 : 34,
            r = [],
            i = m(e).slice(),
            d = l.hands.length;
          for (let t = 0; t < o; t++) for (let s = 0; s < 4; s++) r.push(t);
          (i
            .concat(n.take ? m(n.take) : [])
            .forEach((t) => r.splice(r.indexOf(t), 1)),
            (l.hands[0] = k.mj.sort(l, i)));
          for (let t = 1; t < d; t++) {
            const s = [];
            for (let e = 0; e < 13; e++)
              s.push(r.splice((7 * e + 3 * t) % r.length, 1)[0]);
            l.hands[t] = k.mj.sort(l, s);
          }
          const c = l.hands.map((t, s) => {
              const e = [];
              for (let t = 0; t < 5; t++)
                e.push(r.splice((11 * t + 5 * s + 3) % r.length, 1)[0]);
              return e;
            }),
            p = [];
          for (; r.length;) p.push(r.splice((13 * p.length) % r.length, 1)[0]);
          return (
            (l.wall = p.slice(0, void 0 === n.wall ? 40 : n.wall)),
            (l.ph = "play"),
            (l.dealer = 0),
            (l.turn = 0),
            (l.need = -1),
            (l.drawn = null),
            (l.sel = null),
            (l.ask = null),
            (l.last = null),
            (l.swap = null),
            (l.melds = l.hands.map(() => [])),
            (l.mk = l.hands.map(() => [])),
            (l.river = c),
            a.seats.forEach((t, s) => (t.score = [4, -1, 2, -5][s])),
            [a, l]
          );
        }
        const H = (t) => m(t)[0],
          U = (t, s) => {
            (t.g.wall.push(H(s)), k.mj.draw(t, 0));
          };
        function C(t, s, e) {
          let n = document.querySelector(".mo-finger");
          n ||
            ((n = document.createElement("i")),
            (n.className = "mo-finger"),
            x("stage").appendChild(n));
          const a = x("stage").getBoundingClientRect(),
            l = a.width / 390 || 1;
          return (
            (n.style.left = (t - a.left) / l + "px"),
            (n.style.top = (s - a.top) / l + "px"),
            n.classList.toggle("dn", !!e),
            n
          );
        }
        const R = (t, s, e, n) =>
            (
              n ||
              document.elementFromPoint(s, e) ||
              document.body
            ).dispatchEvent(
              new PointerEvent(t, {
                bubbles: !0,
                cancelable: !0,
                pointerId: 7,
                pointerType: "touch",
                isPrimary: !0,
                clientX: s,
                clientY: e,
                button: 0,
              }),
            ),
          J = (t) => {
            const s = document.querySelector(`.hand .pk[data-c="${t}"]`);
            if (!s) return null;
            const e = s.getBoundingClientRect(),
              n = x("stage").getBoundingClientRect().width / 390 || 1;
            return { e: s, x: e.left + 9 * n, y: e.top + 0.55 * e.height };
          };
        function O(t) {
          const s = J(t);
          s &&
            (C(s.x, s.y, !0),
            R("pointerdown", s.x, s.y, s.e),
            y(90, () => {
              (R("pointerup", s.x, s.y), Xs.sel(), C(s.x, s.y, !1));
            }));
        }
        const K = "标准 cubic-bezier(.2,.8,.2,1)",
          Z = "回弹 cubic-bezier(.34,1.56,.64,1)",
          q = [
            {
              id: "deal",
              g: "斗地主",
              name: "发牌与理牌",
              len: 3200,
              dur: "每张 260ms，间隔 40ms；张数角标 200ms",
              ease: K,
              trig: "房主点开始，或上一局所有人准备完",
              desc: "等候房切到牌桌，17 张手牌从上方牌堆位置依次落下，落的过程从 0.45 倍放大到原大并转正；手牌一发出来就是理好的（大王、小王、2、A … 3）。两家对手的张数角标在 0.7s 后依次弹出。发牌 1.3s 内不做选牌位移，避免打架。",
              snd: "17 声连续发牌声，收尾一声「唰」",
              vo: "无",
              run() {
                (P("ddz", "classic", { rounds: 8 }, j),
                  (u.dia = 2e3),
                  Et("wait"),
                  y(600, () => I()));
              },
            },
            {
              id: "deal4",
              g: "斗地主",
              name: "四人场发牌（两副牌）",
              len: 3600,
              dur: "每张 220ms，4 张一组错开；底牌 8 张",
              ease: K,
              trig: "4 人斗地主开局",
              desc: "两副牌 108 张，每人 25 张、底牌 8 张。手牌分上下两排落下，上排先发、下排接着发；顶部底牌位是 8 张小牌背。三家对手分别在左、上、右。",
              snd: "25 声连续发牌声",
              vo: "无",
              run() {
                (P("ddz", "classic", { rounds: 8, players: 4 }, [
                  ["柚子", 2],
                  ["阿杰", 4],
                  ["小满", 1],
                ]),
                  (u.dia = 2e3),
                  Et("wait"),
                  y(600, () => I()));
              },
            },
            {
              id: "bid",
              g: "斗地主",
              name: "叫分定地主",
              len: 5200,
              dur: "叫分气泡 160ms；地主标 320ms；底牌翻开 300ms（每张错开 80ms）；底牌落入手牌 300ms",
              ease: Z,
              trig: "收到叫分消息、定地主消息",
              desc: "叫分结果在各自头像旁弹出。定地主后「地主」标从上方砸到头像上，顶部三张底牌依次翻开并提亮；0.64s 后底牌落进手牌相应位置，带一次高亮。轮到我时底部出现叫分按钮和 10 秒倒计时。",
              snd: "叫分只播人声，不再叠电子音；定地主三声翻牌 + 提示音",
              vo: "「一分」「二分」「三分」「不叫」，按所叫的分数念（录音）",
              run() {
                const t = P("ddz", "classic", { rounds: 8, double: !1 }, j),
                  s = B(t, 3);
                ((s.ph = "bid"),
                  (s.first = 1),
                  (s.turn = 1),
                  (s.bids = [null, null, null]),
                  (s.best = 0),
                  (s.bestSeat = -1),
                  (s.lord = -1),
                  (s.hands[0] = st(
                    f("BJ 2♠ 2♥ A♠ K♠ K♦ Q♠ J♣ J♦ 10♥ 9♥ 8♥ 7♣ 6♦ 5♠ 4♣ 3♣"),
                  )),
                  (s.bottom = st(f("SJ A♦ 9♠"))));
                const e = s.hands[0].concat(s.bottom);
                ((s.hands[1] = st(b(17, e))),
                  (s.hands[2] = st(b(17, e.concat(s.hands[1])))),
                  Vt(),
                  y(600, () => {
                    (k.ddz.bid(t, 1, 1), w());
                  }),
                  y(1500, () => {
                    (k.ddz.bid(t, 2, 0), w(), Jt(10, g), Vt());
                  }),
                  y(2900, () => {
                    (qt.bid({ v: 3 }), w(), Jt(20, g));
                  }));
              },
            },
            {
              id: "double",
              g: "斗地主",
              name: "加倍",
              len: 4200,
              dur: "按钮即时响应；结果标 160ms",
              ease: Z,
              trig: "定地主后进入加倍阶段，各家各选一次",
              desc: "底部出现「不加倍 / 加倍」。每家选完在头像旁亮出结果，全部选完后进入出牌，由地主先出。倍数在顶部信息条里实时更新。",
              snd: "加倍是两声金币音",
              vo: "「加倍」",
              run() {
                const [t, s] = M(T);
                ((s.ph = "double"),
                  (s.dbl = [1, 1, 1]),
                  (s.dblDone = [!1, !1, !1]),
                  (s.mul = 1),
                  Jt(10, g),
                  Vt(),
                  y(700, () => k.ddz.dbl(t, 1, !0)),
                  y(1600, () => k.ddz.dbl(t, 2, !1)),
                  y(2700, () => {
                    (qt.dbl({ v: 1 }), w(), Jt(20, g));
                  }));
              },
            },
            {
              id: "laizi",
              g: "斗地主",
              name: "癞子定点与选择打法",
              len: 7600,
              dur: "癞子提示 0.5s 后出现；打法条即时出现；出牌 330ms",
              ease: K,
              trig: "癞子玩法定地主后；出的牌里带癞子且有多种解释时",
              desc: "定地主 0.5s 后轻提示「本局癞子：8」，顶部信息条出现癞子标，手里的癞子牌带「癞」角标并排到最左。选了带癞子的牌点出牌时，如果有多种解释，底部弹出「选择打法」，点哪种就按哪种出；软炸、硬炸、纯癞子炸的倍数不同。",
              snd: "定癞子一声金币音；选牌轻「嗒」；顺子有上行琶音",
              vo: "「三分」「顺子」",
              run() {
                const t = B(P("ddz", "laizi", { rounds: 8, double: !1 }, j), 3);
                ((t.ph = "bid"),
                  (t.first = 0),
                  (t.turn = 0),
                  (t.bids = [null, null, null]),
                  (t.best = 0),
                  (t.bestSeat = -1),
                  (t.lord = -1),
                  (t.lz = -1),
                  (t.hands[0] = st(
                    f("2♠ A♥ K♠ Q♦ J♣ 10♥ 8♠ 8♥ 7♣ 6♦ 5♠ 5♦ 4♠ 4♥ 3♥ 3♣ 3♦"),
                  )),
                  (t.bottom = st(f("SJ K♦ 6♠"))));
                const s = t.hands[0].concat(t.bottom);
                ((t.hands[1] = st(b(17, s))),
                  (t.hands[2] = st(b(17, s.concat(t.hands[1])))),
                  Jt(10, g),
                  Vt(),
                  y(900, () => {
                    (qt.bid({ v: 3 }),
                      (t.lz = 5),
                      (t.hands[0] = st(t.hands[0], 5)),
                      w(),
                      Jt(20, g),
                      Vt());
                  }),
                  y(3600, () => V(t, "8♠ K♠ Q♦ J♣ 10♥")),
                  y(4500, () => qt.play()),
                  y(6200, () => {
                    (t.choose && qt.way({ i: 0 }), w());
                  }));
              },
            },
            {
              id: "sel",
              g: "斗地主",
              name: "点选与滑选",
              len: 4600,
              dur: "单张 110–120ms",
              ease: K,
              trig: "手指点牌，或按住横向划过多张牌",
              desc: "点一张牌上移 16，再点一次落回。按住横向划过时，划到的牌先变灰；松手后这些牌逐张切换选中状态。选牌在松手那一刻生效，不等点击事件，连续快速操作不丢牌。",
              snd: "轻「嗒」；不震动",
              vo: "无",
              run() {
                const [t, s] = M(T),
                  e = s.hands[0];
                (y(700, () => O(e[2])),
                  y(1400, () => O(e[2])),
                  y(2200, () =>
                    (function (t, s) {
                      const e = J(t),
                        n = J(s);
                      if (e && n) {
                        (C(e.x, e.y, !0), R("pointerdown", e.x, e.y, e.e));
                        for (let t = 1; t <= 8; t++)
                          y((900 * t) / 8, () => {
                            const s = e.x + ((n.x - e.x) * t) / 8;
                            (C(s, e.y, !0),
                              R("pointermove", s, e.y),
                              8 === t &&
                                y(120, () => {
                                  (R("pointerup", s, e.y),
                                    Xs.sel(),
                                    C(s, e.y, !1),
                                    y(500, () =>
                                      document
                                        .querySelectorAll(".mo-finger")
                                        .forEach((t) => t.remove()),
                                    ));
                                }));
                          });
                      }
                    })(e[3], e[8]),
                  ));
              },
            },
            {
              id: "play",
              g: "斗地主",
              name: "出牌",
              len: 4800,
              dur: "自己出牌 330ms（72% 处略放大到 1.05）；对手出牌 180ms；手牌合拢 200ms",
              ease: K,
              trig: "点出牌，或收到其他人的出牌消息",
              desc: "自己的牌从手牌原位置飞到出牌区并缩到 36×50，落下前有一次轻微过冲；手牌同时向中间合拢。对手的牌从头像方向缩放飞入各自的出牌区。出牌后轮转高亮移到下一家，倒计时重置。",
              snd: "出牌「啪」+ 落桌声；自己出牌轻震 10ms",
              vo: "首出报牌型；跟牌时单张、对子、三张报点数，其余牌型随机报「大你」「管上」「压死」；不出随机报一句",
              run() {
                const [t, s] = M(
                  T,
                  "J♦ J♥ 9♠ 9♦ 7♦ 6♣ 5♦ 4♠ 4♥",
                  "A♦ K♣ Q♥ 10♣ 9♣ 7♥ 6♥ 5♣ 4♦",
                );
                (y(600, () => V(s, "8♠ 8♥")),
                  y(1200, () => {
                    (qt.play(), w());
                  }),
                  y(2400, () => Y(t, 1, "J♦ J♥")),
                  y(3500, () => Y(t, 2, null)));
              },
            },
            {
              id: "voice",
              g: "斗地主",
              name: "报牌语音",
              len: 7600,
              dur: "跟出牌同时开始，语速 1.3 倍",
              ease: "—",
              trig: "任何人出牌、不出、剩 2 张或 1 张时",
              desc: "按牌型报：单张和对子报点数（「K」「对十」「三个七」），其余报牌型名（三带一、三带一对、顺子、连对、飞机、四带二、四带两对、炸弹、王炸）。按出牌玩家资料里的性别播男声或女声。跟随设置里的「音效」开关。页面同级的 audio 目录里有录音时播录音（资源键 vo_ddz_*，男女各一套，原速），没有时用浏览器语音合成。",
              snd: "出牌音照常播放，人声叠在上面",
              vo: "依次：「二」「对十」「三带一」「三带一对」「四带二」「要不起」",
              run() {
                const [t, s] = M(
                    "2♠ A♥ K♠ Q♦ 10♥ 8♠ 8♥ 7♠ 7♥ 7♣ 6♦ 5♠ 3♣",
                    "2♦ Q♣ Q♥ Q♠ 6♣ 6♥ 9♠ 9♦ 5♦ 4♠ 4♥ 3♦",
                    "10♦ 10♣ J♦ J♥ J♠ J♣ 4♦ 5♣ A♦ K♣ 9♣ 7♦",
                  ),
                  e = (e, n) => {
                    ((s.last = null),
                      (s.lastSeat = e),
                      (s.turn = e),
                      (s.plays = [null, null, null]),
                      (v = null),
                      0 === e ? ((s.sel = f(n)), qt.play(), w()) : Y(t, e, n));
                  };
                (y(500, () => e(1, "2♦")),
                  y(1600, () => e(2, "10♦ 10♣")),
                  y(2800, () => e(0, "7♠ 7♥ 7♣ 3♣")),
                  y(4100, () => e(1, "Q♣ Q♥ Q♠ 6♣ 6♥")),
                  y(5400, () => e(2, "J♦ J♥ J♠ J♣ 4♦ 5♣")),
                  y(6600, () => Y(t, 0, null)));
              },
            },
            {
              id: "chain",
              g: "斗地主",
              name: "顺子与连对",
              len: 6200,
              dur: "横幅 950ms",
              ease: K,
              trig: "打出顺子或连对",
              desc: "出牌的同时，一条金色光带从左侧扫入，带「顺子」或「连对」大字，在出牌区上方停留约 0.4s 后向右扫出。横幅期间不拦操作。",
              snd: "六个音的上行琶音",
              vo: "「顺子」「连对」",
              run() {
                const [t, s] = M(
                  "2♠ K♠ 9♠ 8♥ 7♣ 6♦ 5♠ 5♥ 5♦ 4♠ 4♥ 3♠ 3♥",
                  "A♦ Q♣ J♥ 10♣ 9♦ 7♦ 6♣ 3♦",
                  "A♣ K♣ Q♥ J♦ 10♦ 8♣ 6♥ 4♦",
                );
                (y(600, () => V(s, "9♠ 8♥ 7♣ 6♦ 5♠")),
                  y(1100, () => {
                    (qt.play(), w());
                  }),
                  y(2400, () => Y(t, 1, null)),
                  y(3100, () => Y(t, 2, null)),
                  y(4100, () => V(s, "5♥ 5♦ 4♠ 4♥ 3♠ 3♥")),
                  y(4700, () => {
                    (qt.play(), w());
                  }));
              },
            },
            {
              id: "plane",
              g: "斗地主",
              name: "飞机",
              len: 4200,
              dur: "整段 2.4s；大字 1.25s 时砸入",
              ease: "入场标准，飞行线性",
              trig: "打出飞机（带不带翅膀都算）",
              desc: "画面上下收起 70 的黑边，中间拉开一条天空带，云和速度线向左流动；一架飞机从左侧冲入，中途上下颠簸，再加速向右飞出。「飞机」大字在 1.25s 时砸入。特效期间结算会等它播完。",
              snd: "由低到高的引擎声，尾部一声呼啸",
              vo: "「飞机」",
              run() {
                const [t, s] = M("2♠ K♠ 9♠ 9♥ 9♣ 8♦ 8♠ 8♣ 6♦ 5♠ 4♥ 3♣ 3♦");
                (y(600, () => V(s, "9♠ 9♥ 9♣ 8♦ 8♠ 8♣ 5♠ 4♥")),
                  y(1300, () => {
                    (qt.play(), w());
                  }));
              },
            },
            {
              id: "bomb",
              g: "斗地主",
              name: "炸弹",
              len: 4400,
              dur: "整段 2.3s；0.86s 起爆；震屏 0.52s；×2 飞入 0.66s",
              ease: "下落加速，爆开标准",
              trig: "打出炸弹",
              desc: "背景压暗，一颗炸弹翻滚着从上方落到桌面中央，压扁回弹后发红发烫；0.86s 起爆：白闪、三层火球、两圈冲击波、12 道射线和 14 块碎片，同时整屏震动。1.45s 时「×2」从中央飞到顶部倍数位置，倍数跳一下。对手有六成概率回一句快捷语。",
              snd: "下落哨音 → 落地闷响 → 引信声 → 低频爆炸；震动 520ms",
              vo: "「炸弹」",
              run() {
                const [t, s] = M("2♠ A♥ K♠ 9♠ 9♥ 9♣ 9♦ 7♣ 6♦ 5♠ 3♣");
                (y(600, () => V(s, "9♠ 9♥ 9♣ 9♦")),
                  y(1300, () => {
                    (qt.play(), w());
                  }));
              },
            },
            {
              id: "rocket",
              g: "斗地主",
              name: "王炸",
              len: 4800,
              dur: "整段 2.5s；0.9s 起爆；震屏 0.6s；大字 1.05s 时砸入",
              ease: "升空加速，爆开标准",
              trig: "打出大小王",
              desc: "背景压暗，火箭从屏幕底部抖动着点火升空并冲出顶部；0.9s 时金色闪光、旋转光芒和两圈冲击波铺满全屏，金色碎屑从上方洒落，「王炸」大字砸入。1.65s 时「×2」飞向倍数。大小王是地主和农民的原创角色牌面。",
              snd: "升空呼啸 → 爆炸 → 四个音的胜利琶音；震动 600ms",
              vo: "「王炸」",
              run() {
                const [t, s] = M("BJ SJ 2♠ A♥ K♠ Q♦ J♣ 8♠ 8♥ 6♦ 3♣");
                (y(700, () => V(s, "BJ SJ")),
                  y(1500, () => {
                    (qt.play(), w());
                  }));
              },
            },
            {
              id: "spring",
              g: "斗地主",
              name: "春天",
              len: 8200,
              dur: "整段 2.7s，播完再弹结算",
              ease: K,
              trig: "地主出完时两个农民一张没出（反春：地主只出过一手）",
              desc: "最后一手牌落桌后暖色铺满画面，两根花枝从左下和右上生长，16 朵花依次绽放，花瓣从上方飘落，「春天」大字砸入。1.9s 时「×2」飞向倍数。特效播完才弹出本局结算。",
              snd: "六个音的上行风铃，后面两组装饰音",
              vo: "最后一手照常报牌",
              run() {
                const [t, s] = M("A♠ A♥", "", "");
                ((s.cnt = [3, 0, 0]),
                  (s.hands[1] = st(b(17, s.hands[0]))),
                  (s.hands[2] = st(b(17, s.hands[0].concat(s.hands[1])))),
                  Vt(),
                  y(600, () => V(s, "A♠ A♥")),
                  y(1300, () => qt.play()));
              },
            },
            {
              id: "alarm",
              g: "斗地主",
              name: "报单报双",
              len: 6600,
              dur: "张数角标回弹一次，180ms",
              ease: "缓出",
              trig: "某家出完牌后剩 2 张或 1 张",
              desc: "出牌后 0.2s，那一家的张数角标按 100% → 115% → 100% 回弹一次：剩 2 张金底深字，剩 1 张浅底红字。不显示「报单」「报双」文字标签，也不闪烁。剩 1 张时另一家有三成半概率回一句「有点慌」。",
              snd: "三声短促警报",
              vo: "「我就剩两张牌了」「我就剩一张牌了」，排在报牌型后面说；所有语音都完整播完，可以和下一句重叠",
              run() {
                const [t, s] = M(T, "K♦ K♣ 7♦ 4♦", "A♦ Q♥ 10♣ 9♣ 6♥ 5♣ 4♣");
                ((s.turn = 1),
                  (s.lastSeat = 1),
                  (v = null),
                  Vt(),
                  y(700, () => Y(t, 1, "K♦ K♣")),
                  y(2900, () => Y(t, 2, null)),
                  y(3700, () => Y(t, 0, null)),
                  y(4600, () => Y(t, 1, "7♦")));
              },
            },
            {
              id: "pass",
              g: "斗地主",
              name: "不出与要不起",
              len: 3800,
              dur: "「不出」标 160ms",
              ease: Z,
              trig: "点不出，或手里无可压过的牌",
              desc: "手里没有能压的牌时，出牌按钮整排换成一个「要不起」。点了以后出牌区弹出「不出」标，轮到下一家。两家都不出，桌面清空，回到最后出牌的人先出。",
              snd: "一声下行音",
              vo: "「不要」「要不起」等四句录音随机报一句，不按有没有牌能压区分",
              run() {
                const [t, s] = M(
                  "K♠ Q♦ J♣ 10♥ 9♦ 8♠ 8♥ 7♣ 6♦ 5♠ 3♥ 3♣",
                  "4♦ 4♣ 4♥ 4♠ 9♠ 7♦ 6♣",
                  "A♦ K♣ Q♥ J♦ 10♣ 5♣ 5♦",
                );
                ((s.plays = [null, null, f("A♦ K♣ Q♥ J♦ 10♣")]),
                  (s.hands[2] = f("5♣ 5♦")),
                  (s.last = nt(s.plays[2])),
                  (s.lastSeat = 2),
                  (s.turn = 0),
                  Vt(),
                  y(1100, () => {
                    (qt.pass(), w());
                  }),
                  y(2300, () => Y(t, 1, null)));
              },
            },
            {
              id: "cd",
              g: "斗地主",
              name: "倒计时告急",
              len: 8200,
              dur: "最后 5 秒；跳动周期 0.5s",
              ease: "缓入缓出",
              trig: "自己的操作时间剩 5 秒",
              desc: "倒计时环随时间走完一圈。剩 5 秒时数字底变红，整个计时器以 0.5s 为周期放大到 1.15 倍跳动，每秒一声滴答；剩 3 秒震一下。到 0 由系统代出一手（能压就压最小的，否则不出），不自动进入托管。试播里把 20 秒缩成了 7 秒。",
              snd: "每秒一声滴答；剩 3 秒震动 60ms",
              vo: "超时代出的牌照常报牌",
              run() {
                const [t, s] = M(T, "", "K♦ 9♣ 6♥ 5♣ 4♣");
                ((s.plays = [null, "pass", f("9♣")]),
                  (s.hands[2] = f("K♦ 6♥ 5♣ 4♣")),
                  (s.last = nt([c("9♣")])),
                  (s.lastSeat = 2),
                  (s.turn = 0),
                  Jt(7, () => {
                    (k.ddz.autoPlay(t, 0), w());
                  }),
                  Vt());
              },
            },
            {
              id: "auto",
              g: "斗地主",
              name: "托管",
              len: 5200,
              dur: "遮罩和「托管中」即时出现；0.3s 后系统开始代打",
              ease: K,
              trig: "点右下角托管；再点一次取消",
              desc: "点托管后不弹轻提示：手牌区直接盖上半透明遮罩和「托管中」，操作栏显示「系统正在代你出牌」，0.3s 后系统替我出牌。再点一次取消，遮罩和提示收起，同样不弹轻提示。托管只代打牌，不代点下一局的准备。",
              snd: "按钮轻点声",
              vo: "系统代出的牌照常报牌",
              run() {
                const [t, s] = M(T, "", "K♦ 9♣ 6♥ 5♣ 4♣");
                ((s.plays = [null, "pass", f("9♣")]),
                  (s.hands[2] = f("K♦ 6♥ 5♣ 4♣")),
                  (s.last = nt([c("9♣")])),
                  (s.lastSeat = 2),
                  (s.turn = 0),
                  Vt(),
                  y(800, () => qt.auto()),
                  y(3600, () => {
                    (qt.auto(), w());
                  }));
              },
            },
            {
              id: "win",
              g: "结算",
              name: "单局胜利",
              len: 5200,
              dur: "最后一手落桌后至少等 0.55s；面板上滑 220ms；数字滚动 620ms；彩带 1.5–2.4s",
              ease: K,
              trig: "本局结束且自己赢",
              desc: "最后一手牌和它的特效播完，结算面板从底部滑上来。自己的输赢分从 0 滚到最终值（先快后慢），46 片彩带从顶部洒落。面板里其他人按 0.9s、2.2s、3.5s 的节奏依次亮起「已准备」。",
              snd: "斗地主播胜利音乐（录音，约 5 秒，下一局开始或离开牌桌时停止），其他玩法是四个音的上行 + 和弦；震动 30-60-30",
              vo: "最后一手照常报牌",
              run() {
                const [t, s] = M("K♠ K♥", "J♦ 9♠ 7♦ 4♠", "A♦ Q♥ 10♣ 9♣ 6♥ 5♣");
                (y(600, () => V(s, "K♠ K♥")), y(1300, () => qt.play()));
              },
            },
            {
              id: "lose",
              g: "结算",
              name: "单局失败",
              len: 4600,
              dur: "面板上滑 220ms；数字滚动 620ms",
              ease: K,
              trig: "本局结束且自己输",
              desc: "对手出完最后一手，等 0.55s 弹出结算面板。标题和分数用冷色，不洒彩带；自己的分数同样从 0 滚到最终值。",
              snd: "斗地主播失败音乐（录音，约 6 秒），其他玩法是四个音的下行",
              vo: "对手最后一手照常报牌",
              run() {
                const [t, s] = M(T, "7♦", "A♦ Q♥ 10♣ 9♣ 6♥ 5♣");
                ((s.turn = 1),
                  (s.lastSeat = 1),
                  (v = null),
                  Vt(),
                  y(800, () => k.ddz.play(t, 1, f("7♦"))));
              },
            },
            {
              id: "ready",
              g: "结算",
              name: "局间准备",
              len: 7200,
              dur: "其他人按 0.9s / 2.2s / 3.5s 依次准备；全员准备后 0.25s 进下一局",
              ease: Z,
              trig: "单局结算面板弹出后",
              desc: "结算面板里每个人头像旁有准备状态。其他人陆续亮起「已准备」；我点「准备」后按钮变成置灰的「已准备，等待××」。全员准备完直接发下一局的牌。托管不代点准备；3 分钟内有人没准备，按已完成的局数提前结算。",
              snd: "每有人准备一声清脆的两连音",
              vo: "无",
              run() {
                const [t, s] = M("K♠ K♥", "J♦ 9♠ 7♦ 4♠", "A♦ Q♥ 10♣ 9♣ 6♥ 5♣");
                (k.ddz.play(t, 0, f("K♠ K♥")), y(2300, () => qt.ready()));
              },
            },
            {
              id: "final",
              g: "结算",
              name: "整场结算",
              len: 3e3,
              dur: "皇冠 500ms，延迟 250ms",
              ease: Z,
              trig: "打满局数，或解散、提前结束",
              desc: "切到整场结算页：按总分排名，第一名头像上的皇冠带一点旋转从上方落下并回弹。下方是每局分数表、用时和房费，按钮是「再来一场」和「返回大厅」。",
              snd: "无（沿用最后一局的结算音）",
              vo: "无",
              run() {
                const [t, s] = M(T);
                ((t.round = 8),
                  (t.hist = [
                    [6, -3, -3],
                    [-4, 2, 2],
                    [18, -6, -12],
                    [-6, 12, -6],
                    [12, -6, -6],
                    [8, -4, -4],
                    [6, -12, 6],
                    [6, -6, 0],
                  ]),
                  (t.seats[0].score = 46),
                  (t.seats[1].score = -23),
                  (t.seats[2].score = -23),
                  (t.t0 = Date.now() - 312e4),
                  y(500, () => Q("")));
              },
            },
            {
              id: "dle",
              g: "大老二",
              name: "出牌与五张牌型",
              len: 4600,
              dur: "出牌同斗地主；横幅 950ms",
              ease: K,
              trig: "打出五张牌型：顺子、同花、葫芦、四条带一、同花顺",
              desc: "出牌的飞行和合拢与斗地主一致。五张牌型会扫过一条牌型横幅；对手出的横幅靠上（y=330），自己出的靠下（y=400），不会盖住刚出的牌。四条带一和同花顺算大牌，对手有概率回快捷语。",
              snd: "录音：单张、对子、三张各有落桌声；五张牌型按顺子、同花、葫芦、四条带一、同花顺各一声；不出、报单、轮到我各有提示音",
              vo: "大老二暂不报牌",
              run() {
                const t = P("dle", "dle", { rounds: 8 }, [
                    ["阿杰", 4],
                    ["阿敏", 1],
                    ["老陈", 5],
                  ]),
                  s = B(t, 4);
                ((s.hands[0] = f("2♠ J♥ J♣ J♦ 8♦ 8♣ 5♣")),
                  (s.hands[3] = f("7♥ 6♦ 5♦ 4♣ 3♦ K♠ 9♠")),
                  (s.hands[1] = b(8, s.hands[0].concat(s.hands[3]))),
                  (s.hands[2] = b(
                    9,
                    s.hands[0].concat(s.hands[3], s.hands[1]),
                  )),
                  (s.plays = [null, null, null, null]),
                  (s.last = null),
                  (s.lastSeat = 3),
                  (s.turn = 3),
                  (s.first = !1),
                  (s.ph = "play"),
                  (s.sel = []),
                  t.seats.forEach((t, s) => (t.score = [6, -8, 12, -10][s])),
                  Vt(),
                  y(700, () => {
                    (k.dle.play(t, 3, f("7♥ 6♦ 5♦ 4♣ 3♦")),
                      w(),
                      Jt(15, g),
                      Vt());
                  }),
                  y(2300, () => {
                    ((s.sel = f("J♥ J♣ J♦ 8♦ 8♣")), Xs.sel(), Vt());
                  }),
                  y(3e3, () => {
                    (qt.play(), w());
                  }));
              },
            },
            {
              id: "mjplay",
              g: "麻将",
              name: "摸牌与打牌",
              len: 5600,
              dur: "摸牌 180ms；打出 520ms（中段放大到 1.55 倍停留）",
              ease: K,
              trig: "轮到自己摸牌；点一下或上滑打出",
              desc: "摸到的牌从右侧滑入，与手牌隔开一个身位。点一下牌（或按住上滑超过 24）直接打出，长按可预览打出后听什么：牌在牌河里先放大到 1.55 倍停一下让四家都看清，再缩回原位，最新一张带高亮。之后轮到下家，中间罗盘指向当前出牌人。",
              snd: "摸牌轻响；打牌清脆的落桌声",
              vo: "打出时报牌名：四川血战用四川话，广东晃晃用粤语（一条念「一索」）；不分男女",
              run() {
                const [t, s] = E(
                  "gd",
                  { horse: "none" },
                  "1万 2万 3万 7万 7万 1筒 3筒 5筒 8筒 8筒 2条 6条 9条",
                );
                (y(700, () => U(t, "5万")),
                  y(2e3, () => {
                    const t = H("9条");
                    qt.mjSel({ k: t, i: s.hands[0].indexOf(t) });
                  }));
              },
            },
            {
              id: "mjpgh",
              g: "麻将",
              name: "碰、杠、胡",
              len: 10400,
              dur: "操作按钮 220ms 依次升起；大字 380ms；杠分飘字 850ms",
              ease: Z,
              trig: "别人打出的牌可以碰或杠；自己摸到第四张；自摸",
              desc: "可操作时「碰 / 杠 / 胡 / 过」从底部依次升起，带 8 秒倒计时。碰：牌组亮到左下副露区，中央「碰」大字从 2.2 倍缩到原大。暗杠：四张收进副露区，三家头像上飘出「−2」，自己飘「+6」，随后从牌墙尾部补一张。补到的牌成胡就是杠上开花，「自摸」大字弹出后进结算。",
              snd: "碰、杠是两声连续的牌响，杠多一声金币音并震 60ms；胡是一声低沉的锣并震 200ms",
              vo: "「碰」「杠」；自摸念「自摸」；四川血战点炮胡念「胡了」，广东晃晃点炮胡不出人声",
              run() {
                const [t, s] = E(
                  "gd",
                  { horse: "none" },
                  "2万 3万 4万 7万 7万 5筒 5筒 5筒 6筒 6筒 3条 4条 9条",
                  { take: "7万 5筒 5条" },
                );
                ((s.turn = 3),
                  (s.need = 3),
                  s.hands[3].push(H("7万")),
                  Vt(),
                  y(600, () => k.mj.discard(t, 3, H("7万"))),
                  y(2e3, () => qt.mjPong()),
                  y(3300, () => {
                    (k.mj.discard(t, 0, H("9条")), w());
                  }),
                  y(4300, () => {
                    (s.wall.unshift(H("5条")), U(t, "5筒"));
                  }),
                  y(5700, () => qt.mjGang({ i: 0 })),
                  y(7400, () => {
                    s.ask && s.ask.hu && qt.mjHu();
                  }));
              },
            },
            {
              id: "horse",
              g: "麻将",
              name: "自摸摸马（广东晃晃）",
              len: 9e3,
              dur: "每张马牌 300ms 翻开，间隔 200ms；结果 320ms；停留 1.6s + 每张 0.2s",
              ease: Z,
              trig: "广东晃晃自摸，且房间开了买马",
              desc: "自摸后飘出三家的付分，桌面中央压暗并排出马牌（2 到 10 张，超过 6 张排两行），0.45s 后逐张翻开。翻完后中的马亮金边、没中的压暗，下方弹出「中 N 马，每家 B ×（1 + N）= X 分」，大字下写「N 家 × X 分」。停留后进入结算。",
              snd: "胡牌锣声；进入翻马时播翻马提示音（录音）；有中马时一声金币音",
              vo: "无",
              run() {
                const [t, s] = E(
                  "gd",
                  { horse: "dealer", horseN: 6 },
                  "1万 2万 3万 4万 5万 6万 2筒 3筒 4筒 7条 7条 7条 9筒",
                  { take: "9筒 1万 5筒 2条 4万 9条 6筒" },
                );
                ((s.horses = m("1万 5筒 2条 4万 9条 6筒")),
                  Vt(),
                  y(700, () => U(t, "9筒")),
                  y(2200, () => qt.mjHu()));
              },
            },
            {
              id: "swap",
              g: "麻将",
              name: "换三张与定缺（四川血战）",
              len: 8600,
              dur: "选牌抬起 120ms；换入的牌 220ms 落下",
              ease: K,
              trig: "四川血战开局，房间开了换三张",
              desc: "开局先选 3 张同一门的牌，选满后点确定。四家都选完，提示本局换牌方向（顺时针、逆时针或对家互换），换进来的 3 张从上方落进手牌并高亮。随后进入定缺：点万、筒、条其中一门，缺的那门牌会压暗并排到最右，必须先打完。",
              snd: "选牌轻「嗒」；换牌时播交牌声（录音）；进入定缺时播定缺提示音（录音）",
              vo: "无",
              run() {
                const t = P("mj", "sc", { rounds: 8, swap3: !0 }, S),
                  s = B(t, 2),
                  e = [];
                for (let t = 0; t < 27; t++)
                  for (let s = 0; s < 4; s++) e.push(t);
                const n = m(
                  "1万 2万 3万 7万 7万 9万 1筒 3筒 5筒 8筒 8筒 2条 6条",
                );
                (n.forEach((t) => e.splice(e.indexOf(t), 1)), (s.hands[0] = n));
                for (let t = 1; t < 4; t++) {
                  const n = [];
                  for (let s = 0; s < 13; s++)
                    n.push(e.splice((7 * s + 3 * t) % e.length, 1)[0]);
                  ((s.hands[t] = k.mj.sort(s, n)),
                    (s.swap.pick[t] = k.mj.autoSwap(s.hands[t])));
                }
                ((s.wall = e),
                  t.seats.forEach((t, s) => (t.score = [-2, 2, 2, -2][s])),
                  Jt(15, g),
                  Vt(),
                  ["1筒", "3筒", "5筒"].forEach((t, e) =>
                    y(800 + 450 * e, () => {
                      const e = H(t);
                      (qt.swSel({ k: e, i: s.hands[0].indexOf(e) }), Xs.sel());
                    }),
                  ),
                  y(2800, () => qt.swOk()),
                  y(6400, () => {
                    "void" === s.ph &&
                      qt.void({ v: k.mj.leastSuit(s.hands[0]) });
                  }));
              },
            },
            {
              id: "xz",
              g: "麻将",
              name: "血战飘分（四川血战）",
              len: 6600,
              dur: "大字 380ms；飘分 850ms",
              ease: Z,
              trig: "四川血战有人胡牌（点炮或自摸）",
              desc: "有人胡牌时不结束：胡的人头像旁弹出「胡」大字，付分和得分直接从各自头像上飘出（上浮 40 并淡出），已胡的人头像盖「已胡」标、手牌扣下，其余人继续打，直到只剩一家或牌墙摸完。自摸时所有还没胡的人各付一份。",
              snd: "胡牌锣声；震动 200ms",
              vo: "无",
              run() {
                const [t, s] = E(
                  "sc",
                  {},
                  "2万 3万 4万 6万 7万 8万 3筒 4筒 5筒 6筒 6筒 7筒 8筒",
                  {
                    take: "9筒 5筒 1万 1万 1万 2万 3万 4万 5万 6万 7万 3筒 4筒 9筒 9筒",
                  },
                );
                ((s.void = [2, 0, 2, 0]),
                  (s.hands[2] = m(
                    "1万 1万 1万 2万 3万 4万 5万 6万 7万 3筒 4筒 9筒 9筒",
                  )),
                  (s.hands[1] = m(
                    "1筒 2筒 4筒 1条 1条 2条 3条 4条 5条 6条 7条 8条 9条",
                  )),
                  (s.hands[3] = m(
                    "1筒 2筒 3筒 5筒 7筒 8筒 9筒 2条 3条 4条 6条 7条 8条 9条",
                  )),
                  (s.turn = 3),
                  (s.need = 3),
                  Vt(),
                  y(800, () => {
                    (k.mj.discard(t, 3, H("5筒")), w());
                  }),
                  y(3e3, () => U(t, "9筒")),
                  y(4400, () => {
                    (qt.mjHu(), w());
                  }));
              },
            },
            {
              id: "flow",
              g: "麻将",
              name: "流局与查叫（四川血战）",
              len: 4200,
              dur: "流局横幅 260ms",
              ease: K,
              trig: "牌墙摸完还有人没胡",
              desc: "牌墙摸完时桌面中央淡入「流局」横幅，随后进入结算：先查花猪（手里还有缺门的牌，赔给所有非花猪），再查大叫（没听牌的赔给听牌的人最大番数），没听牌的人退回本局收到的杠分。结算面板里逐条列出这些赔付。",
              snd: "流局提示音（录音）；结算按输赢播放",
              vo: "无",
              run() {
                const [t, s] = E(
                  "sc",
                  {},
                  "2万 3万 4万 6万 7万 8万 3筒 4筒 5筒 6筒 6筒 7筒 8筒",
                  { wall: 0 },
                );
                ((s.void = [2, 2, 1, 0]),
                  (s.turn = 3),
                  Vt(),
                  y(900, () => k.mj.draw(t, 1)));
              },
            },
            {
              id: "sss",
              g: "十三支",
              name: "比牌与打枪",
              len: 6800,
              dur: "每道 1s：翻牌 400ms（每张错开 40ms）+ 道分淡入 300ms；3s 起打枪，每枪间隔 140ms",
              ease: Z,
              trig: "所有人摆牌完成",
              desc: "四家的牌按头道、中道、尾道分三拍翻开，每翻完一道，这一道的输赢分淡入。三道比完后，被打枪的人牌面上依次盖上弹孔，总分弹出。之后可以点开两两比牌明细。",
              snd: "录音：头道、中道、尾道各一声开牌，随后是自己这一道赢、输或平的提示音；每次打枪一声枪响，全垒打另有一声；有打枪时震动 40-100-40-100-40",
              vo: "无",
              run() {
                const t = P("sss", "sss", { rounds: 8 }, [
                    ["阿杰", 4],
                    ["老周", 5],
                    ["小琳", 3],
                  ]),
                  s = B(t, 1),
                  e = [
                    ["2♣ 2♦ 9♥", "6♣ 6♦ 6♥ J♣ J♦", "8♠ 9♠ 10♠ J♠ Q♠"],
                    ["A♣ 7♦ 4♦", "10♦ 10♣ 9♦ 5♦ 2♠", "A♥ K♥ J♥ 10♥ 4♥"],
                    ["5♠ 5♥ K♣", "Q♥ Q♦ 4♠ 4♣ 7♥", "3♣ 3♦ 3♥ A♠ 8♥"],
                    ["Q♠ 6♠ 3♠", "K♠ K♦ 9♣ 5♣ 2♥", "8♦ 8♣ 7♠ 7♣ A♦"],
                  ].map((t) => ({
                    head: f(t[0]),
                    mid: f(t[1]),
                    tail: f(t[2]),
                  }));
                ((s.hands = e.map((t) => t.head.concat(t.mid, t.tail))),
                  (s.sp = [null, null, null, null]),
                  (s.ph = "arrange"),
                  (s.arrs = [null, e[1], e[2], e[3]]),
                  (s.done = [!1, !0, !0, !0]),
                  (s.arr = {
                    head: e[0].head.slice(),
                    mid: e[0].mid.slice(),
                    tail: e[0].tail.slice(),
                  }),
                  (s.recs = [e[0]]),
                  (s.recPick = 0),
                  Jt(40, g),
                  Vt(),
                  y(1e3, () => k.sss.submit(t, 0, s.arr)));
              },
            },
            {
              id: "sssp",
              g: "十三支",
              name: "特殊牌型",
              len: 6200,
              dur: "同比牌：翻牌 400ms；特殊牌型标 300ms",
              ease: Z,
              trig: "房间开了特殊牌型，且手牌是三顺子、三同花、六对半、一条龙或至尊青龙",
              desc: "发到特殊牌型时，摆牌区上方出现金色提示条和「按特殊牌型提交」按钮，点了直接提交，不用摆三道。比牌时这家的牌整手摊开，不参与逐道比较，直接按牌型分向每家收分；到时间没操作也按特殊牌型提交。",
              snd: "录音：确认摆牌提示音，亮特殊牌型一声；开牌声同比牌",
              vo: "无",
              run() {
                const t = B(
                    P("sss", "sss", { rounds: 8, special: !0 }, [
                      ["阿杰", 4],
                      ["老周", 5],
                      ["小琳", 3],
                    ]),
                    1,
                  ),
                  s = f("A♠ A♦ K♥ K♦ 9♠ 9♥ 7♥ 7♦ 6♥ 6♠ 2♣ 2♦ J♠").sort(
                    (t, s) => s - t,
                  ),
                  e = b(39, s),
                  n = [[], [], []];
                (e.forEach((t, s) => n[s % 3].push(t)),
                  (t.hands = [s].concat(n.map((t) => t.sort((t, s) => s - t)))),
                  (t.sp = [_(s), null, null, null]),
                  (t.ph = "arrange"),
                  (t.arrs = [null].concat(n.map((t) => F(t)))),
                  (t.done = [!1, !0, !0, !0]),
                  (t.arr = { head: [], mid: [], tail: [] }),
                  (t.recs = [F(s)]),
                  (t.recPick = 0),
                  Jt(40, g),
                  Vt(),
                  y(1600, () => qt.sssSp()));
              },
            },
            {
              id: "seat",
              g: "通用",
              name: "入座与准备",
              len: 4200,
              dur: "入座 260ms；准备标 220ms",
              ease: Z,
              trig: "好友通过邀请进入等候房；点准备",
              desc: "空座位是虚线圈加「邀请」。好友进房时头像从 0.6 倍弹到原大并带光圈，0.6s 后头像右下角弹出绿色「已准备」。人齐且都准备后，房主的「开始游戏」按钮亮起。",
              snd: "入座一声轻点；准备两连音",
              vo: "无",
              run() {
                const t = P("dle", "dle", { rounds: 8 }, [
                  ["阿杰", 4],
                  ["阿敏", 1],
                  ["老陈", 5],
                ]);
                (t.seats.forEach((t, s) => {
                  s && ((t.in = !1), (t.ready = !1));
                }),
                  Et("wait"),
                  y(700, () => ae(t)));
              },
            },
            {
              id: "chat",
              g: "通用",
              name: "快捷语与快捷语音",
              len: 6600,
              dur: "面板上滑 220ms；气泡弹出 220ms，停 2.3s 后 250ms 淡出",
              ease: Z,
              trig: "点右下角聊天，选一条快捷语或快捷语音",
              desc: "聊天面板从底部滑上来。选中后面板收起，气泡从发送人的头像旁弹出，尖角朝向头像；同一个人的新气泡会顶掉旧的。快捷语音的气泡带三格跳动的声波，每条扣 10 钻石。",
              snd: "气泡出现时一声提示音",
              vo: "快捷语音播放原声录音（V01 至 V42，与德州快捷语音同一套）",
              run() {
                const [t, s] = M(T);
                (y(600, () => qt.chat()),
                  y(1900, () => qt.say({ i: 8 })),
                  y(3200, () => Os(1, bs[1])),
                  y(4500, () => (Os(2, gs[0], !0), __qv(0))));
              },
            },
            {
              id: "sheet",
              g: "通用",
              name: "弹窗与底部弹层",
              len: 5600,
              dur: "遮罩淡入 200ms；底部弹层上滑 220ms；居中弹窗 200ms 从 0.92 倍放大",
              ease: K,
              trig: "点菜单、规则、解散等入口",
              desc: "底部弹层（菜单、聊天、规则）从下方 50 处滑上来，遮罩同时淡入；点遮罩或右上角关闭。居中弹窗（解散确认、钻石不足）从 0.92 倍放大淡入，必须点按钮才能关。弹层打开时牌桌倒计时继续走，但不再播滴答声。",
              snd: "按钮轻点声",
              vo: "无",
              run() {
                const [t, s] = M(T);
                ((t.hist = [[1, 1, -2]]),
                  y(700, () => qt.menu()),
                  y(2400, () => {
                    ((A = null), Vt());
                  }),
                  y(3e3, () => Ht("askDissolve")),
                  y(4800, () => {
                    ((A = null), Vt());
                  }));
              },
            },
            {
              id: "err",
              g: "通用",
              name: "轻提示与非法出牌",
              len: 4600,
              dur: "抖动 240ms；轻提示出入 180ms，停 1.9s",
              ease: "线性",
              trig: "选的牌不成牌型或压不过；其他不允许的操作",
              desc: "点出牌但牌型不合法时，选中的牌左右抖三下（幅度 6），同时轻提示说明原因（「牌型不合法」或「无法压过上家」），牌保持选中方便改。轻提示在屏幕中部，黑底白字，不挡操作。",
              snd: "两声低沉的错误音；震动 40ms",
              vo: "无",
              run() {
                const [t, s] = M(T);
                (y(700, () => V(s, "2♠ 3♣")),
                  y(1500, () => qt.play()),
                  y(3300, () => {
                    ((s.sel = []), Vt(), qt.pass());
                  }));
              },
            },
            {
              id: "vote",
              g: "通用",
              name: "解散投票",
              len: 6200,
              dur: "弹窗 200ms；每票结果即时更新；60 秒倒计时",
              ease: K,
              trig: "开局后任何人申请解散",
              desc: "弹出投票窗，列出每个人的状态（发起人默认同意）。其他人陆续表态，头像旁换成「同意」或「拒绝」。全员同意后轻提示「全员同意，本局结束后解散」，这一局打完按已完成的局数结算；任何一人拒绝立即关窗，轻提示「××拒绝解散，牌局继续」。60 秒不选算拒绝。",
              snd: "同意是两连音，拒绝是一声下行音",
              vo: "无",
              run() {
                const [t, s] = M(T);
                ((t.hist = [
                  [1, 1, -2],
                  [2, -1, -1],
                ]),
                  y(700, () => me(1)),
                  y(2600, () => be(0, !0)));
              },
            },
            {
              id: "net",
              g: "通用",
              name: "断线重连",
              len: 5200,
              dur: "遮罩和提示即时出现；恢复提示 180ms",
              ease: K,
              trig: "网络断开；恢复",
              desc: "断网时牌桌盖上 45% 的遮罩，中部出现「网络已断开，正在重连」，所有操作被拦住。恢复后遮罩撤掉，轻提示「网络已恢复」，牌局从服务器的当前状态继续，倒计时不重置。",
              snd: "无",
              vo: "无",
              run() {
                const [t, s] = M(T);
                (y(900, () => ze(!1)), y(3400, () => ze(!0)));
              },
            },
          ],
          N = document.createElement("div");
        ((N.id = "mo"),
          (N.innerHTML = `<aside class="mo-list"><h1>棋牌动效试播</h1><p>和演示版同一套代码实时播放 · ${q.length} 项</p>${[
            "斗地主",
            "结算",
            "大老二",
            "麻将",
            "十三支",
            "通用",
          ]
            .map(
              (t) =>
                `<div class="mo-grp">${t}</div>` +
                q
                  .filter((s) => s.g === t)
                  .map(
                    (t) =>
                      `<button class="mo-item" data-id="${t.id}"><span>${t.name}</span><span>${(t.len / 1e3).toFixed(1)}s</span></button>`,
                  )
                  .join(""),
            )
            .join(
              "",
            )}</aside>\n<main class="mo-mid"><div class="mo-wrap"></div></main>\n<aside class="mo-info"><h2 id="moN"></h2><div class="mo-g" id="moG"></div>\n<div class="mo-ctl"><button class="mo-play" id="moPlay">重播</button><button data-sp="1" class="on">1×</button><button data-sp="0.5">0.5×</button><button data-sp="0.25">0.25×</button><button id="moLoop">循环</button><button id="moSnd">声音 开</button></div>\n<div class="mo-bar"><i id="moBar"></i></div>\n<dl><dt>时长</dt><dd id="moDur"></dd><dt>缓动</dt><dd id="moEase"></dd><dt>触发</dt><dd id="moTrig"></dd><dt>过程</dt><dd id="moDesc"></dd><dt>声音与震动</dt><dd id="moSndT"></dd><dt>人声</dt><dd id="moVo"></dd></dl>\n<div class="mo-note">画面不是录像，是演示版的同一套代码在跑，所以和演示版、和最后上线的效果是一回事。播完会停在结束画面；慢放只放慢画面和节奏，声音不变调。没带录音时人声是浏览器语音合成，不同手机听起来不一样，正式版换成录音。键盘：↑ ↓ 切换，空格重播。</div></aside>`),
          document.body.appendChild(N));
        const G = x("stage"),
          W = N.querySelector(".mo-wrap"),
          L = N.querySelector(".mo-mid");
        W.appendChild(G);
        const $ = x("demoTab");
        $ && $.remove();
        const tt = () => {
          const t =
            innerWidth <= 900
              ? Math.min((innerWidth - 24) / 390, 1.2)
              : Math.min(
                  (L.clientWidth - 32) / 390,
                  (innerHeight - 32) / 844,
                  1.25,
                );
          ((W.style.width = 390 * t + "px"),
            (W.style.height = 844 * t + "px"),
            (G.style.transform = `scale(${t})`),
            (G.style.left = "0"),
            (G.style.top = "0"));
        };
        (addEventListener("resize", tt), tt());
        let et = q[0],
          at = !1,
          lt = 0,
          ot = !1,
          rt = 0,
          it = !0,
          dt = !1;
        u.sound = !1;
        const ct = () => {
          dt || ((dt = !0), (u.sound = it));
        };
        function pt(t) {
          ((et = t),
            N.querySelectorAll(".mo-item").forEach((s) =>
              s.setAttribute("aria-current", s.dataset.id === t.id),
            ),
            (x("moN").textContent = t.name),
            (x("moG").textContent = t.g),
            (x("moDur").textContent = t.dur),
            (x("moEase").textContent = t.ease),
            (x("moTrig").textContent = t.trig),
            (x("moDesc").textContent = t.desc),
            (x("moSndT").textContent = t.snd),
            (x("moVo").textContent = t.vo));
          try {
            history.replaceState(null, "", "#" + t.id);
          } catch (t) {}
        }
        function ft(s) {
          (l(rt),
            (function () {
              (o.forEach(l), o.clear(), p(), clearInterval(ve));
              try {
                speechSynthesis.cancel();
              } catch (t) {}
              (Object.keys(Xt).forEach((t) => delete Xt[t]),
                (Ms = 0),
                (A = null),
                (u.room = null),
                (u.net = !0),
                (u.dia = 2e3),
                (h = { n: "home" }),
                (x("fx").textContent = ""),
                (x("toast").className = ""),
                x("app").classList.remove("quake"),
                document
                  .querySelectorAll(".mo-finger")
                  .forEach((t) => t.remove()));
            })(),
            pt(s || et),
            Vt());
          try {
            et.run();
          } catch (t) {
            (console.error(t), Rt("这一项播放出错"));
          }
          ((lt = n()),
            (ot = !0),
            (rt = a(() => {
              ((ot = !1), w(), at && (rt = a(() => ft(), 900)));
            }, et.len / t)));
        }
        (addEventListener("pointerdown", ct, !0),
          addEventListener("keydown", ct, !0));
        const ut = () => {
          ((x("moBar").style.width =
            100 * (ot ? Math.min(1, ((n() - lt) * t) / et.len) : lt ? 1 : 0) +
            "%"),
            requestAnimationFrame(ut));
        };
        (requestAnimationFrame(ut),
          N.addEventListener("click", (t) => {
            const s = t.target.closest(".mo-item");
            if (s) return ft(q.find((t) => t.id === s.dataset.id));
            const e = t.target.closest("button");
            if (e) {
              if ("moPlay" === e.id) return ft();
              if (e.dataset.sp)
                return (
                  r(+e.dataset.sp),
                  N.querySelectorAll("[data-sp]").forEach((t) =>
                    t.classList.toggle("on", t === e),
                  ),
                  ft()
                );
              if ("moLoop" === e.id)
                return (
                  (at = !at),
                  e.classList.toggle("on", at),
                  void (at && !ot && ft())
                );
              if (
                "moSnd" === e.id &&
                ((it = !it),
                (u.sound = it),
                (e.textContent = "声音 " + (it ? "开" : "关")),
                !it)
              )
                try {
                  speechSynthesis.cancel();
                } catch (t) {}
            }
          }),
          addEventListener("keydown", (t) => {
            if (t.target.closest && t.target.closest("input,textarea")) return;
            const s = q.indexOf(et);
            if ("ArrowDown" === t.key || "ArrowUp" === t.key) {
              t.preventDefault();
              const e =
                q[(s + ("ArrowDown" === t.key ? 1 : q.length - 1)) % q.length];
              ft(e);
              const n = N.querySelector(`.mo-item[data-id="${e.id}"]`);
              n && n.scrollIntoView({ block: "nearest" });
            } else " " === t.key && (t.preventDefault(), ft());
          }),
          (window.__mo = {
            ids: q.map((t) => t.id),
            play: (t) => ft(q.find((s) => s.id === t)),
            len: (t) => q.find((s) => s.id === t).len,
            speed: (t) => r(t),
          }));
        const ht =
          q.find((t) => t.id === location.hash.slice(1)) ||
          q.find((t) => "bomb" === t.id);
        (pt(ht), a(() => ft(ht), 300));
      })());
})();
/*sssdrag-v1*/
window.__rsum = function (who, res, fmt) {
  __rsum.p = "";
  try {
    if (!who || !who[0] || !who[0].me || !res || !res.delta)
      return "<b>计分明细</b>";
    var me = res.delta[0];
    if (!me) return "<b>计分明细</b>";
    var t = [],
      o = [],
      same = 0,
      sum = 0;
    for (var i = 1; i < res.delta.length; i++) {
      var d = res.delta[i];
      if (!who[i] || !d) continue;
      if (me > 0 ? d > 0 : d < 0) {
        same++;
        continue;
      }
      o.push([who[i].name, Math.abs(d)]);
      sum += Math.abs(d);
    }
    if (!o.length) return "<b>计分明细</b>";
    if (o.length === 1) o[0][1] = Math.abs(me);
    else if (same || sum !== Math.abs(me)) return "<b>计分明细</b>";
    var cv =
      __rsum.cv ||
      (__rsum.cv = document.createElement("canvas").getContext("2d"));
    cv.font = '700 15px "Noto Sans SC",sans-serif';
    var mk = function (k) {
      var q = [];
      o.forEach(function (x) {
        var a = Array.from(String(x[0])),
          nm = a.length > k ? a.slice(0, k).join("") + "\u2026" : x[0];
        q.push(me > 0 ? nm + "付 " + x[1] : "付" + nm + " " + x[1]);
      });
      return q;
    };
    for (
      var K = 6;
      K >= 1 &&
      ((t = mk(K)),
      !(
        cv.measureText(
          t.join(" ＋ ") + (t.length > 1 ? " ＝ " + Math.abs(me) : ""),
        ).width <= 288
      ));
      K--
    );
    __rsum.p = "计分明细　";
    return (
      '<b class="rsum">' +
      t.join(" ＋ ") +
      (t.length > 1 ? " ＝ " + Math.abs(me) : "") +
      "</b>"
    );
  } catch (e) {
    return "<b>计分明细</b>";
  }
};
(function () {
  var st = null,
    block = 0;
  function fire(el) {
    window.__ssF = 1;
    try {
      el &&
        el.dispatchEvent(
          new MouseEvent("click", { bubbles: true, cancelable: true }),
        );
    } finally {
      window.__ssF = 0;
    }
  }
  function q(s) {
    return document.querySelector("#stage " + s);
  }
  function laneAt(x, y) {
    var els = document.elementsFromPoint(x, y);
    for (var i = 0; i < els.length; i++) {
      var l = els[i].closest && els[i].closest(".lane[data-k]");
      if (l) return l;
    }
    return null;
  }
  function inPool(x, y) {
    var p = q(".pool");
    if (!p) return false;
    var r = p.getBoundingClientRect();
    return (
      x >= r.left - 6 &&
      x <= r.right + 6 &&
      y >= r.top - 10 &&
      y <= r.bottom + 30
    );
  }
  function mark(l) {
    document.querySelectorAll("#stage .lane.dragover").forEach(function (e) {
      e !== l && e.classList.remove("dragover");
    });
    l && l.classList.add("dragover");
  }
  document.addEventListener(
    "pointerdown",
    function (e) {
      if (e.button > 0) return;
      var c =
        e.target.closest &&
        e.target.closest(
          "#stage .pool .pk[data-a=pick],#stage .lane .pk[data-a=unplace]",
        );
      if (!c) return;
      st = {
        el: c,
        c: c.dataset.c,
        from: c.dataset.a,
        x: e.clientX,
        y: e.clientY,
        id: e.pointerId,
        on: false,
      };
    },
    true,
  );
  document.addEventListener(
    "pointermove",
    function (e) {
      if (!st || e.pointerId !== st.id) return;
      var dx = e.clientX - st.x,
        dy = e.clientY - st.y;
      if (!st.on) {
        if (dx * dx + dy * dy < 64) return;
        st.on = true;
        var r = st.el.getBoundingClientRect(),
          g = st.el.cloneNode(true);
        g.className += " sssghost";
        g.removeAttribute("data-a");
        g.style.cssText +=
          ";position:fixed;left:" +
          r.left +
          "px;top:" +
          r.top +
          "px;width:" +
          r.width +
          "px;height:" +
          r.height +
          "px;margin:0;z-index:9999;pointer-events:none;transform:scale(1.08);box-shadow:0 10px 22px rgba(0,0,0,.45);transition:none";
        st.g = g;
        st.ox = r.left;
        st.oy = r.top;
        document.body.appendChild(g);
        st.el.classList.add("sssdrag");
        document.body.classList.add("sssdragging");
        try {
          getSelection().removeAllRanges();
        } catch (_) {}
        try {
          window.__sx && __sx("tap");
        } catch (_) {}
      }
      e.preventDefault();
      st.g.style.left = st.ox + dx + "px";
      st.g.style.top = st.oy + dy + "px";
      var l = laneAt(e.clientX, e.clientY);
      mark(l && (st.from !== "unplace" || !l.contains(st.el)) ? l : null);
    },
    { passive: false, capture: true },
  );
  function end(e) {
    if (!st || e.pointerId !== st.id) return;
    var s = st;
    st = null;
    if (!s.on) return;
    block = Date.now() + 350;
    s.g && s.g.remove();
    s.el.classList.remove("sssdrag");
    document.body.classList.remove("sssdragging");
    mark(null);
    if (e.type === "pointercancel") return;
    var l = laneAt(e.clientX, e.clientY),
      k = l && l.dataset.k,
      els = document.elementsFromPoint(e.clientX, e.clientY),
      tc = null;
    for (var i = 0; i < els.length; i++) {
      var c = els[i].closest && els[i].closest(".lane .pk[data-a=unplace]");
      if (c && c !== s.el) {
        tc = c.dataset.c;
        break;
      }
    }
    var ka =
        s.from === "unplace" && s.el.closest(".lane")
          ? s.el.closest(".lane").dataset.k
          : null,
      steps = [];
    function un(c) {
      return function () {
        fire(q('.lane .pk[data-a=unplace][data-c="' + c + '"]'));
      };
    }
    function pk(c) {
      return function () {
        var p = q('.pool .pk[data-a=pick][data-c="' + c + '"]');
        if (!p) return false;
        if (!p.classList.contains("sel")) fire(p);
      };
    }
    function ln(k) {
      return function () {
        fire(q('.lane[data-k="' + k + '"]'));
      };
    }
    if (s.from === "pick") {
      if (!k) return;
      if (tc && l.querySelectorAll(".pk").length >= (k === "head" ? 3 : 5))
        steps.push(un(tc));
      steps.push(pk(s.c), ln(k));
    } else {
      if (k && k === ka) return;
      if (!k) {
        if (inPool(e.clientX, e.clientY)) steps.push(un(s.c));
      } else if (tc) {
        steps.push(un(s.c), un(tc), pk(s.c), ln(k), pk(tc), ln(ka));
      } else steps.push(un(s.c), pk(s.c), ln(k));
    }
    window.__ssB = steps.length ? (window.__ssN = (window.__ssN || 0) + 1) : 0;
    (function run(i) {
      if (i >= steps.length) {
        window.__ssB = 0;
        return;
      }
      if (steps[i]() === false) {
        window.__ssB = 0;
        return;
      }
      setTimeout(function () {
        run(i + 1);
      }, 70);
    })(0);
  }
  document.addEventListener("pointerup", end, true);
  document.addEventListener("pointercancel", end, true);
  document.addEventListener(
    "click",
    function (e) {
      if (Date.now() < block && e.isTrusted) {
        e.stopPropagation();
        e.preventDefault();
      }
    },
    true,
  );
})();

/*toaststyle-v1*/
(function () {
  var T = document.getElementById("toast");
  if (!T || !window.MutationObserver) return;
  var R = [
      [
        /无法压过上家|压不过|只剩 1 张|牌型不合法|张数须与上家一致|首出须包含|单张须出|须出牌|本轮由您首出|下家报单/,
        "tbw",
      ],
      [/请选同门牌/, "mjw"],
      [/已退出，本局由系统代打/, "tbg"],
    ],
    busy = 0;
  new MutationObserver(function () {
    if (busy) return;
    busy = 1;
    try {
      if (
        T.classList.contains("show") &&
        document.querySelector("#stage .page.tb")
      ) {
        for (var i = 0; i < R.length; i++)
          if (R[i][0].test(T.textContent)) {
            T.classList.contains(R[i][1]) || T.classList.add(R[i][1]);
            break;
          }
      }
    } catch (e) {}
    busy = 0;
  }).observe(T, {
    attributes: true,
    attributeFilter: ["class"],
    childList: true,
    characterData: true,
    subtree: true,
  });
})();
window.__rbg = function (fn, o, keep) {
  try {
    var fr = o.fresh;
    o.fresh = !1;
    var x = fn();
    o.fresh = fr;
    x = x
      .replace('<div class="mask', '<div class="mask rbgm')
      .replace('class="rpanel', 'class="rpanel rbg');
    if (keep) return x;
    var m = x.match(/<span id="rcd">([^<]*)<\/span>/),
      tm = m ? m[1] : "";
    x = x
      .replace(
        /<button class="btn[^"]*"( data-a="ready")?>[\s\S]*?<\/button><p class="rnote">[\s\S]*?<\/p>/,
        '<button class="btn off">解散表决中</button><p class="rnote">局间剩余 <span id="rcd">' +
          tm +
          "</span>，表决期间暂不发牌</p>",
      )
      .replace('<i></i><button data-a="askDissolve">申请解散房间</button>', "");
    return x;
  } catch (e) {
    return "";
  }
};
document.addEventListener(
  "input",
  function (e) {
    var i = e.target;
    if (!i || !i.matches) return;
    if (i.matches(".cinp")) {
      var n = Math.min(
          16,
          i.value.toUpperCase().replace(/[^0-9A-Z]/g, "").length,
        ),
        c = document.querySelector("#stage .ccnt");
      c && (c.textContent = n + " / 16");
      i.classList.remove("err");
      var ce = document.querySelector("#stage .cerr");
      ce && ce.remove();
      var ch = document.querySelector("#stage .chint");
      ch && ch.classList.remove("low");
      var rb = document.querySelector("#stage [data-a=redeemGo]");
      rb && rb.classList.toggle("off", n < 16);
    }
    if (i.matches(".pdlg input[data-m=name]")) {
      var b = document.querySelector(".pdlg [data-a=saveProfile]");
      b && "1" === b.dataset.base && b.classList.toggle("off", !i.value.trim());
    }
  },
  true,
);
window.__mly = function (a, l) {
  var r = 0,
    c = -1;
  (l || []).forEach(function (g) {
    var W = 14 + 12 * String(g[0]).length;
    if (c < 0) {
      r = 1;
      c = W;
    } else if (c + 4 + W > 96) {
      r++;
      c = W;
    } else c += 4 + W;
  });
  return a[1][1] + 104 + (r ? 22 * r + 3 * (r - 1) : 0) + 4;
};
window.__mlp = function (a, l) {
  return "top" === a[0]
    ? "left:" +
        (a[1][0] - 100) +
        "px;top:" +
        (a[1][1] + 30) +
        "px;display:flex;flex-wrap:wrap;gap:2px 4px;width:92px;justify-content:flex-end"
    : "left:" +
        (a[1][0] + 11) +
        "px;top:" +
        (__mly(a, l) + 5) +
        "px;display:flex;flex-direction:column;gap:8px;width:42px";
};
window.__mjo = function (s, e, a, l) {
  try {
    var H = (s.hands[e] || []).length;
    if (!H) return "";
    var p = a[0],
      x = a[1][0],
      y = a[1][1],
      w = s.won && s.won[e] ? " won" : "",
      i = Array(H + 1).join("<i></i>");
    if ("top" === p)
      return (
        '<div class="mjo t' +
        w +
        '" style="left:' +
        Math.round(x + 32 - (15 * H - 1) / 2) +
        "px;top:" +
        (y + 106) +
        'px">' +
        i +
        "</div>"
      );
    var m = (s.melds[e] || []).length,
      b = __mly(a, l),
      t = m ? b + 5 + Math.ceil(18.26 * m + 8 * (m - 1)) + 4 : b + 1;
    return (
      '<div class="mjo ' +
      ("left" === p ? "l" : "r") +
      w +
      '" style="left:' +
      (x + 22) +
      "px;top:" +
      t +
      'px">' +
      i +
      "</div>"
    );
  } catch (E) {
    return "";
  }
};

/*rs-shot*/ (function () {
  // 全场结算「保存战绩截图」：把领奖台、本场数据和完整的逐局得分画成一张长图。
  // H5：弹出生成好的图，提示「长按图片保存」；小程序（演示）：直接保存，轻提示「已保存到相册」。
  var SKIP = ".bbar,.sb,.cap,.hbar,#demoTab,script,style";
  function n(v) {
    return parseFloat(v) || 0;
  }
  function splitTop(s) {
    var out = [],
      d = 0,
      cur = "";
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      if (ch === "(") d++;
      if (ch === ")") d--;
      if (ch === "," && !d) {
        out.push(cur.trim());
        cur = "";
      } else cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  function grad(bi) {
    var m = /^linear-gradient\((.*)\)$/.exec(bi);
    if (!m) return null;
    var p = splitTop(m[1]),
      dir = 180;
    if (/deg$/.test(p[0])) dir = parseFloat(p.shift());
    else if (/^to /.test(p[0]))
      dir =
        { "to bottom": 180, "to top": 0, "to right": 90, "to left": 270 }[
          p.shift()
        ] || 180;
    return {
      dir: dir,
      stops: p.map(function (s, i, a) {
        var mm = /^(rgba?\([^)]*\)|#[0-9a-fA-F]+|[a-z]+)\s*([\d.]+%)?/.exec(s);
        return [
          mm && mm[2] ? n(mm[2]) / 100 : a.length > 1 ? i / (a.length - 1) : 0,
          mm ? mm[1] : s,
        ];
      }),
    };
  }
  function url(bi) {
    if (!bi || bi === "none") return "";
    var m = /^url\("(.*?)"\)(,|$)/.exec(bi);
    if (m) return m[1];
    m = /^url\(([^)]*)\)/.exec(bi);
    return m ? m[1] : "";
  }
  function ring(bs) {
    // first non-inset shadow with spread and no blur/offset -> ring
    if (!bs || bs === "none") return null;
    var parts = splitTop(bs);
    for (var i = 0; i < parts.length; i++) {
      var s = parts[i];
      if (/inset/.test(s)) continue;
      var c = /(rgba?\([^)]*\)|#[0-9a-fA-F]+)/.exec(s);
      var nums = s
        .replace(c ? c[0] : "", "")
        .trim()
        .split(/\s+/)
        .map(n);
      if (nums.length >= 4 && !nums[0] && !nums[1] && !nums[2] && nums[3] > 0)
        return { c: c ? c[0] : "#fff", w: nums[3] };
    }
    return null;
  }
  function insetRing(bs) {
    if (!bs || bs === "none") return null;
    var parts = splitTop(bs);
    for (var i = 0; i < parts.length; i++) {
      var s = parts[i];
      if (!/inset/.test(s)) continue;
      var c = /(rgba?\([^)]*\)|#[0-9a-fA-F]+)/.exec(s);
      var nums = s
        .replace(c ? c[0] : "", "")
        .replace("inset", "")
        .trim()
        .split(/\s+/)
        .map(n);
      if (nums.length >= 4 && !nums[0] && !nums[1] && !nums[2] && nums[3] > 0)
        return { c: c ? c[0] : "#000", w: nums[3] };
    }
    return null;
  }
  function rr(g, x, y, w, h, r) {
    if (typeof r === "number") r = [r, r, r, r];
    var tl = Math.min(r[0], w / 2, h / 2),
      tr = Math.min(r[1], w / 2, h / 2),
      br = Math.min(r[2], w / 2, h / 2),
      bl = Math.min(r[3], w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + tl, y);
    g.lineTo(x + w - tr, y);
    g.arcTo(x + w, y, x + w, y + tr, tr);
    g.lineTo(x + w, y + h - br);
    g.arcTo(x + w, y + h, x + w - br, y + h, br);
    g.lineTo(x + bl, y + h);
    g.arcTo(x, y + h, x, y + h - bl, bl);
    g.lineTo(x, y + tl);
    g.arcTo(x, y, x + tl, y, tl);
    g.closePath();
  }
  function load(src) {
    return new Promise(function (ok) {
      if (!src) return ok(null);
      var im = new Image();
      im.onload = function () {
        ok(im);
      };
      im.onerror = function () {
        ok(null);
      };
      im.src = src;
    });
  }

  window.__shot = function () {
    var P = document.querySelector("#app>.page");
    if (!P || !P.querySelector(".podium") || !P.querySelector(".fhist"))
      return Promise.resolve(null);
    var fh = P.querySelector(".fhist"),
      bb = P.querySelector(".bbar"),
      st = fh.getAttribute("style"),
      top0 = fh.scrollTop;
    fh.style.bottom = "auto";
    fh.style.height = "auto";
    fh.style.overflow = "visible";
    fh.style.paddingBottom = "14px";
    if (bb) bb.style.visibility = "hidden";
    var PR = P.getBoundingClientRect(),
      S = PR.width / 390,
      list = [],
      imgs = [];
    function R(el) {
      var r = el.getBoundingClientRect();
      return {
        x: (r.left - PR.left) / S,
        y: (r.top - PR.top) / S,
        w: r.width / S,
        h: r.height / S,
      };
    }
    function clipOf(el) {
      var pd = el.closest(".podium");
      return pd && pd !== el ? R(pd) : null;
    }
    function box(el, force) {
      var cs = getComputedStyle(el),
        r = R(el);
      if (!r.w || !r.h || cs.visibility === "hidden") return;
      var rad = [
        n(cs.borderTopLeftRadius),
        n(cs.borderTopRightRadius),
        n(cs.borderBottomRightRadius),
        n(cs.borderBottomLeftRadius),
      ];
      if (force) rad = force;
      if (cs.borderTopLeftRadius.indexOf("%") > 0)
        rad = [r.w / 2, r.w / 2, r.w / 2, r.w / 2];
      list.push({
        t: "box",
        r: r,
        rad: rad,
        bg: cs.backgroundColor,
        gr: grad(cs.backgroundImage),
        bw: n(cs.borderTopWidth),
        bc: cs.borderTopColor,
        ins: insetRing(cs.boxShadow),
        clip: clipOf(el),
      });
    }
    P.querySelectorAll(".podium,.fdata").forEach(function (e) {
      box(e);
    });
    box(fh, [20, 20, 20, 20]);
    P.querySelectorAll(".ht th.me,.ht td.me,.step").forEach(function (e) {
      box(e);
    });
    P.querySelectorAll(".fdata div+div").forEach(function (e) {
      var r = R(e);
      list.push({
        t: "line",
        x1: r.x,
        y1: r.y + 20,
        x2: r.x,
        y2: r.y + 56,
        c: "#EEE4D5",
      });
    });
    P.querySelectorAll(".ht tr+tr td").forEach(function (e) {
      var cs = getComputedStyle(e),
        r = R(e);
      if (n(cs.borderTopWidth))
        list.push({
          t: "line",
          x1: r.x,
          y1: r.y + 0.5,
          x2: r.x + r.w,
          y2: r.y + 0.5,
          c: cs.borderTopColor,
        });
    });
    P.querySelectorAll(".ava,.crown,.dia").forEach(function (e) {
      if (e.closest(SKIP)) return;
      var cs = getComputedStyle(e),
        r = R(e),
        src = url(cs.backgroundImage);
      if (!src || !r.w) return;
      var it = {
        t: "img",
        r: r,
        src: src,
        round: e.classList.contains("ava"),
        size: cs.backgroundSize,
        pos: cs.backgroundPosition,
        ring: e.classList.contains("ava") ? ring(cs.boxShadow) : null,
        clip: clipOf(e),
      };
      list.push(it);
      imgs.push(it);
    });
    P.querySelectorAll(".pp .big,.pp b u.lt").forEach(function (e) {
      box(e);
    });
    var tw = document.createTreeWalker(P, NodeFilter.SHOW_TEXT),
      node,
      rg = document.createRange();
    while ((node = tw.nextNode())) {
      var t = node.nodeValue.replace(/\s+/g, " ").trim(),
        pe = node.parentElement;
      if (!t || !pe || pe.closest(SKIP)) continue;
      var cs = getComputedStyle(pe);
      if (
        cs.visibility === "hidden" ||
        cs.display === "none" ||
        cs.color === "rgba(0, 0, 0, 0)"
      )
        continue;
      rg.selectNodeContents(node);
      var b = rg.getBoundingClientRect();
      if (!b.width) continue;
      var r = {
          x: (b.left - PR.left) / S,
          y: (b.top - PR.top) / S,
          w: b.width / S,
          h: b.height / S,
        },
        lim = null;
      for (var q = pe, i = 0; q && i < 3; q = q.parentElement, i++) {
        var qs = getComputedStyle(q);
        if (qs.overflow === "hidden" || qs.textOverflow === "ellipsis") {
          var qr = R(q);
          lim = qr.x + qr.w;
          break;
        }
      }
      list.push({
        t: "text",
        r: r,
        s: t,
        font:
          cs.fontStyle +
          " " +
          cs.fontWeight +
          " " +
          cs.fontSize +
          " " +
          cs.fontFamily,
        c: cs.color,
        lim: lim,
        ls: n(cs.letterSpacing),
        clip: clipOf(pe),
      });
    }
    var FH = R(fh),
      top = 40,
      H = Math.ceil(FH.y + FH.h + 44 - top);
    if (st === null) fh.removeAttribute("style");
    else fh.setAttribute("style", st);
    fh.scrollTop = top0;
    if (bb) bb.style.visibility = "";
    var foot = FH.y + FH.h + 24;
    return Promise.all(
      imgs.map(function (it) {
        return load(it.src).then(function (im) {
          it.im = im;
        });
      }),
    ).then(function () {
      var k = 2,
        c = document.createElement("canvas");
      c.width = 390 * k;
      c.height = H * k;
      var g = c.getContext("2d");
      g.scale(k, k);
      g.translate(0, -top);
      g.fillStyle = "#F7F2EA";
      g.fillRect(0, top, 390, H);
      list.forEach(function (it) {
        g.save();
        if (it.clip) {
          rr(g, it.clip.x, it.clip.y, it.clip.w, it.clip.h, 20);
          g.clip();
        }
        if (it.t === "box") {
          var r = it.r;
          rr(g, r.x, r.y, r.w, r.h, it.rad);
          if (it.gr) {
            var a = ((it.gr.dir - 90) * Math.PI) / 180,
              cx = r.x + r.w / 2,
              cy = r.y + r.h / 2,
              L =
                Math.abs(r.w * Math.cos(a)) / 2 +
                Math.abs(r.h * Math.sin(a)) / 2,
              lg = g.createLinearGradient(
                cx - Math.cos(a) * L,
                cy - Math.sin(a) * L,
                cx + Math.cos(a) * L,
                cy + Math.sin(a) * L,
              );
            it.gr.stops.forEach(function (s) {
              try {
                lg.addColorStop(Math.max(0, Math.min(1, s[0])), s[1]);
              } catch (e) {}
            });
            g.fillStyle = lg;
            g.fill();
          } else if (it.bg && it.bg !== "rgba(0, 0, 0, 0)") {
            g.fillStyle = it.bg;
            g.fill();
          }
          if (it.ins) {
            g.save();
            g.clip();
            g.lineWidth = it.ins.w * 2;
            g.strokeStyle = it.ins.c;
            rr(g, r.x, r.y, r.w, r.h, it.rad);
            g.stroke();
            g.restore();
          }
          if (it.bw) {
            g.lineWidth = it.bw;
            g.strokeStyle = it.bc;
            rr(
              g,
              r.x + it.bw / 2,
              r.y + it.bw / 2,
              r.w - it.bw,
              r.h - it.bw,
              it.rad.map(function (v) {
                return Math.max(0, v - it.bw / 2);
              }),
            );
            g.stroke();
          }
        } else if (it.t === "line") {
          g.strokeStyle = it.c;
          g.lineWidth = 1;
          g.beginPath();
          g.moveTo(it.x1, it.y1);
          g.lineTo(it.x2, it.y2);
          g.stroke();
        } else if (it.t === "img" && it.im) {
          var r = it.r,
            im = it.im,
            W = im.naturalWidth || im.width,
            Hh = im.naturalHeight || im.height,
            sx = 0,
            sy = 0,
            sw = W,
            sh = Hh,
            dx = r.x,
            dy = r.y,
            dw = r.w,
            dh = r.h;
          var sz = (it.size || "").split(" "),
            ps = (it.pos || "").split(" ");
          if (/px/.test(sz[0]) && /px/.test(ps[0])) {
            // sprite
            var bw = n(sz[0]),
              bh = n(sz[1] || sz[0]),
              fx = W / bw,
              fy = Hh / bh;
            sx = -n(ps[0]) * fx;
            sy = -n(ps[1]) * fy;
            sw = r.w * fx;
            sh = r.h * fy;
          } else if (sz[0] === "cover") {
            var s0 = Math.max(r.w / W, r.h / Hh);
            sw = r.w / s0;
            sh = r.h / s0;
            sx = (W - sw) / 2;
            sy = (Hh - sh) / 2;
          } else if (sz[0] === "contain") {
            var s1 = Math.min(r.w / W, r.h / Hh);
            dw = W * s1;
            dh = Hh * s1;
            dx = r.x + (r.w - dw) / 2;
            dy = r.y + (r.h - dh) / 2;
          }
          if (it.round) {
            g.beginPath();
            g.arc(r.x + r.w / 2, r.y + r.h / 2, r.w / 2, 0, Math.PI * 2);
            g.save();
            g.clip();
            g.fillStyle = "#C5D2E8";
            g.fill();
          }
          try {
            g.drawImage(im, sx, sy, sw, sh, dx, dy, dw, dh);
          } catch (e) {}
          if (it.round) {
            g.restore();
            if (it.ring) {
              g.beginPath();
              g.arc(
                r.x + r.w / 2,
                r.y + r.h / 2,
                r.w / 2 + it.ring.w / 2,
                0,
                Math.PI * 2,
              );
              g.lineWidth = it.ring.w;
              g.strokeStyle = it.ring.c;
              g.stroke();
            }
          }
        } else if (it.t === "text") {
          g.font = it.font;
          g.fillStyle = it.c;
          g.textBaseline = "middle";
          g.textAlign = "left";
          var s = it.s,
            x = it.r.x;
          if (it.lim && x + g.measureText(s).width > it.lim + 0.5) {
            while (s.length > 1 && x + g.measureText(s + "…").width > it.lim)
              s = s.slice(0, -1);
            s += "…";
          }
          if (it.ls) {
            for (var i2 = 0; i2 < s.length; i2++) {
              g.fillText(s[i2], x, it.r.y + it.r.h / 2 + 0.5);
              x += g.measureText(s[i2]).width + it.ls;
            }
          } else g.fillText(s, x, it.r.y + it.r.h / 2 + 0.5);
        }
        g.restore();
      });
      g.font = '400 12px "Noto Sans SC","PingFang SC",sans-serif';
      g.fillStyle = "#ADA493";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText("棋牌好友局 · 好友对局战绩", 195, foot);
      try {
        return c.toDataURL("image/png");
      } catch (e) {
        return null;
      }
    });
  };

  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.className = "show";
    clearTimeout(window.__shotT);
    window.__shotT = setTimeout(function () {
      t.className = "";
    }, 1900);
  }
  function view(src) {
    var st = document.getElementById("stage");
    if (!st) return;
    var m = document.createElement("div");
    m.className = "shotm";
    m.innerHTML =
      '<div class="shotv"><img alt="战绩截图"></div><p>长按图片保存</p><button type="button">关闭</button>';
    m.querySelector("img").src = src;
    m.addEventListener("click", function (e) {
      if (e.target === m || e.target.tagName === "BUTTON") {
        e.stopPropagation();
        m.remove();
      }
    });
    st.appendChild(m);
  }
  document.addEventListener(
    "click",
    function (e) {
      var b =
        e.target && e.target.closest && e.target.closest('[data-a="saveShot"]');
      if (!b) return;
      e.stopPropagation();
      e.preventDefault();
      if (window.__shotBusy) return;
      window.__shotBusy = 1;
      window.__shot().then(
        function (src) {
          window.__shotBusy = 0;
          if (!src) return toast("截图生成失败，请重试");
          window.__shotLast = src;
          if (window.__H5) return view(src);
          try {
            var a = document.createElement("a");
            a.href = src;
            a.download = "战绩截图.png";
            document.body.appendChild(a);
            a.click();
            a.remove();
          } catch (err) {}
          toast("已保存到相册");
        },
        function () {
          window.__shotBusy = 0;
          toast("截图生成失败，请重试");
        },
      );
    },
    true,
  );
})();

/* 本局结算里没出完的牌：一排最多 17 张（步进按可用宽度收紧），再多平分成两排；每张牌占一个可收缩的槽，牌本身不变形 */
window.__lefts = function (a, f) {
  var n = a.length,
    per = n > 17 ? Math.ceil(n / 2) : n,
    rows = [],
    i;
  for (i = 0; i < n; i += per) rows.push(a.slice(i, i + per));
  return (
    '<div class="lfs">' +
    rows
      .map(function (r) {
        return (
          '<div class="lfr">' +
          r
            .map(function (c) {
              return '<i class="lfc">' + f(c) + "</i>";
            })
            .join("") +
          "</div>"
        );
      })
      .join("") +
    "</div>"
  );
};
/*rs-ddz*/ (function () {
  // 斗地主：智能滑选（72C）、点空白放下（19）、癞子打法按钮文案（17）、压不过提示（55）
  var RN = ["3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A", "2"],
    TN = { st: "顺子", ps: "连对", pl0: "飞机" };
  function rk(c) {
    var s = c % 54;
    return s >= 52 ? s - 39 : s >> 2;
  }
  // 打法 / 牌型的读法：顺子、连对、飞机写成「9 到 K」，其余写点数加牌型
  window.__wl = function (t, X, nt) {
    if (!t) return "";
    var r =
      "st" === t.t || "ps" === t.t
        ? X[t.r - ("st" === t.t ? t.n : t.n / 2) + 1] + " 到 " + X[t.r]
        : "p" === t.t[0] && "l" === t.t[1]
          ? X[t.r - t.m + 1] + " 到 " + X[t.r]
          : "";
    return r || ((X[t.r] || "") + " " + (nt ? nt(t) : "")).trim();
  };
  // 划过的牌里找顺子、连对、飞机（D02）：领出时每种牌型取张数最多、再取覆盖点数最多的一手，
  // 各型之间按张数、覆盖点数、飞机 > 连对 > 顺子排序；跟牌时只认能压过上家的同型同长，取最小能压的一手
  function find(els, g) {
    var by = {};
    els.forEach(function (e) {
      var c = +e.dataset.c,
        r = rk(c);
      if (r > 11) return;
      (by[r] = by[r] || []).push({
        c: c,
        x: parseFloat(e.style.left) || 0,
        y: parseFloat(e.style.top) || 0,
      });
    });
    Object.keys(by).forEach(function (r) {
      by[r].sort(function (a, b) {
        return b.y - a.y || b.x - a.x;
      });
    });
    var last =
        g.last && g.lastSeat !== 0 && g.lastSeat !== undefined ? g.last : null,
      list = [];
    [
      ["pl0", 3, 2],
      ["ps", 2, 3],
      ["st", 1, 5],
    ].forEach(function (k, pri) {
      var t = k[0],
        need = k[1],
        min = k[2],
        best = null;
      if (last && last.t !== t) return;
      var req = last
        ? t === "st"
          ? last.n
          : t === "ps"
            ? last.n / 2
            : last.m
        : 0;
      for (var a = 0; a <= 11; a++) {
        for (var b = a; b <= 11 && by[b] && by[b].length >= need; b++) {
          var len = b - a + 1;
          if (req ? len !== req : len < min) continue;
          if (last && b <= last.r) continue;
          var cnt = len * need;
          if (
            !best ||
            (last
              ? b < best.hi
              : cnt > best.cnt || (cnt === best.cnt && len > best.len))
          )
            best = {
              t: t,
              lo: a,
              hi: b,
              cnt: cnt,
              len: len,
              need: need,
              pri: pri,
            };
        }
      }
      if (best) list.push(best);
    });
    list.sort(function (x, y) {
      return y.cnt - x.cnt || y.len - x.len || x.pri - y.pri;
    });
    list.forEach(function (o) {
      var cards = [];
      for (var r = o.lo; r <= o.hi; r++)
        by[r].slice(0, o.need).forEach(function (q) {
          cards.push(q.c);
        });
      o.cards = cards;
    });
    return list;
  }
  function pick(g, i) {
    var sw = g.__sw,
      o = sw.list[i];
    sw.i = i;
    sw.text = TN[o.t] + " " + RN[o.lo] + "–" + RN[o.hi] + " · " + o.cnt + " 张";
    sw.lab = RN[o.lo] + " 到 " + RN[o.hi];
    o.cards.forEach(function (c) {
      g.sel.indexOf(c) < 0 && g.sel.push(c);
    });
  }
  window.__swp = function (r, els, Dt) {
    try {
      if (!r || "ddz" !== r.game || !r.g || !r.g.sel || !els || els.length < 5)
        return false;
      var g = r.g,
        list = find(els, g);
      if (!list.length) return false;
      g.choose = null;
      g.__sw = {
        list: list,
        i: 0,
        all: els.map(function (e) {
          return +e.dataset.c;
        }),
      };
      pick(g, 0);
      window.__swR = r;
      window.__swDt = Dt;
      return true;
    } catch (e) {
      return false;
    }
  };
  window.__swh = function (g) {
    if (!(g && g.__sw && 0 === g.turn && "play" === g.ph)) return "";
    var sw = g.__sw,
      n = sw.list.length,
      nx = n > 1 ? sw.list[(sw.i + 1) % n] : null;
    return (
      '<div class="tipbar swtip"><span>' +
      sw.text +
      "</span><i></i>" +
      (nx
        ? '<b data-sw="next">改为' + TN[nx.t] + "</b>"
        : '<b data-sw="all">全选划过的牌</b>') +
      "</div>"
    );
  };
  // 点牌桌空白处（手牌、按钮、座位以外）放下已选的牌
  window.__blank = function (e, r) {
    try {
      var t = e.target;
      if (
        r &&
        "sss" === r.game &&
        r.g &&
        r.g.arr &&
        r.g.arr.__qs &&
        t &&
        t.closest &&
        t.closest("#app>.page.tb.g-sss") &&
        !t.closest(".pool,.lane,.qsb,.recs,.pk,button")
      ) {
        delete r.g.arr.__qs;
        return true;
      }
      if (
        r &&
        "mj" === r.game &&
        r.g &&
        r.g.__raise &&
        t &&
        t.closest &&
        t.closest("#app>.page.tb.g-mj") &&
        !t.closest(".mjhand .mj,.tingp,button,.pop,.sheet,.dialog,.mask")
      ) {
        r.g.sel = null;
        r.g.__raise = false;
        return true;
      }
      if (
        !r ||
        "ddz" !== r.game ||
        !r.g ||
        !r.g.sel ||
        !r.g.sel.length ||
        !t ||
        !t.closest
      )
        return false;
      if (!t.closest("#app>.page.tb.g-ddz")) return false;
      if (
        t.closest(
          ".hand,.seat,.tbtn,.pill,.choose,.swtip,.mbtn,.cap,.pop,.sheet,.dialog,.mask,.counter,.mei,button,a,input",
        )
      )
        return false;
      r.g.sel.length = 0;
      r.g.choose = null;
      delete r.g.__sw;
      return true;
    } catch (err) {
      return false;
    }
  };
  document.addEventListener(
    "click",
    function (e) {
      var b = e.target && e.target.closest && e.target.closest("[data-sw]");
      if (!b) return;
      e.stopPropagation();
      e.preventDefault();
      var r = window.__swR,
        g = r && r.g;
      if (!g || !g.__sw) return;
      var sw = g.__sw;
      if ("next" === b.dataset.sw && sw.list.length > 1) {
        var cur = sw.list[sw.i].cards;
        g.sel = g.sel.filter(function (c) {
          return cur.indexOf(c) < 0;
        });
        pick(g, (sw.i + 1) % sw.list.length);
      } else {
        sw.all.forEach(function (c) {
          g.sel.indexOf(c) < 0 && g.sel.push(c);
        });
        delete g.__sw;
      }
      g.choose = null;
      window.__swDt && window.__swDt();
    },
    true,
  );
  document.addEventListener(
    "pointerdown",
    function (e) {
      var r = window.__swR,
        g = r && r.g;
      if (!g || !g.__sw) return;
      if (e.target && e.target.closest && e.target.closest(".swtip")) return;
      delete g.__sw;
    },
    true,
  );
  // 滑选时桌心放大当前压到的牌（D02、15）：按住划到第二张牌起出现，松手消失；两副牌时注明第几副
  var M = { on: false, start: null, cur: null, el: null };
  function magOff() {
    M.on = false;
    M.start = M.cur = null;
    if (M.el) {
      M.el.remove();
      M.el = null;
    }
  }
  function magShow(pk) {
    var st = document.getElementById("stage");
    if (!st || !pk) return;
    var c = +pk.dataset.c;
    if (M.cur === c && M.el) return;
    M.cur = c;
    if (!M.el) {
      M.el = document.createElement("div");
      M.el.className = "swmag";
      st.appendChild(M.el);
    }
    var k = pk.cloneNode(true);
    k.classList.remove("sel", "drag");
    k.removeAttribute("data-a");
    var two =
      !!document.querySelector("#app .page.g-ddz .hand.dense") || c >= 54;
    M.el.innerHTML = "";
    M.el.appendChild(k);
    if (two) {
      var t = document.createElement("i");
      t.textContent = "第 " + (c >= 54 ? 2 : 1) + " 副";
      M.el.appendChild(t);
    }
  }
  document.addEventListener(
    "pointerdown",
    function (e) {
      var pk =
        e.target &&
        e.target.closest &&
        e.target.closest("#app .page.g-ddz:not(.spec) .hand .pk");
      magOff();
      if (!pk) return;
      M.on = true;
      M.start = +pk.dataset.c;
    },
    true,
  );
  document.addEventListener(
    "pointermove",
    function (e) {
      if (!M.on) return;
      var el = document.elementFromPoint(e.clientX, e.clientY),
        pk = el && el.closest && el.closest("#app .page.g-ddz .hand .pk");
      if (!pk) return;
      if (!M.el && +pk.dataset.c === M.start) return;
      magShow(pk);
    },
    true,
  );
  document.addEventListener("pointerup", magOff, true);
  document.addEventListener("pointercancel", magOff, true);
})();
/*rs-dle*/ window.__bys = function (h) {
  // 大老二按花色理牌：黑桃、红心、梅花、方块依次排开，组内从大到小
  return h.slice().sort(function (a, b) {
    return (b & 3) - (a & 3) || (b >> 2) - (a >> 2);
  });
};

/*rs-pkd*/ (function () {
  // 双排手牌（72A–72G）紧凑牌角：点数 25（「10」21）、小花色 14，居中放在 18×44 的牌角区（按 72A 牌角框）；
  // 从同一张牌面图里裁出原点数和小花色再缩小，字形与其他手牌一致
  var GL = [
    [4.5, 8.5, 18.5, 34.0, 6.5, 38.5, 19.5, 55.0],
    [4.5, 9.0, 18.0, 34.0, 5.0, 39.0, 21.0, 55.0],
    [4.5, 8.5, 18.5, 34.0, 5.0, 39.0, 21.0, 54.0],
    [4.5, 9.0, 18.0, 34.0, 5.5, 38.5, 20.5, 55.0],
    [4.5, 8.5, 20.5, 33.5, 6.5, 38.5, 19.5, 55.0],
    [4.5, 9.0, 20.5, 33.5, 5.0, 39.0, 21.0, 55.0],
    [4.5, 8.5, 20.5, 33.5, 5.0, 39.0, 21.0, 54.0],
    [4.5, 9.0, 20.5, 33.5, 5.5, 38.5, 20.5, 55.0],
    [5.0, 8.5, 19.0, 34.0, 6.5, 38.5, 19.5, 55.0],
    [5.0, 9.0, 18.5, 34.0, 5.0, 39.0, 21.0, 55.0],
    [5.0, 8.5, 19.0, 34.0, 5.0, 39.0, 21.0, 54.0],
    [5.0, 9.0, 18.5, 34.0, 5.5, 38.0, 20.5, 55.0],
    [5.0, 8.5, 19.0, 34.0, 6.5, 38.5, 19.5, 55.0],
    [5.0, 8.5, 18.5, 34.0, 5.0, 39.0, 21.0, 55.0],
    [5.0, 8.5, 19.0, 34.0, 5.0, 39.0, 21.0, 54.0],
    [5.0, 8.5, 18.5, 34.0, 5.5, 38.5, 20.5, 55.0],
    [4.0, 8.5, 18.0, 33.5, 6.5, 38.5, 19.5, 55.0],
    [4.5, 9.0, 18.0, 33.5, 5.0, 39.0, 21.0, 55.0],
    [4.0, 8.5, 18.0, 33.5, 5.0, 39.0, 21.0, 54.0],
    [4.5, 9.0, 18.0, 33.5, 5.5, 38.5, 20.5, 55.0],
    [5.0, 8.0, 18.5, 34.0, 6.5, 38.5, 19.5, 55.0],
    [5.0, 8.5, 18.5, 34.0, 5.0, 39.0, 21.0, 55.0],
    [5.0, 8.0, 18.5, 34.0, 5.0, 39.0, 21.0, 54.0],
    [5.0, 8.5, 18.5, 34.0, 5.5, 38.5, 20.5, 55.0],
    [4.5, 8.5, 18.5, 34.0, 6.5, 38.5, 19.5, 55.0],
    [4.5, 8.5, 18.0, 34.0, 5.0, 39.0, 21.0, 55.0],
    [4.5, 8.5, 18.5, 34.0, 5.0, 39.0, 21.0, 54.0],
    [4.5, 8.5, 18.0, 34.0, 5.5, 38.0, 20.5, 55.0],
    [4.0, 9.0, 26.5, 33.0, 6.5, 38.5, 19.5, 55.0],
    [4.0, 9.5, 26.5, 33.0, 5.0, 39.0, 21.0, 55.0],
    [4.0, 9.0, 26.5, 33.0, 5.0, 39.0, 21.0, 54.0],
    [4.0, 9.5, 26.5, 33.0, 5.5, 38.5, 20.5, 55.0],
    [4.5, 8.5, 18.5, 34.0, 6.5, 38.5, 19.5, 55.0],
    [4.5, 9.0, 18.5, 34.0, 5.0, 39.0, 21.0, 55.0],
    [4.5, 8.5, 18.5, 34.0, 5.0, 39.0, 21.0, 54.0],
    [4.5, 9.0, 18.5, 34.0, 5.5, 38.0, 20.5, 55.0],
    [5.0, 8.5, 19.0, 37.0, 6.5, 38.5, 19.5, 55.0],
    [5.0, 8.5, 19.0, 37.0, 5.0, 39.0, 21.0, 55.0],
    [5.0, 8.5, 19.0, 37.0, 5.0, 39.0, 21.0, 54.0],
    [5.0, 8.5, 19.0, 37.0, 5.5, 38.5, 20.5, 55.0],
    [5.5, 8.5, 20.5, 33.5, 6.5, 38.5, 19.5, 55.0],
    [5.5, 9.0, 20.5, 33.5, 5.0, 39.0, 21.0, 55.0],
    [5.5, 8.5, 20.5, 33.5, 5.0, 39.0, 21.0, 54.0],
    [5.5, 9.0, 20.5, 33.5, 5.5, 38.5, 20.5, 55.0],
    [4.5, 8.5, 20.5, 33.5, 6.5, 38.5, 19.5, 55.0],
    [4.5, 9.0, 20.5, 33.5, 5.0, 39.0, 21.0, 55.0],
    [4.5, 8.5, 20.5, 34.0, 5.0, 39.0, 21.0, 54.0],
    [4.5, 9.0, 20.5, 33.5, 5.5, 38.5, 20.5, 55.0],
    [4.5, 8.5, 19.0, 33.5, 6.5, 38.5, 19.5, 55.0],
    [4.5, 8.5, 19.0, 33.5, 5.0, 39.0, 21.0, 55.0],
    [4.5, 8.5, 19.0, 34.0, 5.0, 39.0, 21.0, 54.0],
    [4.5, 8.5, 19.0, 33.5, 5.5, 38.5, 20.5, 55.0],
  ];
  window.__pkd = function (e, n, w) {
    if (e >= 52) return "";
    var k = n / 68,
      L = (n * 94) / 68,
      g = GL[e],
      c = e % 9,
      r = Math.floor(e / 9);
    function crop(x0, y0, x1, y1, q, cx, cy) {
      var W = (x1 - x0) * q * k,
        H = (y1 - y0) * q * k;
      return (
        '<i style="left:' +
        (cx * k - W / 2).toFixed(2) +
        "px;top:" +
        (cy * k - H / 2).toFixed(2) +
        "px;width:" +
        W.toFixed(2) +
        "px;height:" +
        H.toFixed(2) +
        "px;background-size:" +
        (9 * n * q).toFixed(2) +
        "px " +
        (7 * L * q).toFixed(2) +
        "px;background-position:" +
        (-(c * n + x0 * k) * q).toFixed(2) +
        "px " +
        (-(r * L + y0 * k) * q).toFixed(2) +
        'px"></i>'
      );
    }
    var ten = g[2] - g[0] > 18,
      qr = (ten ? 21 : 25) / 35.1,
      cw = Math.min(w || 27.5, 27.5);
    return (
      '<u class="pkc pkd" style="width:' +
      ((cw - 1.5) * k).toFixed(2) +
      "px;height:" +
      (59.5 * k).toFixed(2) +
      'px">' +
      crop(g[0], g[1], g[2], g[3], qr, 8.15, 11.5) +
      crop(g[4], g[5], g[6], g[7], 14 / 18.2, 8.2, 31) +
      "</u>"
    );
  };
})();
/*rs-mj*/ (function () {
  // 麻将：手牌按花色断行、「听」角标、常驻「听 N 种」入口与面板（23B）、点牌同张高亮（23C）
  var LT = ["一", "二", "三", "四", "五", "六", "七", "八", "九"],
    RT = ["万", "筒", "条"],
    OT = ["东", "南", "西", "北", "中", "發", "白"];
  function nm(k) {
    return k < 27 ? LT[k % 9] + RT[(k / 9) | 0] : OT[k - 27];
  }
  function suit(k) {
    return k < 27 ? (k / 9) | 0 : 3;
  }
  // 上排放前面的整门花色，断在两门之间；单门超过 8 张时断在面子之间（不拆刻子、对子、顺子）
  var MEMO = {};
  function cover(c, zi) {
    // 这一门最多能组成面子（刻、顺、对）的张数
    var key = (zi ? "z" : "") + c.join(""),
      i = 0;
    if (MEMO[key] !== undefined) return MEMO[key];
    while (i < c.length && !c[i]) i++;
    if (i === c.length) return (MEMO[key] = 0);
    c[i]--;
    var b = cover(c, zi);
    c[i]++;
    if (c[i] >= 3) {
      c[i] -= 3;
      b = Math.max(b, 3 + cover(c, zi));
      c[i] += 3;
    }
    if (c[i] >= 2) {
      c[i] -= 2;
      b = Math.max(b, 2 + cover(c, zi));
      c[i] += 2;
    }
    if (!zi && i <= 6 && c[i + 1] && c[i + 2]) {
      c[i]--;
      c[i + 1]--;
      c[i + 2]--;
      b = Math.max(b, 3 + cover(c, zi));
      c[i]++;
      c[i + 1]++;
      c[i + 2]++;
    }
    return (MEMO[key] = b);
  }
  function cnt(arr, su) {
    var c = su < 3 ? [0, 0, 0, 0, 0, 0, 0, 0, 0] : [0, 0, 0, 0, 0, 0, 0];
    arr.forEach(function (k) {
      c[su < 3 ? k % 9 : k - 27]++;
    });
    return c;
  }
  window.__mjk = function (e, m) {
    var N = e.length;
    if (N <= 8) return 0;
    var need = N - 8,
      cap = Math.max(
        need,
        Math.min(N - 1, Math.floor((294 - 82 * Math.max(0, m - 1)) / 40)),
      ),
      k;
    for (k = need; k <= cap; k++) if (suit(e[k - 1]) !== suit(e[k])) return k;
    var best = need,
      bs = -1;
    for (k = need; k <= cap; k++) {
      var su = suit(e[k]),
        all = e.filter(function (x) {
          return suit(x) === su;
        }),
        pre = e.slice(0, k).filter(function (x) {
          return suit(x) === su;
        }),
        post = e.slice(k).filter(function (x) {
          return suit(x) === su;
        });
      var zi = su === 3,
        sc = cover(cnt(pre, su), zi) + cover(cnt(post, su), zi),
        whole = cover(cnt(all, su), zi);
      if (sc === whole && e[k - 1] !== e[k]) return k;
      var v = sc * 2 + (e[k - 1] !== e[k] ? 1 : 0);
      if (v > bs) {
        bs = v;
        best = k;
      }
    }
    return best;
  };
  function waits(g, ut, opt, hand) {
    var w = [];
    for (var a = 0; a < (g.sc ? 27 : 34); a++) {
      var r = ut(hand.concat([a]), g.melds[0], opt);
      r && w.push([a, r]);
    }
    return w;
  }
  // 轮到自己打牌时：打出后即可听牌的手牌
  window.__mjtg = function (t, ut, opt) {
    try {
      var g = t.g;
      if (!g) return null;
      // 稳健出牌抬起的牌：不再轮到自己打牌时落回
      if (
        g.__raise &&
        !(
          0 === g.turn &&
          0 === g.need &&
          "play" === g.ph &&
          !(g.ask && g.ask.pending) &&
          !t.auto
        )
      ) {
        g.sel = null;
        g.__raise = false;
      }
      if ("play" !== g.ph || 0 !== g.turn || g.won[0] || g.ask) return null;
      var h = g.hands[0];
      if (h.length + 3 * g.melds[0].length !== 14) return null;
      var S = new Map(),
        done = {};
      for (var i = 0; i < h.length; i++) {
        var k = h[i];
        if (done[k]) continue;
        done[k] = 1;
        var rest = h.slice();
        rest.splice(i, 1);
        var n = 0;
        for (var a = 0; a < (g.sc ? 27 : 34); a++)
          if (ut(rest.concat([a]), g.melds[0], opt)) n++;
        if (n) S.set(k, n);
      }
      return S.size ? S : null;
    } catch (e) {
      return null;
    }
  };
  // 听角标的类名：听 N（N 是打出后能胡几种）
  window.__mjtc = function (TG, k) {
    return TG && TG.has(k) ? " tg tg" + Math.min(TG.get(k), 13) : "";
  };
  // 长按 / 抬起时的听牌条（23、23D）：打出后听哪几张、各未见几张和基础番；一行放 2 种
  window.__mjbar = function (t, g, rest, k, w, E) {
    var raise = !!g.__raise;
    if (!w.length)
      return raise
        ? ""
        : '<div class="tingp"><span class="tp">已选' +
            E.nm(k) +
            "</span><em>松手不打出</em></div>";
    var items = w
      .map(function (x) {
        var left = __tleft(g, rest, k, x),
          hu = E.ut(rest.concat([x]), g.melds[0], E.opt),
          tx = "";
        if (hu) {
          tx =
            (hu.qing && hu.type !== "清一色" ? "清一色" : "") +
            (hu.qing && hu.type === "平胡" ? "" : hu.type);
          if (E.fan) tx += " " + E.fan(hu) + " 番";
        }
        return (
          '<span class="tw2' +
          (left ? "" : " z") +
          '">' +
          E.bt(x, { r: 1 }) +
          "<span><b>未见 " +
          left +
          "</b><i>" +
          tx +
          "</i></span></span>"
        );
      })
      .join("");
    return (
      '<div class="tingp tb2"><span class="tt"><b>打出' +
      E.nm(k) +
      "后听</b><i>" +
      (raise ? "再点一次打出" : "松手不打出") +
      '</i></span><span class="twg">' +
      items +
      "</span></div>"
    );
  };
  // 稳健出牌（默认）：点一下抬起，再点同一张才打出；菜单开了「单击出牌」或上滑时直接打出
  window.__mjtap = function (g, k, i, force, store) {
    if (
      force ||
      (store && store.tap1) ||
      (g.__raise && g.sel === i && g.selK === k)
    ) {
      g.sel = null;
      g.__raise = false;
      return true;
    }
    g.sel = i;
    g.selK = k;
    g.__raise = true;
    return false;
  };
  // 最新弃牌：落下时短亮一下，之后只留金色角标
  window.__lg = function (a, b) {
    return a && b ? a.slice(0, -1) + "," + b.slice(10) : a || b || "";
  };
  // 听牌状态（13 张时）
  window.__mjw = function (t, ut, opt) {
    try {
      var g = t.g;
      if (!g || "play" !== g.ph || g.won[0]) return null;
      var h = g.hands[0];
      if (h.length + 3 * g.melds[0].length !== 13) return null;
      var w = waits(g, ut, opt, h);
      return w.length ? w : null;
    } catch (e) {
      return null;
    }
  };
  window.__mjtb = function (t, ut, opt, top) {
    var w = __mjw(t, ut, opt);
    if (!w) {
      window.__tingOpen = false;
      return "";
    }
    return (
      '<button class="pill tgb' +
      (window.__tingOpen ? " on" : "") +
      '" data-a="mjTing" style="left:206px;top:' +
      top +
      'px">听 ' +
      w.length +
      " 种</button>"
    );
  };
  window.__mjtp = function (t, ut, opt, bt, fan) {
    var g = t.g;
    if (!window.__tingOpen || !g || g.ask) return "";
    var w = __mjw(t, ut, opt);
    if (!w) return "";
    var hand = g.hands[0];
    var items = w
      .map(function (x) {
        var left = __tleft(g, hand, -1, x[0]);
        return (
          '<span class="tw' +
          (left ? "" : " z") +
          '">' +
          bt(x[0], { r: 1 }) +
          "<i>未见 " +
          left +
          "</i></span>"
        );
      })
      .join("");
    var tp = [],
      fs = [];
    w.forEach(function (x) {
      tp.indexOf(x[1].type) < 0 && tp.push(x[1].type);
      if (fan) {
        var f = fan(x[1]);
        fs.push(f);
      }
    });
    var txt = tp.join(" / ");
    if (fs.length) {
      var lo = Math.min.apply(null, fs),
        hi = Math.max.apply(null, fs);
      txt += " · 点炮 " + (lo === hi ? lo : lo + "–" + hi) + " 番";
    }
    return (
      '<div class="tingp tgp"><span class="tp">听牌中 · 胡</span>' +
      items +
      "<em>" +
      txt +
      "</em></div>"
    );
  };

  // 点牌河或副露里的牌：桌上同张描金，提示「九万 · 桌上已见 N 张，还剩 M 张」；按住自己的手牌时同样高亮
  function kindOf(e) {
    var w = parseFloat(e.style.width),
      h = parseFloat(e.style.height),
      p = (e.style.backgroundPosition || "").split(" ");
    if (!w || !h || p.length < 2 || e.classList.contains("mjb")) return -1;
    var k =
      Math.round(-parseFloat(p[0]) / w) + 9 * Math.round(-parseFloat(p[1]) / h);
    return k >= 0 && k < 34 ? k : -1;
  }
  var HL = null,
    MO = null,
    TT = 0;
  function tiles() {
    return [].slice.call(document.querySelectorAll("#app .page.g-mj .mj"));
  }
  function apply() {
    if (!HL) return;
    tiles().forEach(function (e) {
      var on = kindOf(e) === HL.k;
      e.classList.toggle("hl", on);
    });
  }
  function off() {
    HL = null;
    clearTimeout(TT);
    TT = 0;
    if (MO) {
      MO.disconnect();
      MO = null;
    }
    document.querySelectorAll("#app .mj.hl").forEach(function (e) {
      e.classList.remove("hl");
    });
    document.querySelectorAll("#stage .tgc").forEach(function (e) {
      e.remove();
    });
  }
  function on(k, ms, tip) {
    off();
    HL = { k: k };
    apply();
    var app = document.getElementById("app");
    if (app && window.MutationObserver) {
      MO = new MutationObserver(function () {
        MO &&
          (MO.disconnect(),
          apply(),
          MO.observe(app, { childList: true, subtree: true }));
      });
      MO.observe(app, { childList: true, subtree: true });
    }
    if (tip) {
      var seen = tiles().filter(function (e) {
          return kindOf(e) === k;
        }).length,
        st = document.getElementById("stage");
      if (st) {
        var d = document.createElement("div");
        d.className = "tingp tgc";
        d.textContent =
          nm(k) +
          " · 桌上已见 " +
          seen +
          " 张，还剩 " +
          Math.max(0, 4 - seen) +
          " 张";
        st.appendChild(d);
      }
    }
    TT = ms ? setTimeout(off, ms) : 0;
  }
  window.__mjhl = off;
  document.addEventListener(
    "click",
    function (e) {
      var t =
        e.target && e.target.closest && e.target.closest("#app .page.g-mj .mj");
      if (!t || t.closest("[data-a]") || t.hasAttribute("data-a")) return;
      var k = kindOf(t);
      if (k < 0) return;
      on(k, 1500, true);
    },
    true,
  );
  var HP = null;
  document.addEventListener(
    "pointerdown",
    function (e) {
      var t =
        e.target &&
        e.target.closest &&
        e.target.closest("#app .mjhand .mj[data-a=mjSel]");
      if (!t) return;
      var k = kindOf(t);
      if (k < 0) return;
      clearTimeout(HP);
      HP = setTimeout(function () {
        on(k, 0, false);
      }, 350);
    },
    true,
  );
  function up() {
    clearTimeout(HP);
    if (HL && !TT) off();
  }
  document.addEventListener("pointerup", up, true);
  document.addEventListener("pointercancel", up, true);
})();
/*rs-sss*/ (function () {
  // 十三支：牌型快选条（28B）、待摆区两排 + 理牌（06）、牌桌逐道开牌（29A）
  var TN = ["对子", "两对", "三条", "顺子", "同花", "葫芦", "铁支", "同花顺"];
  function O(c) {
    var v = 3 + (c >> 2);
    return v === 15 ? 2 : v;
  } // 十三支点数：A=14，2 最小
  function su(c) {
    return c & 3;
  }
  function byRank(cards) {
    var m = {};
    cards.forEach(function (c) {
      (m[O(c)] = m[O(c)] || []).push(c);
    });
    Object.keys(m).forEach(function (k) {
      m[k].sort(function (a, b) {
        return b - a;
      });
    });
    return m;
  }
  function straights(cards, flush) {
    // 5 张连续（含 A2345），每个点数取一张；flush=true 时要求同花
    var out = [],
      groups = flush
        ? [0, 1, 2, 3].map(function (s) {
            return cards.filter(function (c) {
              return su(c) === s;
            });
          })
        : [cards];
    groups.forEach(function (g) {
      var m = byRank(g);
      for (var hi = 14; hi >= 5; hi--) {
        var rs =
            hi === 5 ? [5, 4, 3, 2, 14] : [hi, hi - 1, hi - 2, hi - 3, hi - 4],
          ok = rs.every(function (r) {
            return m[r] && m[r].length;
          });
        if (ok)
          out.push(
            rs.map(function (r) {
              return m[r][0];
            }),
          );
      }
    });
    return out;
  }
  function combos(cards, t) {
    var m = byRank(cards),
      R = Object.keys(m)
        .map(Number)
        .sort(function (a, b) {
          return b - a;
        }),
      out = [];
    var pairs = R.filter(function (r) {
        return m[r].length >= 2;
      }),
      trips = R.filter(function (r) {
        return m[r].length >= 3;
      });
    if (t === 0)
      pairs.forEach(function (r) {
        out.push(m[r].slice(0, 2));
      });
    if (t === 1)
      for (var i = 0; i < pairs.length; i++)
        for (var j = i + 1; j < pairs.length; j++)
          out.push(m[pairs[i]].slice(0, 2).concat(m[pairs[j]].slice(0, 2)));
    if (t === 2)
      trips.forEach(function (r) {
        out.push(m[r].slice(0, 3));
      });
    if (t === 3) out = straights(cards, false);
    if (t === 4)
      [0, 1, 2, 3].forEach(function (s) {
        var g = cards
          .filter(function (c) {
            return su(c) === s;
          })
          .sort(function (a, b) {
            return O(b) - O(a);
          });
        if (g.length >= 5) out.push(g.slice(0, 5));
      });
    if (t === 5)
      trips.forEach(function (r) {
        pairs
          .filter(function (p) {
            return p !== r;
          })
          .slice()
          .reverse()
          .forEach(function (p) {
            out.push(m[r].slice(0, 3).concat(m[p].slice(0, 2)));
          });
      });
    if (t === 6)
      R.filter(function (r) {
        return m[r].length >= 4;
      }).forEach(function (r) {
        out.push(m[r].slice(0, 4));
      });
    if (t === 7) out = straights(cards, true);
    return out;
  }
  function isSF(c) {
    if (c.length !== 5) return false;
    var s = su(c[0]);
    if (
      !c.every(function (x) {
        return su(x) === s;
      })
    )
      return false;
    var r = c.map(O).sort(function (a, b) {
      return b - a;
    });
    return (
      (r[0] - r[4] === 4 && new Set(r).size === 5) || r.join() === "14,5,4,3,2"
    );
  }
  function all(g) {
    return g.hands[0].slice();
  }
  window.__qsbar = function (g, top) {
    var a = g.arr,
      q = a.__qs,
      cs = all(g);
    return (
      '<div class="qsb" style="top:' +
      top +
      'px">' +
      TN.map(function (n, i) {
        var ok = combos(cs, i).length > 0;
        return (
          '<button class="' +
          (q && q.t === i ? "on" : ok ? "" : "off") +
          '" data-a="' +
          (ok ? "qs" : "qsx") +
          '" data-i="' +
          i +
          '">' +
          n +
          "</button>"
        );
      }).join("") +
      "</div>"
    );
  };
  window.__qsh = function (arr, c) {
    var q = arr && arr.__qs;
    return q && q.set.indexOf(c) >= 0 ? "qh" : "";
  };
  window.__qst = function (g, n) {
    var q = g.arr.__qs;
    if (!q) return "待摆 " + n + " 张   ·   点选或拖到牌槽";
    return (
      TN[q.t] +
      " " +
      (q.i + 1) +
      "/" +
      q.n +
      (q.t !== 7 && isSF(q.set) ? " · 实为同花顺" : "") +
      " · 点牌槽放入"
    );
  };
  window.__qsc = function (g, t) {
    // 点胶囊：再点同一个换下一组
    var a = g.arr,
      list = combos(all(g), t);
    if (!list.length) return;
    var q = a.__qs,
      i = q && q.t === t ? (q.i + 1) % list.length : 0;
    a.__qs = { t: t, i: i, n: list.length, set: list[i] };
    g.pick = null;
  };
  window.__qsl = function (g, k, toast) {
    // 点一道：把高亮的这组放进去
    var a = g.arr,
      q = a && a.__qs;
    if (!q) return false;
    var cap = k === "head" ? 3 : 5,
      keep = a[k].filter(function (c) {
        return q.set.indexOf(c) < 0;
      });
    if (keep.length + q.set.length > cap) {
      toast && toast("这一道放不下这组牌");
      return true;
    }
    ["head", "mid", "tail"].forEach(function (x) {
      a[x] = a[x].filter(function (c) {
        return q.set.indexOf(c) < 0;
      });
    });
    a[k] = keep.concat(q.set).sort(function (x, y) {
      return O(y) - O(x) || y - x;
    });
    delete a.__qs;
    g.pick = null;
    return true;
  };
  window.__qsx = function (g) {
    if (g && g.arr && g.arr.__qs) {
      delete g.arr.__qs;
      return true;
    }
    return false;
  };
  window.__bys2 = function (h) {
    return h.slice().sort(function (a, b) {
      return su(b) - su(a) || O(b) - O(a);
    });
  };

  // ===== 摆牌页（28 / 06 / 28B / 66 / 67，12-17 晚版）=====
  // 摆牌区上移 20；推荐摆法写成「头对 2 · 葫芦 · 同花顺」，已采用的带「✓」；快选条两排各 4 个；
  // 底部固定「撤销 / 重摆 / 确认」；倒水时两道描红、能换一对改好就给「一键交换」。
  var RNM = { 11: "J", 12: "Q", 13: "K", 14: "A" },
    SUITC = ["♦", "♣", "♥", "♠"],
    LK = ["head", "mid", "tail"],
    LNAME = { head: "头道", mid: "中道", tail: "尾道" };
  function rnm(v) {
    return RNM[v] || String(v);
  }
  function cnm(c) {
    return rnm(O(c)) + SUITC[su(c)];
  }
  function sortL(a) {
    return a.sort(function (x, y) {
      return O(y) - O(x) || y - x;
    });
  }
  function sigOf(a) {
    return JSON.stringify([a.head, a.mid, a.tail]);
  }
  function laneOf(a, c) {
    for (var i = 0; i < 3; i++) if (a[LK[i]].indexOf(c) >= 0) return LK[i];
    return null;
  }
  function evl(E, a, k) {
    return k === "head" ? E.K(a[k]) : E.Z(a[k]);
  }
  function bad(E, a) {
    if (a.head.length !== 3 || a.mid.length !== 5 || a.tail.length !== 5)
      return null;
    return E.R(E.Z(a.tail), E.Z(a.mid)) < 0
      ? ["tail", "mid"]
      : E.R(E.Z(a.mid), E.K(a.head)) < 0
        ? ["mid", "head"]
        : null;
  }
  function findSwap(E, a) {
    // 只换一对牌就能摆正的换法，取三道牌型合计最高的一种
    var best = null;
    [
      ["head", "mid"],
      ["head", "tail"],
      ["mid", "tail"],
    ].forEach(function (p) {
      a[p[0]].forEach(function (x) {
        a[p[1]].forEach(function (y) {
          var n = {
            head: a.head.slice(),
            mid: a.mid.slice(),
            tail: a.tail.slice(),
          };
          n[p[0]][n[p[0]].indexOf(x)] = y;
          n[p[1]][n[p[1]].indexOf(y)] = x;
          if (bad(E, n)) return;
          var sc = E.Z(n.tail)[0] + E.Z(n.mid)[0] + E.K(n.head)[0];
          if (
            !best ||
            sc > best.sc ||
            (sc === best.sc && E.R(E.Z(n.tail), E.Z(best.arr.tail)) > 0)
          )
            best = { a: x, b: y, la: p[0], lb: p[1], arr: n, sc: sc };
        });
      });
    });
    return best;
  }
  function same(a, r) {
    return LK.every(function (k) {
      return (
        a[k].length === r[k].length &&
        a[k].slice().sort().join() === r[k].slice().sort().join()
      );
    });
  }
  function recLabel(E, r) {
    var h = E.K(r.head),
      m = byRank(r.head),
      ks = Object.keys(m)
        .map(Number)
        .sort(function (x, y) {
          return y - x;
        }),
      head;
    if (h[0] === 1)
      head =
        "头对 " +
        rnm(
          ks.filter(function (k) {
            return m[k].length === 2;
          })[0],
        );
    else if (h[0] === 3) head = "头三条 " + rnm(ks[0]);
    else head = "头 " + rnm(ks[0]) + " 高";
    return [head, E.q[E.Z(r.mid)[0]], E.q[E.Z(r.tail)[0]]];
  }
  function undoHook(g) {
    // 每次重绘时比对摆法：变了就把上一步压栈（一次拖动里的连续几步并成一步）
    var sig = sigOf(g.arr),
      B = window.__ssB || 0;
    if (g.__usig === undefined) {
      g.__usig = sig;
      g.__undo = [];
      return;
    }
    if (sig === g.__usig) return;
    if (g.__uskip) g.__uskip = 0;
    else if (B && g.__ub === B) {
    } else g.__undo.push(g.__usig);
    g.__rst = sig === "[[],[],[]]" && g.__undo.length > 0;
    g.__ub = B;
    g.__usig = sig;
  }
  window.__ssa = function (t, g, E) {
    window.__ssR = t;
    window.__ssE = E;
    var a = g.arr,
      placed = a.head.concat(a.mid, a.tail),
      pool = g.hands[0].filter(function (c) {
        return placed.indexOf(c) < 0;
      }),
      done = g.done[0],
      q = E.q;
    undoHook(g);
    if (g.pick != null && g.hands[0].indexOf(g.pick) < 0) g.pick = null;
    var r = done ? null : bad(E, a),
      full = placed.length === 13,
      ok = full && !r,
      sw = null,
      h = "";
    if (r) {
      var sg = sigOf(a);
      if (!g.__swc || g.__swc.sig !== sg)
        g.__swc = { sig: sg, v: findSwap(E, a) };
      sw = g.__swc.v;
    }
    var mv = g.__mv && Date.now() - g.__mv.t < 1400 ? g.__mv.set : null;
    h +=
      '<div class="others">' +
      t.seats
        .slice(1)
        .map(function (p, i) {
          return (
            "<div>" +
            E.gt(p.ava, 32) +
            "<b>" +
            p.name +
            '</b><span class="' +
            (g.done[i + 1] ? "d" : "ing") +
            '">' +
            (g.done[i + 1] ? "已摆好" : "摆牌中") +
            "</span></div>"
          );
        })
        .join("") +
      "</div>";
    h += done
      ? '<h2 class="arr-t dn">已提交</h2><span class="arr-s dn">最终摆法</span>'
      : '<h2 class="arr-t">摆牌</h2><span class="arr-s">尾道 ≥ 中道 ≥ 头道</span>' +
        E.ct("left:330px;top:146px");
    LK.forEach(function (k, i) {
      var cap = k === "head" ? 3 : 5,
        cards = a[k],
        nm = cards.length === cap ? q[evl(E, a, k)[0]] : "待摆";
      h +=
        '<div class="lane' +
        (r && r.indexOf(k) >= 0 ? " bad" : "") +
        '" data-a="lane" data-k="' +
        k +
        '" style="top:' +
        (196 + 94 * i) +
        'px"><span>' +
        LNAME[k] +
        '</span><b class="' +
        (nm === "待摆" ? "w" : "") +
        '">' +
        nm +
        "</b>";
      for (var j = 0; j < cap; j++) {
        var c = cards[j];
        if (c === undefined) {
          h += '<i class="slot" style="left:' + (76 + 56 * j) + 'px"></i>';
          continue;
        }
        var cls = [
          __qsh(a, c),
          g.pick === c ? "lsel" : "",
          sw && (c === sw.a || c === sw.b) ? "cf" : "",
          mv && mv.indexOf(c) >= 0 ? "qh" : "",
        ]
          .filter(Boolean)
          .join(" ");
        h += E.mt(c, {
          w: 52,
          a: done ? "" : "unplace",
          cls: cls,
          st: "position:absolute;left:" + (76 + 56 * j) + "px;top:8px",
        });
      }
      h += "</div>";
    });
    if (sw) {
      var xa = 118 + 56 * a[sw.la].indexOf(sw.a),
        xb = 118 + 56 * a[sw.lb].indexOf(sw.b),
        li = Math.max(LK.indexOf(sw.la), LK.indexOf(sw.lb));
      h +=
        '<i class="swb" style="left:' +
        ((xa + xb) / 2 - 13) +
        "px;top:" +
        (196 + 94 * li - 16) +
        'px">⇅</i>';
    }
    if (!done) {
      h +=
        '<div class="recs"><span>推荐</span>' +
        (g.recs
          ? g.recs
              .map(function (rc, i) {
                var on = full && same(a, rc),
                  tx = recLabel(E, rc).join(" · ");
                return (
                  '<button class="' +
                  (on ? "on" : "") +
                  (tx.length + (on ? 2 : 0) > 16 ? " tight" : "") +
                  '" data-a="rec" data-i="' +
                  i +
                  '">' +
                  (on ? "✓ " : "") +
                  tx +
                  "</button>"
                );
              })
              .join("")
          : "<em>计算中…</em>") +
        "</div>";
      h += __qsbar(g, 518);
    }
    var sp = !done && g.sp && g.sp[0];
    if (r) {
      var l1 =
          (window.__fdiff && __fdiff(LNAME, r, a, E.Z, E.K)) ||
          LNAME[r[0]] +
            q[evl(E, a, r[0])[0]] +
            "小于" +
            LNAME[r[1]] +
            q[evl(E, a, r[1])[0]],
        l2 = "点推荐摆法一键改好";
      if (sw) {
        var ch = [r[0], r[1], sw.la, sw.lb].filter(function (k, i, arr) {
          return (
            arr.indexOf(k) === i &&
            (k === sw.la || k === sw.lb) &&
            q[evl(E, sw.arr, k)[0]] !== q[evl(E, a, k)[0]]
          );
        })[0];
        l2 =
          "交换" +
          LNAME[sw.la] +
          " " +
          cnm(sw.a) +
          " 和" +
          LNAME[sw.lb] +
          " " +
          cnm(sw.b) +
          "，" +
          (ch ? LNAME[ch] + "变" + q[evl(E, sw.arr, ch)[0]] : "不再倒水");
      }
      h +=
        '<div class="dwarn' +
        (sw ? "" : " ns") +
        '"><b>' +
        l1 +
        "</b><span>" +
        l2 +
        "</span>" +
        (sw ? '<button data-a="sssSwap">一键交换</button>' : "") +
        "</div>";
    }
    if (!done) {
      var tx2 = pool.length
        ? a.__qs
          ? __qst(g, pool.length)
          : "待摆 " +
            pool.length +
            " 张 · " +
            (g.__rst && pool.length === 13
              ? "点「撤销」恢复刚才的摆法"
              : "点选或拖到牌槽")
        : ok
          ? '<i class="ph">先后点两张牌可互换位置，也可以拖到另一道</i>'
          : "";
      h += '<p class="pool-t">' + tx2 + "</p>";
      if (pool.length)
        h +=
          '<button class="pill lp ' +
          (window.__lipai ? "on" : "") +
          '" data-a="lipai" style="left:290px;top:583px"><svg class="lpi" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2.5 4H13.5M2.5 8H10M2.5 12H6.5" stroke-width="1.5" stroke-linecap="round" stroke="#fff"/></svg>' +
          (window.__lipai ? "按点数排" : "按花色排") +
          "</button>";
      // 特殊牌型按钮在 704：待摆区有第二排时改成一排叠放，给它让位
      var list = window.__lipai ? __bys2(pool) : pool,
        one = sp && list.length > 7,
        stp = one ? 312 / (list.length - 1) : 50;
      h +=
        '<div class="pool">' +
        list
          .map(function (c, e) {
            return E.mt(c, {
              w: 46,
              a: "pick",
              sel: g.pick === c,
              cls: __qsh(a, c),
              st:
                "left:" +
                (16 + stp * (one || e < 7 ? e : e - 7)) +
                "px;top:" +
                (one || e < 7 ? 0 : 68) +
                "px;" +
                E.Qt("deal", "dealIn", 260, 40 * e),
            });
          })
          .join("") +
        "</div>";
      if (sp)
        h +=
          '<button class="tbtn gold" data-a="sssSp" style="left:52px;top:704px;width:286px;height:40px;line-height:40px;font-size:15px">按' +
          g.sp[0].name +
          '提交<small class="spn2">基值 ' +
          g.sp[0].pts +
          "，按对手分别结算</small></button>";
      h +=
        '<button class="tbtn ' +
        (g.__undo && g.__undo.length ? "blue" : "gray") +
        '" data-a="sssUndo" style="left:16px;top:752px;width:96px">撤销</button>' +
        '<button class="tbtn ' +
        (placed.length ? "blue" : "gray") +
        '" data-a="reset" style="left:120px;top:752px;width:96px">重摆</button>' +
        '<button class="tbtn ' +
        (ok ? "or" : "gray") +
        '" data-a="sssOk" style="left:224px;top:752px;width:150px">确认</button>';
    } else {
      h +=
        '<button class="tbtn wait" style="left:52px;top:752px;width:286px">已提交，等待' +
        (t.seats
          .filter(function (p, i) {
            return !g.done[i];
          })
          .map(function (p) {
            return p.name;
          })
          .join("、") || "比牌") +
        "</button>";
    }
    return h;
  };
  function liveG() {
    var t = window.__ssR,
      g = t && t.g;
    return g && "arrange" === g.ph && g.arr && !g.done[0] && !t.spec ? g : null;
  }
  function draw() {
    var E = window.__ssE;
    E && E.Dt && E.Dt();
  }
  document.addEventListener(
    "click",
    function (e) {
      if (window.__ssF || e.defaultPrevented) return;
      var T = e.target;
      if (!T || !T.closest || !T.closest("#app .page.g-sss")) return;
      var g = liveG();
      if (!g) return;
      var a = g.arr,
        E = window.__ssE,
        stop = function () {
          e.stopPropagation();
          e.preventDefault();
        };
      if (T.closest("[data-a=sssUndo]")) {
        stop();
        if (!g.__undo || !g.__undo.length) return;
        var p = JSON.parse(g.__undo.pop());
        g.arr = { head: p[0], mid: p[1], tail: p[2] };
        g.__uskip = 1;
        g.__rst = 0;
        g.pick = null;
        draw();
        return;
      }
      if (T.closest("[data-a=sssSwap]")) {
        stop();
        var v = g.__swc && g.__swc.sig === sigOf(a) && g.__swc.v;
        if (!v) return;
        g.arr = {
          head: sortL(v.arr.head.slice()),
          mid: sortL(v.arr.mid.slice()),
          tail: sortL(v.arr.tail.slice()),
        };
        g.pick = null;
        g.__mv = { set: [v.a, v.b], t: Date.now() };
        setTimeout(draw, 1450);
        draw();
        return;
      }
      var rb = T.closest("[data-a=rec]");
      if (
        rb &&
        g.recs &&
        g.recs[+rb.dataset.i] &&
        a.head.length + a.mid.length + a.tail.length === 13
      ) {
        // 切换推荐摆法：只高亮换了道的牌
        var rc = g.recs[+rb.dataset.i],
          mvd = [];
        LK.forEach(function (k) {
          rc[k].forEach(function (c) {
            a[k].indexOf(c) < 0 && mvd.push(c);
          });
        });
        g.__mv =
          mvd.length && mvd.length < 13 ? { set: mvd, t: Date.now() } : null;
        if (g.__mv) setTimeout(draw, 1450);
        return;
      }
      var pk = g.pick,
        pl = pk != null ? laneOf(a, pk) : null;
      var card = T.closest(".lane .pk[data-a=unplace]");
      if (card) {
        // 点已摆的牌：先点一张选中，再点另一张交换；待摆区选中的牌点它则换下它
        stop();
        var c = +card.dataset.c,
          cl = laneOf(a, c);
        if (!cl) return;
        __qsx(g);
        if (pk == null) g.pick = c;
        else if (pk === c) g.pick = null;
        else if (pl) {
          if (pl !== cl) {
            a[pl][a[pl].indexOf(pk)] = c;
            a[cl][a[cl].indexOf(c)] = pk;
            sortL(a[pl]);
            sortL(a[cl]);
          }
          g.pick = null;
        } else {
          a[cl][a[cl].indexOf(c)] = pk;
          sortL(a[cl]);
          g.pick = null;
        }
        draw();
        return;
      }
      if (!pl) return; // 以下只处理「已选中一张摆好的牌」之后的点击
      var pc = T.closest(".pool .pk[data-a=pick]");
      if (pc) {
        stop();
        a[pl][a[pl].indexOf(pk)] = +pc.dataset.c;
        sortL(a[pl]);
        g.pick = null;
        draw();
        return;
      }
      if (T.closest(".pool")) {
        stop();
        a[pl] = a[pl].filter(function (x) {
          return x !== pk;
        });
        g.pick = null;
        draw();
        return;
      }
      var ln = T.closest(".lane[data-k]");
      if (ln) {
        stop();
        var k = ln.dataset.k;
        if (k !== pl) {
          if (a[k].length < (k === "head" ? 3 : 5)) {
            a[pl] = a[pl].filter(function (x) {
              return x !== pk;
            });
            a[k].push(pk);
            sortL(a[k]);
            g.pick = null;
          } else {
            E && E.Ut && E.Ut("这一道已摆满，点其中一张可交换");
            return;
          }
        } else g.pick = null;
        draw();
        return;
      }
    },
    true,
  );

  // 29A：四家围坐，按头道、中道、尾道分三拍翻开；逐道暂计不含打枪，三道开完再补打枪
  var LN = ["头道", "中道", "尾道"],
    SUB = ["中道、尾道待开", "头道已开 · 尾道待开", "头道、中道已开"];
  window.__s29T = 4400;
  window.__s29a = function (t, s, e, l, Qt, It, gt, mt, q) {
    var n = s.arrs.length,
      seats = t.seats,
      me = 0,
      h = "";
    var slots =
      n === 4
        ? { 1: "top", 2: "left", 3: "right" }
        : n === 3
          ? { 1: "left", 2: "right" }
          : { 1: "top" };
    var lanes = ["head", "mid", "tail"];
    function win(delay, dur, anim) {
      return Qt("show", anim || "w29b", dur, delay);
    } // "" = 这一段已经过去，不再画
    function back(w, x, y, d) {
      var st = Qt("show", "fadeOut", 160, d);
      return st
        ? '<i class="pkb" style="left:' +
            x +
            "px;top:" +
            y +
            "px;width:" +
            w +
            "px;height:" +
            Math.round((w * 50) / 36) +
            "px;" +
            st +
            '"></i>'
        : "";
    }
    function runs(o, x, y, cls, name) {
      var a0 = e.lane[o][0],
        a1 = a0 + e.lane[o][1],
        a2 = a1 + e.lane[o][2];
      [
        [name, 0, 420],
        [name + "  " + l(a0), 420, 1000],
        [name + "  " + l(a1), 1420, 1000],
        [name + "  " + l(a2), 2420, 580],
      ].forEach(function (v) {
        var st = win(v[1], v[2]);
        if (st)
          h +=
            '<b class="s29n ' +
            cls +
            '" style="left:' +
            x +
            "px;top:" +
            y +
            "px;" +
            st +
            '">' +
            v[0] +
            "</b>";
      });
      h +=
        '<b class="s29n ' +
        cls +
        '" style="left:' +
        x +
        "px;top:" +
        y +
        "px;" +
        Qt("show", "fadeIn", 200, 3e3) +
        '">' +
        name +
        "  " +
        l(e.delta[o]) +
        "</b>";
    }
    h += '<h1 class="cmp-t s29t">比牌</h1>';
    for (var o = 0; o < n; o++) {
      var arr = s.arrs[o],
        nm = seats[o] ? seats[o].name : "";
      if (o === me) {
        lanes.forEach(function (k, i) {
          var y = 562 + 54 * i,
            hs = win(1000 * i, 1000);
          if (hs)
            h +=
              '<i class="s29h" style="left:80px;top:' +
              (y - 3) +
              "px;width:148px;height:56px;" +
              hs +
              '"></i>';
          arr[k].forEach(function (c, j) {
            h +=
              back(36, 84 + 26 * j, y, 1000 * i + 40 * j + 180) +
              mt(c, {
                sm: 1,
                st:
                  "position:absolute;left:" +
                  (84 + 26 * j) +
                  "px;top:" +
                  y +
                  "px;z-index:1;" +
                  Qt("show", "flipIn", 400, 1000 * i + 40 * j),
              });
          });
          var v = e.lane[o][i];
          h +=
            '<span class="s29l me" style="top:' +
            (y + 15) +
            "px;" +
            Qt("show", "fadeIn", 300, 1000 * i + 420) +
            '">' +
            q[e.ev[o][i][0]] +
            '  <em class="' +
            (v > 0 ? "w" : v < 0 ? "l" : "") +
            '">' +
            l(v) +
            "</em></span>";
        });
        h += gt(seats[o].ava, 28, "position:absolute;left:84px;top:730px");
        runs(o, 118, 735, "me", nm);
      } else {
        var pos = slots[o],
          X = pos === "top" ? 160 : pos === "left" ? 14 : 306,
          Y = pos === "top" ? 182 : 362,
          ax = pos === "top" ? 177 : pos === "left" ? 30 : 324,
          ay = pos === "top" ? 120 : 300;
        h += gt(
          seats[o].ava,
          36,
          "position:absolute;left:" + ax + "px;top:" + ay + "px",
        );
        lanes.forEach(function (k, i) {
          var y = Y + 33 * i,
            hs = win(1000 * i, 1000);
          if (hs)
            h +=
              '<i class="s29h" style="left:' +
              (X - 4) +
              "px;top:" +
              (y - 3) +
              "px;width:78px;height:36px;" +
              hs +
              '"></i>';
          arr[k].forEach(function (c, j) {
            h +=
              back(22, X + 12 * j, y, 1000 * i + 40 * j + 180) +
              mt(c, {
                sm: 1,
                w: 22,
                st:
                  "position:absolute;left:" +
                  (X + 12 * j) +
                  "px;top:" +
                  y +
                  "px;z-index:1;" +
                  Qt("show", "flipIn", 400, 1000 * i + 40 * j),
              });
          });
          var v = e.lane[o][i],
            cls = v > 0 ? "w" : v < 0 ? "l" : "";
          h +=
            '<span class="s29l ' +
            cls +
            (pos === "right" ? " r" : "") +
            '" style="' +
            (pos === "right"
              ? "right:" + (390 - X + 8) + "px"
              : "left:" + (X + 78) + "px") +
            ";top:" +
            (y + 7) +
            "px;" +
            Qt("show", "fadeIn", 300, 1000 * i + 420) +
            '">' +
            l(v) +
            "</span>";
        });
        runs(o, ax - 4, ay + 39, "c", nm);
        var shot = e.shots.filter(function (x) {
          return x.indexOf(o) >= 0;
        }).length;
        for (var b = 0; b < Math.min(6, 3 * shot); b++)
          h +=
            '<i class="bh" style="left:' +
            (X + 4 + ((37 * b + 11 * o) % 54)) +
            "px;top:" +
            (Y + 6 + ((29 * b + 7 * o) % 74)) +
            "px;" +
            Qt("show", "bpop", 140, 3e3 + 140 * b, It) +
            '"></i>';
      }
    }
    var ms = e.shots.filter(function (x) {
      return x.indexOf(me) >= 0;
    }).length;
    for (var b2 = 0; b2 < Math.min(6, 3 * ms); b2++)
      h +=
        '<i class="bh" style="left:' +
        (92 + ((41 * b2) % 120)) +
        "px;top:" +
        (572 + ((31 * b2) % 140)) +
        "px;" +
        Qt("show", "bpop", 140, 3e3 + 140 * b2, It) +
        '"></i>';
    LN.forEach(function (x, i) {
      var st = win(1000 * i, 1000, "w29");
      if (st)
        h +=
          '<b class="s29c" style="' +
          st +
          '">' +
          x +
          '</b><p class="s29s" style="' +
          win(1000 * i, 1000) +
          '">' +
          SUB[i] +
          "</p>";
    });
    var hr =
      n > 2 &&
      e.shots.some(function (x) {
        return x.length >= n - 1;
      });
    if (
      e.shots.some(function (x) {
        return x.length;
      })
    ) {
      var gs = win(3e3, 1400, "w29");
      if (gs)
        h +=
          '<b class="s29c" style="' +
          gs +
          '">' +
          (hr ? "全垒打" : "打枪") +
          "</b>";
    }
    return h;
  };
})();
