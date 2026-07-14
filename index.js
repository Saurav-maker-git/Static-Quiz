const form = document.querySelector('form');
const answer = {
        q1 : "Paris",
        q2 : "Saudi Arebia",
        q3 : "8",
        q4: "Jupiter",
        q5 : "Christopher Columbus"
}

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const data = new FormData(form)// Now variable data has all input values of form
    let finalScore = 0;
    for(let [name,value] of data.entries()){
        if(answer[name] == value){
            finalScore++;
        }
    }
    const result = document.getElementById('result');
    result.textContent = `Your score is ${finalScore} out of 5`;
    result.style.fontSize = '30px';
    result.style.fontWeight = 'bold';

    form.reset();

})