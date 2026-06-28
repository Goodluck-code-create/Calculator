let cal_input = document.getElementById("cal-input");

    function appendValue(value) {
        cal_input.value += value;
    }

    function clearDisplay(){
        cal_input.value = "";
    }
    function deleteLast(){
        cal_input.value = cal_input.value.slice(0,-1)
    }

    function calculate(){
        try{
           cal_input.value = eval(cal_input.value)
        }

        catch{
            cal_input.value = "Error"
        }
    }