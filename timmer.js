var cons = new Date("Oct 14, 2025 14:18:00").getTime();
        var a = setInterval(function() {
            var b = new Date().getTime();
            var diff = cons - b;

            var days = Math.floor(diff / (1000 * 60 * 60 * 24));
            var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            var minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            var seconds = Math.floor((diff % (1000 * 60)) / 1000);

            document.getElementById("time").innerHTML = days + "d " + hours + "h " + minutes + "m " + seconds + "s ";

            if (diff < 0) {
                clearInterval(a);
                var timeEl = document.getElementById("time");
                timeEl.innerHTML = "EXPIRED";
                timeEl.classList.add("expired");
            }
        }, 1000);