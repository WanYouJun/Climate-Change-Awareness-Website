
// Word Count 01

document.getElementById("textAreaHelpful").addEventListener("input", function() {

    let result = [];
    let str = this.value;                                                                // The current text in the text area
    
    str = str.replace(/[\t\n\r.,;:!?'"`\-–—(){}\[\]<>\@#\$%\^&\*\=\+\\\/\|_~]/gm, " ");  // Replace tabs, newlines, periods, punctuations with space
    str = str.replace(/\s+/g, " ").trim();                                               // Cleans the str by converting consecutive spaces to a single space
    let words = str.split(" ");                                                          // Takes the "cleaned" str, breaks the str at every space, makes a new array of the sub strs

    words.forEach(element => {                                                           // Loops through the new array of sub strs
        
        let trimStr = element.trim();                                                    // Removes all whitespaces at the beginning and end of the str

        if (trimStr.length > 0) {                                                        // Make sure all str is a word/letter, does not include space
            result.push(trimStr);
        }

    });

    let wordCount = result.length;                                  // Update the word count
    document.getElementById("count1").innerText = wordCount;

    if (wordCount > 150) {                                          // 150-word limit

        let trimmedText = result.slice(0, 150).join(" ");           // Trim the input to 150 words
        this.value = trimmedText;

        document.getElementById("count1").innerText = 150;          // Update count again after trimming

    }

});


// Word Count 02

document.getElementById("textAreaComments").addEventListener("input", function() {

    let result = [];
    let str = this.value;
    
    str = str.replace(/[\t\n\r.,;:!?'"`\-–—(){}\[\]<>\@#\$%\^&\*\=\+\\\/\|_~]/gm, " ");  // Replace tabs, newlines, periods, punctuations with space
    str = str.replace(/\s+/g, " ").trim();                                               // Cleans the str by converting multiple spaces to a single space
    let words = str.split(" ");                                                          // Takes the "cleaned" str, splits the str at every space, makes a new array of the sub strs

    words.forEach(element => {                                                           // Loops through the new array of sub strs
        
        let trimStr = element.trim();                                                    // Removes all whitespaces at the beginning and end of the str

        if (trimStr.length > 0) {                                                        // Make sure all str is a word/letter, does not include space
            result.push(trimStr);
        }

    });

    let wordCount = result.length;                                  // Update the word count
    document.getElementById("count2").innerText = wordCount;

    if (wordCount > 150) {                                          // 150-word limit

        let trimmedText = result.slice(0, 150).join(" ");           // Trim the input to 150 words
        this.value = trimmedText;

        document.getElementById("count2").innerText = 150;          // Update count again after trimming

    }

});

