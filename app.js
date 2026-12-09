function DigitalClock() {
    let now = new Date ();

    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    h = h < 10 ? "0" + h : h;
    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;

      let time = h + ":" + m +  ":" + s;

      document.getElementById("clock").innerText = time;
}
DigitalClock();
setInterval(DigitalClock, 1000);
