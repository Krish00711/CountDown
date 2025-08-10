// Set interval will be used

let x;

function startCountdown(){
    const userInput = document.getElementById("userDate").value;
    if(!userInput){
        alert("Please select date and time!");
        return;
    }
        const endDate = new Date(userInput).getTime();
        const startDate = new Date().getTime(); //current time

        clearInterval(x);

        x = setInterval(function updateTimer(){
        const now = new Date().getTime();
        const distanceCovered = now - startDate;  // time in millisecnond mila hai
        const distancePending = endDate - now;  // in ms

        // calculating days,min,hr,sec

        const days = Math.floor(distancePending/(24*60*60*1000));
        const hrs = Math.floor(distancePending%(24*60*60*1000)/(60*60*1000));
        const mins = Math.floor(distancePending%(60*60*1000)/(60*1000));
        const secs = Math.floor(distancePending%(60*1000)/(1000));

        //populate in UI

        document.getElementById("days").innerHTML = days;
        document.getElementById("hours").innerHTML = hrs;
        document.getElementById("minutes").innerHTML = mins;
        document.getElementById("seconds").innerHTML = secs;

        // width percentage.

        const totalDistance = endDate - startDate;
        const percentageDistance = (distanceCovered/totalDistance)*100;
        
        document.getElementById("progress-bar").style.width = percentageDistance + "%";

        if(distancePending<0){
            clearInterval(x); // Stops the repetitive execution of a function previously scheduled by setInterval()
            document.getElementById("countdown").innerHTML = "EXPIRED";
            document.getElementById("progress-bar").style.width = "100%";
        }
    },1000);  // hr ek secnond me updateTimer func call hoga.
}

