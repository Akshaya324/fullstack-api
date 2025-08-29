const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Helper function to check if a value is a number
function isNumber(value) {
    return !isNaN(value) && !isNaN(parseFloat(value));
}

// Helper function to check if a value is an alphabet
function isAlphabet(value) {
    return typeof value === 'string' && value.length === 1 && /^[a-zA-Z]$/.test(value);
}

// Helper function to check if a value is a special character
function isSpecialChar(value) {
    return typeof value === 'string' && value.length === 1 && !isNumber(value) && !isAlphabet(value);
}

// POST endpoint /bfhl
app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;
        
        // Validate input
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                error: "Invalid input. 'data' must be an array."
            });
        }

        // Extract user information (replace with your details)
        const full_name = "akshaya_jayakumar";
        const dob = "11032004";
        const user_id = `${full_name}_${dob}`.toLowerCase();
        const email = "jakshaya0411@gmail.com"; 
        const roll_number = "22BHI10042"; 

        // Initialize arrays for different data types
        const evenNumbers = [];
        const oddNumbers = [];
        const alphabets = [];
        const specialChars = [];
        let sum = 0;
        let alphaChars = []; // For concatenation later

        // Process each element in the input array
        data.forEach(item => {
            const strItem = String(item);
            
            if (isNumber(strItem)) {
                const num = parseInt(strItem);
                sum += num;
                
                if (num % 2 === 0) {
                    evenNumbers.push(strItem);
                } else {
                    oddNumbers.push(strItem);
                }
            } else if (isAlphabet(strItem)) {
                alphabets.push(strItem.toUpperCase());
                alphaChars.push(strItem);
            } else if (isSpecialChar(strItem)) {
                specialChars.push(strItem);
            } else {
                // Handle multi-character strings that might contain alphabets
                if (typeof item === 'string' && /^[a-zA-Z]+$/.test(item)) {
                    // It's a string of alphabets
                    const upperCaseStr = item.toUpperCase();
                    alphabets.push(upperCaseStr);
                    
                    // Add each character to alphaChars for concatenation
                    for (let char of item) {
                        alphaChars.push(char);
                    }
                } else {
                    // Treat as special character if it doesn't match any other category
                    specialChars.push(strItem);
                }
            }
        });

        // Create concatenated string in reverse order with alternating caps
        let concatString = "";
        alphaChars.reverse().forEach((char, index) => {
            if (index % 2 === 0) {
                concatString += char.toUpperCase();
            } else {
                concatString += char.toLowerCase();
            }
        });

        // Prepare response
        const response = {
            is_success: true,
            user_id: user_id,
            email: email,
            roll_number: roll_number,
            odd_numbers: oddNumbers,
            even_numbers: evenNumbers,
            alphabets: alphabets,
            special_characters: specialChars,
            sum: sum.toString(),
            concat_string: concatString
        };

        res.status(200).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            is_success: false,
            error: "Internal server error"
        });
    }
});

// Optional: GET endpoint for testing (not required but helpful)
app.get('/bfhl', (req, res) => {
    res.status(200).json({
        operation_code: 1
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

module.exports = app;