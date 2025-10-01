document.addEventListener('DOMContentLoaded' , () => {

/* متغيرات العدّاد */

    const countdownEl = document.getElementById('countdown');
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (!countdownEl || !daysEl || !hoursEl || !minutesEl || !secondsEl) 
    {
        return;
    }

    const targetISO = countdownEl.getAttribute('data-target');

    const targetTime = new Date(targetISO);


    const pad2 = (n) => String(n).padStart(2 , '0');

/* تحويل فرق الميللي سكند الى ايام وساعات وهكذا */
function diffToParts(diffMs) {
    if(diffMs <= 0){
        return {days:0 , hours:0 , minutes:0 , seconds:0};
    }

    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / (60 * 60 * 24));
    const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
    const mins = Math.floor((totalSeconds % (60 * 60)) / 60);
    const secs = Math.floor(totalSeconds % 60);

    return {
        days,
        hours,
        minutes: mins,
        seconds: secs
    };
}

    function render(parts)
    {
        daysEl.textContent = parts.days;
        hoursEl.textContent = pad2(parts.hours);
        minutesEl.textContent = pad2(parts.minutes);
        secondsEl.textContent = pad2(parts.seconds);
    }


    function finish()
    {
        render({days:0 , hours:0 , minutes:0 , seconds:0 });

        document.title = "لقد بدات الفاعليه ةالاحتفال";

        clearInterval(ticker);
    }

    function tick()
    {
        const now = new Date();
        const diff = targetTime - now ;

        if (diff <= 0){
            finish();
            return;
        }

        const parts = diffToParts(diff);
        render(parts);

    }

    tick ();
     const ticker = setInterval(tick,1000);


});