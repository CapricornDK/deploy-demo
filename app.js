function next(count) {
  return count + 1;
}

if (typeof document !== "undefined") {
  let count = 0;
  document.getElementById("btn").addEventListener("click", () => {
    count = next(count);
    document.getElementById("count").textContent = count;
  });
}

if (typeof module !== "undefined") {
  module.exports = { next };
}
