"use strict";

function planner(storage) {
  const key = "study.tasks.v1";
  const tasks = JSON.parse(storage.getItem(key) || "[]");
  function save() { storage.setItem(key, JSON.stringify(tasks)); }
  return {
    add(title, subject, due) {
      if (!title.trim() || !subject.trim() || !due) throw Error("Заполните все поля");
      const id = tasks.length + 1;
      tasks.push({ id, title: title.trim(), subject: subject.trim(), due, done: false });
      save();
      return id;
    },
    toggle(id) {
      const item = tasks.find(t => t.id === id);
      if (!item) throw Error("Задание не найдено");
      item.done = !item.done;
      save();
    },
    list() {
      return tasks.map(t => ({...t})).sort((a,b) => a.due.localeCompare(b.due) || a.id-b.id);
    }
  };
}
if (typeof module !== "undefined") module.exports = planner;
