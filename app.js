var KEY = "aiRankedSave";

function newSave() {
  return {
    xp: 0,
    streak: 0,
    bestStreak: 0,
    lastDay: "",
    perfect: 0,
    done: {},
    badges: {},
    goal: 100,
    daily: { date: "", xp: 0 },
  };
}

function loadSave() {
  try {
    var s = JSON.parse(localStorage.getItem(KEY));
    if (s) return Object.assign(newSave(), s);
  } catch (e) {}
  return newSave();
}

var save = loadSave();

function writeSave() {
  try {
    localStorage.setItem(KEY, JSON.stringify(save));
  } catch (e) {}
}

function pad(n) {
  return n < 10 ? "0" + n : "" + n;
}

function dayString(d) {
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}

function today() {
  return dayString(new Date());
}

function yesterday() {
  var d = new Date();
  d.setDate(d.getDate() - 1);
  return dayString(d);
}

function currentStreak() {
  if (save.lastDay === today() || save.lastDay === yesterday())
    return save.streak;
  return 0;
}

function dailyXp() {
  return save.daily && save.daily.date === today() ? save.daily.xp : 0;
}

function dailyLessons() {
  return save.daily && save.daily.date === today()
    ? save.daily.lessons || 0
    : 0;
}

function sharpQuizzes() {
  return Object.keys(save.done).filter(function (id) {
    var p = id.split("-");
    var les = modules[p[0]] && modules[p[0]].lessons[p[1]];
    return (
      les && les.questions && les.questions.length && save.done[id].best >= 90
    );
  }).length;
}

function addXp(n) {
  save.xp += n;
  save.daily = {
    date: today(),
    xp: dailyXp() + n,
    lessons: dailyLessons() + 1,
  };
}

function updateStreak() {
  if (save.lastDay === today()) return;
  if (save.lastDay === yesterday()) save.streak++;
  else save.streak = 1;
  save.lastDay = today();
  if (save.streak > save.bestStreak) save.bestStreak = save.streak;
}

function lessonId(m, l) {
  return m + "-" + l;
}

function isDone(m, l) {
  return !!save.done[lessonId(m, l)];
}

function countDone() {
  return Object.keys(save.done).length;
}

function totalLessons() {
  var n = 0;
  modules.forEach(function (mod) {
    n += mod.lessons.length;
  });
  return n;
}

function isUnlocked(m, l) {
  if (m === 0 && l === 0) return true;
  if (l > 0) return isDone(m, l - 1);
  return isDone(m - 1, modules[m - 1].lessons.length - 1);
}

function moduleDone(m) {
  return modules[m].lessons.every(function (x, l) {
    return isDone(m, l);
  });
}

function rankIndex(xp) {
  var r = 0;
  ranks.forEach(function (rank, i) {
    if (xp >= rank.xp) r = i;
  });
  return r;
}

function shield(color, num) {
  return (
    '<span class="rank-dot" style="background:' + color + '">' + num + "</span>"
  );
}

var allBadges = [
  {
    id: "first",
    name: "First lesson",
    desc: "Finish a lesson",
    test: function () {
      return countDone() >= 1;
    },
  },
  {
    id: "perfect",
    name: "No mistakes",
    desc: "Finish a lesson without a wrong answer",
    test: function () {
      return save.perfect >= 1;
    },
  },
  {
    id: "streak3",
    name: "3 day streak",
    desc: "Learn 3 days in a row",
    test: function () {
      return save.bestStreak >= 3;
    },
  },
  {
    id: "all",
    name: "All done",
    desc: "Finish every lesson",
    test: function () {
      return countDone() >= totalLessons();
    },
  },
  {
    id: "triple",
    name: "Triple threat",
    desc: "Finish 3 lessons in a single day",
    test: function () {
      return dailyLessons() >= 3;
    },
  },
  {
    id: "sharp",
    name: "Sharp mind",
    desc: "Score 90% or better on 3 quizzes",
    test: function () {
      return sharpQuizzes() >= 3;
    },
  },
];

function checkBadges() {
  var fresh = [];
  allBadges.forEach(function (b) {
    if (!save.badges[b.id] && b.test()) {
      save.badges[b.id] = true;
      fresh.push(b);
    }
  });
  return fresh;
}

var toastTimer;
function toast(text) {
  var t = document.getElementById("toast");
  if (!t) return;
  t.textContent = text;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    t.classList.remove("show");
  }, 2500);
}

function pickOne(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function drawTop() {
  var s = document.getElementById("topStreak");
  var x = document.getElementById("topXp");
  if (s) s.textContent = currentStreak();
  if (x) x.textContent = save.xp;
}

drawTop();

function init_landing() {
  document.getElementById("xpNow").textContent = save.xp;
  document.getElementById("rankName").textContent =
    ranks[rankIndex(save.xp)].name;

  var grid = document.getElementById("modGrid");
  modules.forEach(function (mod, m) {
    var done = 0;
    mod.lessons.forEach(function (les, l) {
      if (isDone(m, l)) done++;
    });
    var pct = Math.round((done / mod.lessons.length) * 100);
    var card = document.createElement("article");
    card.className = "card mod-card";
    card.innerHTML =
      '<p class="small">Module ' +
      (m + 1) +
      "</p>" +
      "<h3>" +
      mod.title +
      "</h3>" +
      "<p>" +
      mod.description +
      "</p>" +
      '<div class="bar" aria-hidden="true"><div class="bar-fill" style="width:' +
      pct +
      '%"></div></div>' +
      '<p class="small">' +
      pct +
      "% complete</p>" +
      '<a class="btn" href="#/learn">Open module</a>';
    grid.appendChild(card);
  });
}

function init_learn() {
  var layouts = [
    { dir: "h", n: 4, rev: false },
    { dir: "v", n: 2, rev: false },
    { dir: "h", n: 4, rev: true },
  ];
  var pathEl = document.getElementById("path");
  var count = 0;

  modules.forEach(function (mod, m) {
    var doneCount = mod.lessons.filter(function (x, l) {
      return isDone(m, l);
    }).length;
    var unit = document.createElement("section");
    unit.className = "unit";
    var lay = layouts[m % layouts.length];
    var cols = lay.dir === "h" ? lay.n : Math.ceil(mod.lessons.length / lay.n);
    var nodesStyle =
      "grid-template-columns:repeat(" +
      cols +
      ",1fr);max-width:" +
      cols * 150 +
      "px;margin:0 auto;";
    var html =
      '<div class="unit-banner">' +
      "<div><h2>Module " +
      (m + 1) +
      ": " +
      mod.title +
      "</h2><p>" +
      mod.description +
      "</p></div>" +
      '<span class="unit-count">' +
      doneCount +
      "/" +
      mod.lessons.length +
      '</span></div><div class="nodes" style="' +
      nodesStyle +
      '">';
    mod.lessons.forEach(function (les, l) {
      var state = "locked";
      var icon = l + 1;
      if (isDone(m, l)) {
        state = "done";
        icon = "✓";
      } else if (isUnlocked(m, l)) {
        state = "current";
      }
      var n = lay.n;
      var pos = l % n;
      var line = Math.floor(l / n);
      var sweep = line % 2 === 0 ? pos : n - 1 - pos;
      var col,
        row,
        link = "";
      var more = l < mod.lessons.length - 1;
      if (lay.dir === "h") {
        if (lay.rev) sweep = n - 1 - sweep;
        col = sweep + 1;
        row = line + 1;
        if (more)
          link =
            pos < n - 1
              ? (line % 2 === 0) !== lay.rev
                ? " to-r"
                : " to-l"
              : " to-d";
      } else {
        col = lay.rev ? cols - line : line + 1;
        row = sweep + 1;
        if (more)
          link =
            pos < n - 1
              ? line % 2 === 0
                ? " to-d"
                : " to-u"
              : lay.rev
              ? " to-l"
              : " to-r";
      }
      var kind = les.slides && les.slides.length ? "" : " quiz";
      html +=
        '<div class="node-wrap' +
        link +
        (state === "done" ? " is-done" : "") +
        '" style="grid-column:' +
        col +
        ";grid-row:" +
        row +
        '">';
      html +=
        '<button class="node ' +
        state +
        kind +
        '"' +
        (state === "locked"
          ? ' title="Locked: finish the lesson before this one to unlock it"'
          : "") +
        ' data-m="' +
        m +
        '" data-l="' +
        l +
        '">' +
        icon +
        "</button>";
      html += '<div class="node-label">' + les.title + "</div></div>";
      count++;
    });
    html += "</div>";
    unit.innerHTML = html;
    pathEl.appendChild(unit);
  });

  pathEl.addEventListener("click", function (e) {
    var btn = e.target.closest(".node");
    if (!btn) return;
    var m = parseInt(btn.getAttribute("data-m"), 10);
    var l = parseInt(btn.getAttribute("data-l"), 10);
    if (isUnlocked(m, l)) {
      location.hash = "#/lesson/" + m + "/" + l;
    } else {
      toast("Finish the lesson before this one first.");
    }
  });

  var side = document.getElementById("side");
  var ri = rankIndex(save.xp);
  var next = ranks[ri + 1];
  var rankPct = next
    ? Math.round(((save.xp - ranks[ri].xp) / (next.xp - ranks[ri].xp)) * 100)
    : 100;
  side.innerHTML =
    '<div class="card hello"><img src="' +
    mascot.idle +
    '" alt=""><p>' +
    messages.welcome +
    "</p></div>" +
    '<div class="card"><h3>Your rank</h3><div class="rank-row">' +
    shield(ranks[ri].color, ri + 1) +
    "<div><b>" +
    ranks[ri].name +
    '</b><p class="small">' +
    (next ? next.xp - save.xp + " XP to " + next.name : "Top rank!") +
    "</p></div></div>" +
    '<div class="meter"><div style="width:' +
    rankPct +
    '%"></div></div></div>';
}

function init_dashboard() {
  var ri = rankIndex(save.xp);
  var next = ranks[ri + 1];
  var pct = next
    ? Math.round(((save.xp - ranks[ri].xp) / (next.xp - ranks[ri].xp)) * 100)
    : 100;

  document.getElementById("profile").innerHTML =
    '<img class="profile-mascot" src="' +
    mascot.idle +
    '" alt="">' +
    '<div><p class="small">Current rank</p><h1>' +
    ranks[ri].name +
    "</h1>" +
    '<div class="meter big"><div style="width:' +
    pct +
    '%"></div></div>' +
    '<p class="small">' +
    save.xp +
    " XP" +
    (next
      ? " · " + (next.xp - save.xp) + " XP to " + next.name
      : " · Top rank!") +
    "</p></div>";

  document.getElementById("stats").innerHTML =
    '<div class="box"><span>Total XP</span><b>' +
    save.xp +
    "</b></div>" +
    '<div class="box"><span>Day streak</span><b>' +
    currentStreak() +
    "</b></div>" +
    '<div class="box"><span>Lessons done</span><b>' +
    countDone() +
    "/" +
    totalLessons() +
    "</b></div>";

  var ladder = "";
  ranks.forEach(function (r, i) {
    var cls = i < ri ? "reached" : i === ri ? "current" : "locked";
    var label = i < ri ? "Reached" : i === ri ? "You are here" : r.xp + " XP";
    ladder +=
      '<li class="tier ' +
      cls +
      '">' +
      shield(r.color, i + 1) +
      "<b>" +
      r.name +
      '</b><span class="note">' +
      label +
      "</span></li>";
  });
  document.getElementById("ladder").innerHTML = ladder;

  if (checkBadges().length) writeSave();
  var badges = "";
  allBadges.forEach(function (b) {
    var got = save.badges[b.id];
    badges +=
      '<li class="badge ' +
      (got ? "got" : "") +
      '"><b>' +
      b.name +
      "</b><span>" +
      b.desc +
      "</span></li>";
  });
  document.getElementById("badges").innerHTML = badges;

  var goal = save.goal || 100;
  var earned = dailyXp();
  var goalPct = Math.min(100, Math.round((earned / goal) * 100));
  var goalHtml =
    '<div class="goal-ring" style="--p:' +
    goalPct +
    '"><span>' +
    goalPct +
    "%</span></div>" +
    '<div class="goal-text"><b>' +
    (earned >= goal
      ? "Daily goal reached!"
      : goal - earned + " XP to go today") +
    "</b>" +
    '<p class="small">' +
    earned +
    " / " +
    goal +
    " XP earned today</p>" +
    '<div class="goal-opts"><span class="small">Daily goal:</span>';
  [50, 100, 150, 200].forEach(function (n) {
    goalHtml +=
      '<button class="goal-btn' +
      (n === goal ? " on" : "") +
      '" data-goal="' +
      n +
      '">' +
      n +
      " XP</button>";
  });
  document.getElementById("daily").innerHTML = goalHtml + "</div></div>";
  document.getElementById("daily").onclick = function (e) {
    var b = e.target.closest(".goal-btn");
    if (!b) return;
    save.goal = parseInt(b.getAttribute("data-goal"), 10);
    writeSave();
    route();
  };

  var modHtml = "";
  modules.forEach(function (mod, mi) {
    var done = mod.lessons.filter(function (x, li) {
      return isDone(mi, li);
    }).length;
    var p = Math.round((done / mod.lessons.length) * 100);
    modHtml +=
      '<div class="mod-row"><div class="mod-row-top"><b>Module ' +
      (mi + 1) +
      ": " +
      mod.title +
      '</b><span class="small">' +
      done +
      "/" +
      mod.lessons.length +
      (done === mod.lessons.length ? " · Complete" : "") +
      "</span></div>" +
      '<div class="meter' +
      (done === mod.lessons.length ? " done" : "") +
      '"><div style="width:' +
      p +
      '%"></div></div></div>';
  });
  document.getElementById("modprog").innerHTML = modHtml;

  document.getElementById("reset").onclick = function () {
    if (confirm("Reset all your XP, streak and progress?")) {
      save = newSave();
      writeSave();
      route();
    }
  };
}

function init_lesson(args) {
  var m = parseInt(args[0], 10);
  var l = parseInt(args[1], 10);
  var lesson = modules[m] && modules[m].lessons[l];

  var stage = document.getElementById("stage");
  var bar = document.getElementById("bar");
  var fill = document.getElementById("fill");
  var heartsEl = document.getElementById("hearts");

  var slides = [];
  var total = 0;
  var queue = [];
  var slideIndex = 0;
  var hearts = settings.hearts;
  var correctCount = 0;
  var firstTry = 0;
  var mistakes = 0;
  var current = null;
  var picked = -1;
  var checked = false;
  var screen = "";

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function makeQuestion(q) {
    var opts = q.options.map(function (text, i) {
      return { text: text, right: i === (q.answer || 0) };
    });
    if (settings.shuffleOptions) opts = shuffle(opts);
    return {
      text: q.question,
      options: opts,
      explain: q.explain || "",
      first: true,
    };
  }

  function paragraphs(text) {
    return String(text || "")
      .split("\n")
      .map(function (p) {
        return "<p>" + p + "</p>";
      })
      .join("");
  }

  function setProgress() {
    var stepsTotal = slides.length + total;
    var pct = stepsTotal
      ? ((slideIndex + correctCount) / stepsTotal) * 100
      : 100;
    fill.style.width = pct + "%";
  }

  function setBar(inner, cls) {
    bar.className = "bar " + (cls || "");
    bar.innerHTML = '<div class="bar-inner">' + inner + "</div>";
  }

  function start() {
    slides = lesson.slides || [];
    var qs = lesson.questions || [];
    total = qs.length;
    queue = qs.map(makeQuestion);
    heartsEl.textContent = hearts;
    document.getElementById("quit").onclick = function () {
      if (confirm("Quit this lesson? You will lose your progress in it."))
        location.hash = "#/learn";
    };
    if (slides.length) showSlide();
    else if (total) showQuestion();
    else finish();
  }

  function showSlide() {
    screen = "slide";
    var s = slides[slideIndex];
    stage.innerHTML =
      '<div class="slide"><img class="slide-mascot" src="' +
      mascot.idle +
      '" alt="">' +
      '<div class="bubble"><h2>' +
      (s.title || "") +
      "</h2>" +
      paragraphs(s.text) +
      (s.image ? '<img class="slide-img" src="' + s.image + '" alt="">' : "") +
      "</div></div>";
    setBar('<span></span><button class="btn" id="go">Continue</button>');
    document.getElementById("go").onclick = function () {
      slideIndex++;
      if (slideIndex < slides.length) showSlide();
      else if (total) showQuestion();
      else finish();
    };
    setProgress();
  }

  function showQuestion() {
    screen = "question";
    current = queue.shift();
    picked = -1;
    checked = false;
    var html = '<h2 class="q">' + current.text + '</h2><div class="options">';
    current.options.forEach(function (o, i) {
      html +=
        '<button class="option" data-i="' +
        i +
        '"><span class="key">' +
        (i + 1) +
        "</span><span>" +
        o.text +
        "</span></button>";
    });
    stage.innerHTML = html + "</div>";
    stage.querySelectorAll(".option").forEach(function (btn) {
      btn.onclick = function () {
        choose(parseInt(btn.getAttribute("data-i"), 10));
      };
    });
    setBar('<span></span><button class="btn" id="go" disabled>Check</button>');
    document.getElementById("go").onclick = checkAnswer;
    setProgress();
  }

  function choose(i) {
    if (checked) return;
    picked = i;
    stage.querySelectorAll(".option").forEach(function (btn, n) {
      btn.classList.toggle("selected", n === i);
    });
    document.getElementById("go").disabled = false;
  }

  function checkAnswer() {
    if (picked < 0 || checked) return;
    checked = true;
    var good = current.options[picked].right;
    var buttons = stage.querySelectorAll(".option");
    var rightText = "";
    current.options.forEach(function (o, i) {
      buttons[i].disabled = true;
      if (o.right) rightText = o.text;
    });
    buttons[picked].classList.remove("selected");
    buttons[picked].classList.add(good ? "correct" : "incorrect");
    var msg = pickOne(good ? messages.right : messages.wrong);
    var extra = "";
    if (good) {
      correctCount++;
      if (current.first) firstTry++;
    } else {
      hearts--;
      mistakes++;
      current.first = false;
      current.options = shuffle(current.options);
      queue.push(current);
      heartsEl.textContent = hearts;
      extra = "<span>Right answer: " + rightText + "</span>";
    }
    if (current.explain) extra += "<span>" + current.explain + "</span>";
    setBar(
      '<img class="bar-mascot" src="' +
        (good ? mascot.right : mascot.wrong) +
        '" alt="">' +
        '<div class="feedback"><strong>' +
        msg +
        "</strong>" +
        extra +
        "</div>" +
        '<button class="btn ' +
        (good ? "green" : "red") +
        '" id="go">Continue</button>',
      good ? "right" : "wrong"
    );
    document.getElementById("go").onclick = nextQuestion;
    setProgress();
  }

  function nextQuestion() {
    if (hearts <= 0) showFail();
    else if (queue.length === 0) finish();
    else showQuestion();
  }

  function showFail() {
    screen = "fail";
    stage.innerHTML =
      '<div class="done"><img class="done-mascot" src="' +
      mascot.wrong +
      '" alt="">' +
      "<h1>Out of hearts</h1><p>No worries. Read the lesson again and give it another go.</p></div>";
    setBar(
      '<button class="btn ghost" id="leave">Leave</button><button class="btn" id="again">Try again</button>'
    );
    document.getElementById("leave").onclick = function () {
      location.hash = "#/learn";
    };
    document.getElementById("again").onclick = function () {
      route();
    };
  }

  function finish() {
    screen = "done";
    var gained =
      firstTry * settings.xpPerCorrect +
      settings.xpPerLesson +
      (total && mistakes === 0 ? settings.xpPerfectBonus : 0);
    var accuracy = total ? Math.round((firstTry / total) * 100) : 100;
    var before = rankIndex(save.xp);
    addXp(gained);
    var id = lessonId(m, l);
    var old = save.done[id];
    save.done[id] = { best: Math.max(old ? old.best : 0, accuracy) };
    if (total && mistakes === 0) save.perfect++;
    updateStreak();
    var fresh = checkBadges();
    writeSave();
    var after = rankIndex(save.xp);
    fill.style.width = "100%";
    drawTop();

    var html =
      '<div class="done"><img class="done-mascot" src="' +
      mascot.right +
      '" alt=""><h1>' +
      (slides.length ? "Lesson complete!" : "Quiz complete!") +
      "</h1>" +
      '<div class="done-stats">' +
      '<div class="box"><span>XP</span><b>+' +
      gained +
      "</b></div>" +
      (total
        ? '<div class="box"><span>Accuracy</span><b>' + accuracy + "%</b></div>"
        : "") +
      '<div class="box"><span>Streak</span><b>' +
      currentStreak() +
      "</b></div></div>";
    if (after > before) {
      html +=
        '<div class="callout"><b>Rank up: ' + ranks[after].name + "</b></div>";
    }
    fresh.forEach(function (b) {
      html +=
        '<div class="callout"><b>New badge: ' +
        b.name +
        "</b><p>" +
        b.desc +
        "</p></div>";
    });
    stage.innerHTML = html + "</div>";
    setBar('<span></span><button class="btn green" id="go">Continue</button>');
    document.getElementById("go").onclick = function () {
      location.hash = "#/learn";
    };
  }

  function onKeys(e) {
    if (screen === "question" && !checked && e.key >= "1" && e.key <= "9") {
      var i = parseInt(e.key, 10) - 1;
      if (i < current.options.length) choose(i);
    }
    if (e.key === "Enter") {
      var go = document.getElementById("go");
      if (go && !go.disabled) go.click();
    }
  }
  document.addEventListener("keydown", onKeys);
  cleanup = function () {
    document.removeEventListener("keydown", onKeys);
  };

  if (lesson && isUnlocked(m, l)) start();
  else location.replace("#/learn");
}

var cleanup = null;
var inits = {
  landing: init_landing,
  learn: init_learn,
  dashboard: init_dashboard,
  lesson: init_lesson,
  references: function () {},
};
var titles = {
  landing: "Learn Artificial Intelligence | AI Ranked",
  learn: "Learn | AI Ranked",
  references: "References | AI Ranked",
  dashboard: "Profile | AI Ranked",
  lesson: "Lesson | AI Ranked",
};

function route() {
  var parts = location.hash.replace(/^#\/?/, "").split("/");
  if (parts[0] === "main") return;
  if (cleanup) {
    cleanup();
    cleanup = null;
  }
  var name = inits[parts[0]] ? parts[0] : "landing";
  var root = document.getElementById("root");
  root.innerHTML = "";
  root.appendChild(
    document.getElementById("t-" + name).content.cloneNode(true)
  );
  document.body.className = name === "landing" ? "landing" : "app";
  document.body.setAttribute("data-page", name);
  document.title = titles[name];
  document.getElementById("gh").hidden = name === "lesson";
  document.querySelectorAll("#gh [data-nav]").forEach(function (a) {
    if (a.getAttribute("data-nav") === name)
      a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  window.scrollTo(0, 0);
  drawTop();
  inits[name](parts.slice(1));
}

window.addEventListener("hashchange", route);
route();
