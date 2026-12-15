
    const targetDate = new Date("January 1, 2030 00:00:00").getTime();      // Target Date --> 1 January 2030, new Date() creates an Object, getTime() returns milliseconds (numbers are easier to compare/math)

    function updateCountdown() {
        const now = new Date();                                             // Const now stores the current date
        let distance = targetDate - now.getTime();                          // How many milliseconds remain until the Target Date

        if (distance < 0) {                                                 // If Target Date has passed, set to 0, exit the Function
            document.getElementById("years").textContent = "0";
            document.getElementById("months").textContent = "00";
            document.getElementById("days").textContent = "00";
            document.getElementById("hours").textContent = "00";
            clearInterval(timer);
            return;
        }

        const nowYear = now.getFullYear();                                  // Date Objects Methods that get specific parts of Const now (the cuurent date)
        const nowMonth = now.getMonth();                                    // This gives 7 because the current month is August (January --> 0)
        const nowDay = now.getDate();
        const nowHour = now.getHours();

        const target = new Date(targetDate);                                // Converts the milliseconds (targetDate) back into a Date Object
        let years = target.getFullYear() - nowYear;                         // Subtract current values from target values
        let months = target.getMonth() - nowMonth;                          // -7 because 0 (January) - 7 (August) = -7
        let days = target.getDate() - nowDay;
        let hours = target.getHours() - nowHour;

        if (hours < 0) {                                                    // Adjust for negative values (borrow values) eg. If hours = -3, hours = 21, days -1
            hours += 24;
            days--;
        }
        if (days < 0) {                                                             // Days are not fixed, some Months have 31, 30, 28 days
            const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0); // Creates a Date object representing the last day of the month before the target month, new Date(2030, 0, 0) --> December 31, 2029
            days += prevMonth.getDate();                                            // prevMonth.getDate() Returns the number of days in that previous month, --> 31
            months--;                                                               // eg. If days = -5, previous month had 31 days, days = 26, months -1
        }
        if (months < 0) {
            months += 12;
            years--;
        }
        if (years < 0) {                                                    // Just in case if years somehow becomes negative (target date is before current date), set everything to 0
            years = 0;
            months = 0;
            days = 0;
            hours = 0;
        }
        
        // Display the Countdown
        document.getElementById("years").textContent = years; // Except for years, since the countdown is 4 years, never 2 digits 
        document.getElementById("months").textContent = months.toString().padStart(2, '0'); // Convert to string, so that padStart() makes sure the string is 2 characters long, adds a 0 at the start of the string
        document.getElementById("days").textContent = days.toString().padStart(2, '0');
        document.getElementById("hours").textContent = hours.toString().padStart(2, '0');

    }

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000); // Counter updates every 1 second
