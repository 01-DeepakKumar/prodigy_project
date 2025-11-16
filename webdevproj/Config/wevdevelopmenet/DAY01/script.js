document.getElementById("bmiform").addEventListener('submit', function (e) {
    e.preventDefault();
    
    const gender = document.getElementById("gender").value;
    const age = parseInt(document.getElementById("age").value);
    const height_feet = parseInt(document.getElementById("height-feet").value);
    const height_inches = parseInt(document.getElementById("height-inch").value);
    const weight = parseFloat(document.getElementById("weight").value);

    if (gender && age && height_feet && height_inches && weight) {
        // Convert height to meters
        const height_in_metres = ((height_feet * 12) + height_inches) * 0.0254;
        const bmi = weight / (height_in_metres * height_in_metres);
        const result_element = document.getElementById("result");

        let category = '';

        if (bmi < 18.5) {
            category = 'Underweight';
        } else if (bmi >= 18.5 && bmi < 24.9) {
            category = 'Normal weight';
        } else if (bmi >= 25 && bmi < 29.9) {
            category = 'Overweight';
        } else {
            category = 'Obese';
        }

        let result_message = `Your BMI: ${bmi.toFixed(2)}<br>`;
        result_message += `Category: ${category}`;

        result_element.innerHTML = result_message;
    }
});
