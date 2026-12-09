(() => {
  const target = new Date("2027-01-01T00:00:00+03:00").getTime();
  const nodes = Object.fromEntries(["days", "hours", "minutes", "seconds"].map((key) => [key, document.querySelector(`[data-time="${key}"]`)]));
  const two = (n) => String(n).padStart(2, "0");

  function tick() {
    let remaining = Math.max(0, target - Date.now());
    const days = Math.floor(remaining / 86400000);
    remaining %= 86400000;
    const hours = Math.floor(remaining / 3600000);
    remaining %= 3600000;
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    nodes.days.textContent = String(days).padStart(3, "0");
    nodes.hours.textContent = two(hours);
    nodes.minutes.textContent = two(minutes);
    nodes.seconds.textContent = two(seconds);
  }

  tick();
  window.setInterval(tick, 1000);
})();
