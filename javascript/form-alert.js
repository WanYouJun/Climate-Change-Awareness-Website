
   const form = document.getElementById("feedbackForm");

    form.addEventListener("submit", function (event) {                                              // Parameter event to call preventDefault()

        const findUsChecked = document.querySelectorAll('input[name="findUs"]:checked').length > 0; // Selects all checked inputs with name "findUs", returns a NodeList (array-like list), if no boxes are checked .length is 0
        const moreChecked = document.querySelectorAll('input[name="more"]:checked').length > 0;     // Selects all checked inputs with name "more", returns a NodeList (array-like list), if no boxes are checked .length is 0

        if (!form.checkValidity() || !findUsChecked || !moreChecked) {                              // If required fields not filled or "findUs" has no checks or "more" has no checks

            event.preventDefault();                                                                 // Stop submission

            alert("Please fill out the entire form.");                                              // Form has novalidate, stops the browser from showing its own validation

        }

    });
