let questions = [
        {
          question: "1. What is JavaScript?",
          options: [
            "A programming language used only for backend",
            "A styling language",
            "A scripting language used to make web pages interactive",
            "A database language",
          ],
          answer: "A scripting language used to make web pages interactive",
        },
        {
          question: "2. Which is NOT a JS data type?",
          options: ["Number", "String", "Boolean", "Float"],
          answer: "Float",
        },
        {
          question: "3. What does DOM do?",
          options: [
            "Style pages",
            "Structure pages",
            "Connect JS with HTML",
            "Store data",
          ],
          answer: "Connect JS with HTML",
        },
        {
          question:
            "4. Which keyword is used to define a constant in JavaScript?",
          options: ["Var", "Let", "Const", "Define"],
          answer: "Const",
        },
        {
          question: "5. What does “event” mean in JavaScript?",
          options: [
            "A variable",
            "A function",
            "An action like a click or keypress",
            "A loop",
          ],
          answer: "An action like a click or keypress",
        },
      ];

      let startBtn=document.querySelector("#start")
      let quizBox=document.getElementById("quiz")
      let questionBox=document.getElementById("qnbox")
      let options= document.querySelectorAll(".option")
      let nextBtn=document.getElementById("next")
      let result=document.getElementById("result")

      let currentQ=0;
      let score=0;
      result.style.display="none";

      startBtn.addEventListener("click",function(){
        startBtn.style.display="none";
        quizBox.style.display="block"
        loadQuestion();
      });

      function loadQuestion(){
        let q=questions[currentQ];

        questionBox.innerText=q.question;

        options.forEach((btn,index)=>{
            btn.innerText=q.options[index];
            btn.disabled=false ;
            btn.style.background=""
        })
      }
      options.forEach((btn)=>{
        btn.addEventListener("click", ()=>{
            let correctAnswer=questions[currentQ].answer;
            options.forEach((b)=>(b.disabled=true));
            if (btn.innerText==correctAnswer){
                btn.style.background="rgb(150, 241, 160)";    //green
                score++;
            }else{
                btn.style.background=" rgb(241, 150, 157)";    //red
                options.forEach((b)=>{
                    if(b.innerText===correctAnswer){
                        b.style.background=" rgb(150, 241, 160)";    //green
                    }
                })
            }
        })

      })
      

    
      nextBtn.addEventListener("click", () => {
        currentQ++;
        

        if (currentQ < questions.length) {
          loadQuestion();
        } else {
          result.style.display="block"
          quizBox.style.display = "none";
          result.innerText = "Your Score: " + score + " / " + questions.length;
        }
      });