function calculateBMI()

{
    var heightInput = document.getElementById('heightValue').value;
    var heightUnit =document.getElementById('heightUnit').value;
    var weightInput = document.getElementById('weightValue').value;
    var weightUnit = document.getElementById('weightUnit').value;
    
    var height = parseFloat(heightInput);
    var weight = parseFloat(weightInput);
    var bmi;

    if(heightUnit === 'ft')
    {
        height=height*0.3048;

    }
    if(weightUnit === 'lb')
    {
        weight = weight*0.453592;

    }
    
    if(  height>0 && weight>0) 
    {
        bmi= weight/(height*height);
        var bmiText = 'Your BMI is :' + bmi.toFixed(2);
    
    
    if(bmi<18.5)
    {
        document.getElementById('result').innerText= bmiText + "underweight";
        document.getElementById('result').style.background='blue';

    }
    else if(bmi>=18.5 && bmi<=24.9)
    {
        document.getElementById('result').innerText= bmiText+ "normal";
        document.getElementById('result').style.background='green';

    }
    else if (bmi>=25 && bmi<=29.9)
    {
        document.getElementById('result').innerText= bmiText +"Overweight";
        document.getElementById('result').style.background='orange';

    }
    else
    {
        document.getElementById('result').innerText = bmiText+ "obese";
        document.getElementById('result').style.background='red';

    }
}
}