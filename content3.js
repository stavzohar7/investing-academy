// ===================================================================
//  תוכן נוסף: "ניתוח לפי סקטורים" ו"סווינג מתקדם"
//  השלבים מוכנסים למיקום הנכון במסלול (אחרי שלב מסוים)
// ===================================================================
window.CURRICULUM = window.CURRICULUM || [];
window.insertLevelAfter = function (afterId, level) {
  const i = window.CURRICULUM.findIndex(l => l.id === afterId);
  window.CURRICULUM.splice(i < 0 ? window.CURRICULUM.length : i + 1, 0, level);
};
window.insertLesson = function (levelId, lesson, beforeLessonId) {
  const lv = window.CURRICULUM.find(l => l.id === levelId);
  if (!lv) return;
  const i = beforeLessonId ? lv.lessons.findIndex(x => x.id === beforeLessonId) : -1;
  i < 0 ? lv.lessons.push(lesson) : lv.lessons.splice(i, 0, lesson);
};
